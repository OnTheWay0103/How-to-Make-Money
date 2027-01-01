import { BetaAnalyticsDataClient } from '@google-analytics/data';
import { SITES, type SiteConfig } from './sites';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface SiteData {
  site: SiteConfig;
  totals: {
    pageViews: number;
    pageViewsChange: number;
    users: number;
    usersChange: number;
    sessions: number;
    sessionsChange: number;
    avgEngagement: number;
    avgEngagementChange: number;
  };
  dailyTrend: { date: string; pageViews: number; sessions: number }[];
  topPages: { path: string; views: number; change: number; engagementRate?: number; avgSession?: number; sessions?: number }[];
}

export interface DashboardData {
  sites: SiteData[];
  totals: {
    pageViews: number;
    users: number;
    sessions: number;
    avgEngagement: number;
  };
}

// ---------------------------------------------------------------------------
// GA Data API client (lazy init)
// ---------------------------------------------------------------------------
let _client: BetaAnalyticsDataClient | null = null;

function getClient(): BetaAnalyticsDataClient {
  if (_client) return _client;

  const email = process.env.GA_CLIENT_EMAIL;
  const key = process.env.GA_PRIVATE_KEY?.replace(/\\n/g, '\n');

  if (!email || !key) {
    throw new Error(
      'Missing GA_CLIENT_EMAIL or GA_PRIVATE_KEY environment variables.',
    );
  }

  _client = new BetaAnalyticsDataClient({
    credentials: { client_email: email, private_key: key },
  });

  return _client;
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function pctChange(curr: number, prev: number): number {
  return prev > 0 ? Math.round(((curr - prev) / prev) * 100) : 0;
}

function propertyPath(id: string): string {
  return `properties/${id}`;
}

// ---------------------------------------------------------------------------
// Fetchers — unchanged, operate on a single property
// ---------------------------------------------------------------------------

async function fetchTotals(
  propertyId: string,
): Promise<SiteData['totals']> {
  const client = getClient();
  const property = propertyPath(propertyId);

  const [[current], [previous]] = await Promise.all([
    client.runReport({
      property,
      dateRanges: [{ startDate: '30daysAgo', endDate: 'today' }],
      metrics: [
        { name: 'screenPageViews' },
        { name: 'totalUsers' },
        { name: 'sessions' },
        { name: 'averageSessionDuration' },
      ],
    }),
    client.runReport({
      property,
      dateRanges: [{ startDate: '60daysAgo', endDate: '31daysAgo' }],
      metrics: [
        { name: 'screenPageViews' },
        { name: 'totalUsers' },
        { name: 'sessions' },
        { name: 'averageSessionDuration' },
      ],
    }),
  ]);

  const row = current.rows?.[0];
  const prevRow = previous.rows?.[0];

  const pageViews = parseInt(row?.metricValues?.[0]?.value ?? '0', 10);
  const users = parseInt(row?.metricValues?.[1]?.value ?? '0', 10);
  const sessions = parseInt(row?.metricValues?.[2]?.value ?? '0', 10);
  const avgEngagement = parseFloat(row?.metricValues?.[3]?.value ?? '0');

  const prevPV = parseInt(prevRow?.metricValues?.[0]?.value ?? '0', 10);
  const prevUsers = parseInt(prevRow?.metricValues?.[1]?.value ?? '0', 10);
  const prevSessions = parseInt(prevRow?.metricValues?.[2]?.value ?? '0', 10);
  const prevEng = parseFloat(prevRow?.metricValues?.[3]?.value ?? '0');

  return {
    pageViews,
    pageViewsChange: pctChange(pageViews, prevPV),
    users,
    usersChange: pctChange(users, prevUsers),
    sessions,
    sessionsChange: pctChange(sessions, prevSessions),
    avgEngagement,
    avgEngagementChange: pctChange(avgEngagement, prevEng),
  };
}

async function fetchDailyTrend(
  propertyId: string,
): Promise<SiteData['dailyTrend']> {
  const client = getClient();
  const [resp] = await client.runReport({
    property: propertyPath(propertyId),
    dateRanges: [{ startDate: '30daysAgo', endDate: 'today' }],
    dimensions: [{ name: 'date' }],
    metrics: [{ name: 'screenPageViews' }, { name: 'sessions' }],
    orderBys: [{ dimension: { dimensionName: 'date' } }],
  });

  return (resp.rows ?? []).map((row) => ({
    date: (row.dimensionValues?.[0]?.value ?? '').replace(
      /^(\d{4})(\d{2})(\d{2})$/,
      '$2/$3',
    ),
    pageViews: parseInt(row.metricValues?.[0]?.value ?? '0', 10),
    sessions: parseInt(row.metricValues?.[1]?.value ?? '0', 10),
  }));
}

async function fetchTopPages(
  propertyId: string,
): Promise<SiteData['topPages']> {
  const client = getClient();
  const property = propertyPath(propertyId);

  const [current, previous] = await Promise.all([
    client.runReport({
      property,
      dateRanges: [{ startDate: '30daysAgo', endDate: 'today' }],
      dimensions: [{ name: 'pagePath' }],
      metrics: [
        { name: 'screenPageViews' },
        { name: 'engagementRate' },
        { name: 'averageSessionDuration' },
        { name: 'sessions' },
      ],
      orderBys: [{ metric: { metricName: 'screenPageViews' }, desc: true }],
      limit: 10,
    }),
    client.runReport({
      property,
      dateRanges: [{ startDate: '60daysAgo', endDate: '31daysAgo' }],
      dimensions: [{ name: 'pagePath' }],
      metrics: [{ name: 'screenPageViews' }],
      orderBys: [{ metric: { metricName: 'screenPageViews' }, desc: true }],
      limit: 10,
    }),
  ]);

  const prevMap = new Map<string, number>();
  previous[0].rows?.forEach((row) => {
    const path = row.dimensionValues?.[0]?.value ?? '';
    prevMap.set(path, parseInt(row.metricValues?.[0]?.value ?? '0', 10));
  });

  return (current[0].rows ?? []).map((row) => {
    const path = row.dimensionValues?.[0]?.value ?? '';
    const views = parseInt(row.metricValues?.[0]?.value ?? '0', 10);
    const prev = prevMap.get(path) ?? 0;
    const change = prev > 0 ? Math.round(((views - prev) / prev) * 100) : 0;
    const engagementRate = parseFloat(row.metricValues?.[1]?.value ?? '0');
    const avgSession = parseFloat(row.metricValues?.[2]?.value ?? '0');
    const sessions = parseInt(row.metricValues?.[3]?.value ?? '0', 10);
    return { path, views, change, engagementRate, avgSession, sessions };
  });
}

// ---------------------------------------------------------------------------
// Per-site fetcher
// ---------------------------------------------------------------------------

async function fetchSiteData(site: SiteConfig): Promise<SiteData> {
  try {
    const [totals, dailyTrend, topPages] = await Promise.all([
      fetchTotals(site.propertyId),
      fetchDailyTrend(site.propertyId),
      fetchTopPages(site.propertyId),
    ]);
    return { site, totals, dailyTrend, topPages };
  } catch (err) {
    // Return zero-filled data on error so the site still appears in the dashboard
    console.error(`[dashboard] Failed to fetch data for ${site.name} (${site.propertyId}):`, (err as Error).message);
    return {
      site,
      totals: {
        pageViews: 0, pageViewsChange: 0,
        users: 0, usersChange: 0,
        sessions: 0, sessionsChange: 0,
        avgEngagement: 0, avgEngagementChange: 0,
      },
      dailyTrend: [],
      topPages: [],
    };
  }
}

// ---------------------------------------------------------------------------
// Public API — aggregate across all sites
// ---------------------------------------------------------------------------

// 43 个 Property × 3 类报告 × 2 个时间窗 = 258 次 GA4 调用。
// 全并发会撞 Data API 的并发/配额限制，分批跑；结果缓存 10 分钟，
// 避免每次刷新页面都重新打满一遍。
const CONCURRENCY = 6;
const CACHE_TTL_MS = 10 * 60 * 1000;

async function mapLimit<T, R>(
  items: T[],
  limit: number,
  fn: (item: T) => Promise<R>,
): Promise<R[]> {
  const results = new Array<R>(items.length);
  let next = 0;
  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    for (let i = next++; i < items.length; i = next++) {
      results[i] = await fn(items[i]);
    }
  });
  await Promise.all(workers);
  return results;
}

