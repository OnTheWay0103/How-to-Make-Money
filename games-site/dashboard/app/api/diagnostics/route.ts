import { NextResponse } from 'next/server';
import { isAuthorized, notFound, misconfigured } from '@/lib/api-auth';

export const dynamic = 'force-dynamic';

/**
 * 线上诊断：GA 凭证是否就位、Data API / Admin API 是否通、服务账号能看到哪些账号。
 *
 * 2026-11-03 起需要 `x-dashboard-token` 头（见 lib/api-auth.ts）。
 * 之前是公开的，任何人拿域名就能读到服务账号邮箱前缀、GA4 账号 ID、56 个属性 ID
 * 和每站 PV —— dashboard 是公开域名，等于把这些直接摊在网上。
 */
export async function GET(req: Request) {
  if (!process.env.DASHBOARD_TOKEN) return misconfigured();
  if (!isAuthorized(req)) return notFound();

  const results: Record<string, unknown> = {};

  // 1. Check env vars
  results.env = {
    GA_CLIENT_EMAIL: process.env.GA_CLIENT_EMAIL
      ? `${process.env.GA_CLIENT_EMAIL.slice(0, 30)}…`
      : 'MISSING',
    GA_PRIVATE_KEY: process.env.GA_PRIVATE_KEY
      ? `present (${process.env.GA_PRIVATE_KEY.length} chars)`
      : 'MISSING',
  };

  // 2. Try to call GA Data API
  try {
    const { BetaAnalyticsDataClient } = await import(
      '@google-analytics/data'
    );

    const email = process.env.GA_CLIENT_EMAIL;
    const key = process.env.GA_PRIVATE_KEY?.replace(/\\n/g, '\n');

    if (!email || !key) {
      results.apiError = 'Missing credentials';
    } else {
      const client = new BetaAnalyticsDataClient({
        credentials: { client_email: email, private_key: key },
      });

      // 连通性自检。默认打老站，`?property=<id>` 可指定任意属性 ——
      // 用来回答「这个站为什么看板是 0」：是没流量，还是服务账号根本没读权限。
      const probeProperty = (
        new URL(req.url).searchParams.get('property') ?? '543617553'
      ).replace(/^properties\//, '');

      const resp = await client
        .runReport({
          property: `properties/${probeProperty}`,
          dateRanges: [{ startDate: '7daysAgo', endDate: 'today' }],
          metrics: [{ name: 'screenPageViews' }],
          limit: 1,
        })
        .catch((e: Error) => ({ _error: e }));

      if ('_error' in resp) {
        results.apiError = {
          propertyTried: probeProperty,
          message: resp._error.message,
          code: (resp._error as { code?: number }).code,
        };
      } else {
        results.apiResult = 'OK';
        results.apiSample = {
          rowCount: resp[0].rowCount,
          firstRow: resp[0].rows?.[0]?.metricValues?.[0]?.value ?? 'empty',
        };
      }
    }

    // 3a: List accessible GA4 accounts (Admin API)
    try {
      const { AnalyticsAdminServiceClient } = await import(
        '@google-analytics/admin'
      );
      const email = process.env.GA_CLIENT_EMAIL;
      const key = process.env.GA_PRIVATE_KEY?.replace(/\\n/g, '\n');

      if (email && key) {
        const adminClient = new AnalyticsAdminServiceClient({
          credentials: { client_email: email, private_key: key },
        });

        const [accounts] = await adminClient.listAccountSummaries();
        results.accessibleAccounts = accounts.map((a) => ({
          account: a.account ?? (a as { name?: string }).name,
          displayName: a.displayName,
          propertySummaries: (a.propertySummaries ?? []).map((p) => ({
            property: p.property,
            displayName: p.displayName,
          })),
        }));
      }
    } catch (err: unknown) {
      const e = err as Error;
      results.adminApiError = {
        message: e.message,
        code: (e as { code?: number }).code,
      };
    }
  } catch (err: unknown) {
    const e = err as Error;
    results.apiError = {
      message: e.message,
      code: (e as { code?: string }).code,
      details: (e as { details?: string }).details,
    };
  }

  // 3. Check GCP project info
  results.gcp = {
    projectId: process.env.GA_CLIENT_EMAIL?.split('@')[1]?.replace(
      '.iam.gserviceaccount.com',
      '',
    ),
  };

  // 4. Per-site PV summary (for monitor Agent)
  try {
    const { SITES } = await import('@/lib/sites');
    const { BetaAnalyticsDataClient } = await import('@google-analytics/data');
    const email = process.env.GA_CLIENT_EMAIL;
    const key = process.env.GA_PRIVATE_KEY?.replace(/\\n/g, '\n');

    if (email && key) {
      const client = new BetaAnalyticsDataClient({
        credentials: { client_email: email, private_key: key },
      });

      const pvData: Record<string, unknown>[] = [];
      for (const site of SITES) {
        try {
          const [resp] = await client.runReport({
            property: `properties/${site.propertyId}`,
            dateRanges: [{ startDate: '30daysAgo', endDate: 'today' }],
            metrics: [
              { name: 'screenPageViews' },
              { name: 'totalUsers' },
            ],
          });
          const row = resp.rows?.[0];
          pvData.push({
            name: site.name,
            propertyId: site.propertyId,
            pageViews: parseInt(row?.metricValues?.[0]?.value ?? '0', 10),
            users: parseInt(row?.metricValues?.[1]?.value ?? '0', 10),
          });
        } catch {
          pvData.push({
            name: site.name,
            propertyId: site.propertyId,
            pageViews: 0,
            users: 0,
            error: 'fetch_failed',
          });
        }
      }
      results.sitePV = pvData;
    }
  } catch (err: unknown) {
    results.pvError = (err as Error).message;
  }

  return NextResponse.json(results, { status: 200 });
}
