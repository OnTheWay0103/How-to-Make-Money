import { NextResponse } from 'next/server';
import { isAuthorized, notFound, misconfigured } from '@/lib/api-auth';
import { createWebProperty, deleteProperty, listProperties } from '@/lib/ga-admin';

export const dynamic = 'force-dynamic';

/**
 * GA4 属性管理（内部接口，`x-dashboard-token` 校验）。
 *
 *   GET    /api/ga4/property              列出账号下全部属性
 *   POST   /api/ga4/property              建属性 + web data stream
 *          body: { displayName: string, siteUrl?: string }
 *          → { propertyId, measurementId, ... }
 *   DELETE /api/ga4/property?id=123456    删除（移入回收站）
 *
 * 为什么要这一个接口：GA4 建属性原本是人工在后台点（每天 5 次）+ 抄 ID。
 * 凭证只在 Vercel 环境变量里（Sensitive，拉不出来），与其再导一份 JSON key
 * 到本地多养一个凭证，不如把这一步做成接口，本地脚本带令牌调。
 */

function guard(req: Request): NextResponse | null {
  if (!process.env.DASHBOARD_TOKEN) return misconfigured();
  if (!isAuthorized(req)) return notFound();
  return null;
}

function explain(err: unknown): { message: string; code?: number } {
  const e = err as { message?: string; code?: number };
  const code = typeof e?.code === 'number' ? e.code : undefined;
  let message = e?.message ?? String(err);

  if (code === 7 /* PERMISSION_DENIED */ || /PERMISSION_DENIED/.test(message)) {
    message =
      '服务账号不是 GA4 账号级「编辑者」。去 GA4 → 管理 → 账号访问管理，' +
      '把 dashboard-ga-reader@midyear-psyche-501006-c0.iam.gserviceaccount.com 的角色改成「编辑者」。';
  } else if (code === 8 /* RESOURCE_EXHAUSTED */) {
    message = 'GA4 属性配额用完了（每个账号有上限），需要先清理或换账号。';
  }
  return { message, code };
}

export async function GET(req: Request) {
  const denied = guard(req);
  if (denied) return denied;

  try {
    const properties = await listProperties();
    return NextResponse.json({ ok: true, count: properties.length, properties });
  } catch (err) {
    return NextResponse.json({ ok: false, error: explain(err) }, { status: 502 });
  }
}

export async function POST(req: Request) {
  const denied = guard(req);
  if (denied) return denied;

  let body: { displayName?: unknown; siteUrl?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: '请求体不是合法 JSON' }, { status: 400 });
  }

  const displayName = typeof body.displayName === 'string' ? body.displayName.trim() : '';
  if (!displayName) {
    return NextResponse.json({ ok: false, error: '缺少 displayName' }, { status: 400 });
  }
  const siteUrl = typeof body.siteUrl === 'string' ? body.siteUrl : undefined;

  try {
    const created = await createWebProperty({ displayName, siteUrl });
    return NextResponse.json({ ok: true, ...created });
  } catch (err) {
    return NextResponse.json({ ok: false, error: explain(err) }, { status: 502 });
  }
}

export async function DELETE(req: Request) {
  const denied = guard(req);
  if (denied) return denied;

  const id = new URL(req.url).searchParams.get('id');
  if (!id) {
    return NextResponse.json({ ok: false, error: '缺少 ?id=' }, { status: 400 });
  }

  try {
    await deleteProperty(id);
    return NextResponse.json({ ok: true, deleted: id.replace(/^properties\//, '') });
  } catch (err) {
    return NextResponse.json({ ok: false, error: explain(err) }, { status: 502 });
  }
}