let _cache: { at: number; data: DashboardData } | null = null;
let _inflight: Promise<DashboardData> | null = null;

export async function fetchDashboardData(): Promise<DashboardData> {
  if (_cache && Date.now() - _cache.at < CACHE_TTL_MS) return _cache.data;
  if (_inflight) return _inflight;

  _inflight = loadDashboardData()
    .then((data) => {
      _cache = { at: Date.now(), data };
      return data;
    })
    .finally(() => {
      _inflight = null;
    });

  return _inflight;
}

async function loadDashboardData(): Promise<DashboardData> {
  const activeSites = SITES.filter((s) => /^\d+$/.test(s.propertyId));

  const sites = await mapLimit(activeSites, CONCURRENCY, fetchSiteData);

  // Aggregate totals
  const totals = {
    pageViews: sites.reduce((sum, s) => sum + s.totals.pageViews, 0),
    users: sites.reduce((sum, s) => sum + s.totals.users, 0),
    sessions: sites.reduce((sum, s) => sum + s.totals.sessions, 0),
    avgEngagement: 0,
  };

  // 按会话语义加权，否则小站与头部站权重相同，汇总值会失真
  const totalSessions = sites.reduce((sum, s) => sum + s.totals.sessions, 0);
  if (totalSessions > 0) {
    const weighted = sites.reduce(
      (sum, s) => sum + s.totals.avgEngagement * s.totals.sessions,
      0,
    );
    totals.avgEngagement = Math.round(weighted / totalSessions);
  }

  return { sites, totals };
}
