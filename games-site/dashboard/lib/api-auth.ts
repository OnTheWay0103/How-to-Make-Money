import { timingSafeEqual } from 'node:crypto';
import { NextResponse } from 'next/server';

/**
 * 内部接口的共享令牌校验。
 *
 * 这些接口（`/api/diagnostics`、`/api/ga4/*`）会暴露 GA4 账号 ID、全部属性 ID、
 * 每站 PV，还有能**建/删 GA4 属性**的写操作。dashboard 是公开域名（`*.vercel.app`），
 * 没有这一层就是谁都能调。
 *
 * - 令牌只存在于 Vercel 环境变量 `DASHBOARD_TOKEN`（Sensitive）和本机
 *   `~/.config/games-site/dashboard-token`（600），**MUST NOT 入库**；
 * - 校验失败一律回 **404** 而不是 401/403：不告诉外面这里有个受保护的接口；
 * - `DASHBOARD_TOKEN` 没配时**失败关闭**（fail closed），宁可自己调不通也不敞开。
 */
export function isAuthorized(req: Request): boolean {
  const expected = process.env.DASHBOARD_TOKEN;
  if (!expected) return false;

  const got = req.headers.get('x-dashboard-token');
  if (!got) return false;

  const a = Buffer.from(got, 'utf8');
  const b = Buffer.from(expected, 'utf8');
  // timingSafeEqual 要求等长，长度不同直接否（长度本身不是秘密）。
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

/** 未授权统一返回 404，避免暴露路由存在。 */
export function notFound(): NextResponse {
  return NextResponse.json({ error: 'Not Found' }, { status: 404 });
}

/** `DASHBOARD_TOKEN` 没配时的显式报错（只在服务端日志里看得见）。 */
export function misconfigured(): NextResponse {
  return NextResponse.json(
    { error: 'DASHBOARD_TOKEN 未配置，该接口已关闭' },
    { status: 503 },
  );
}
