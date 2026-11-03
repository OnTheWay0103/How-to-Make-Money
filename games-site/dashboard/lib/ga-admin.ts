import { AnalyticsAdminServiceClient } from '@google-analytics/admin';

/**
 * GA4 Admin API 封装 —— 只做「建站时开属性」这一件事。
 *
 * 凭证直接复用 Data API 那套（`GA_CLIENT_EMAIL` / `GA_PRIVATE_KEY`，Sensitive，
 * 只存在于 Vercel 环境变量）。所以本地不需要再导一份 JSON key：
 * 要建属性就调 dashboard 的 `/api/ga4/property`，凭证永远只有一份。
 *
 * 权限前提：服务账号必须是 GA4 **账号级**「编辑者」。
 * 只有各 property 的查看者时，`createProperty` 会回 PERMISSION_DENIED。
 */

/** 我们所有 property 都挂在这一个 GA4 账号下（2026-11-03 实测）。 */
const DEFAULT_ACCOUNT_ID = '399603028';

function accountId(): string {
  const raw = process.env.GA4_ACCOUNT_ID || DEFAULT_ACCOUNT_ID;
  return raw.replace(/^accounts\//, '');
}

let _admin: AnalyticsAdminServiceClient | null = null;

export function getAdminClient(): AnalyticsAdminServiceClient {
  if (_admin) return _admin;

  const email = process.env.GA_CLIENT_EMAIL;
  const key = process.env.GA_PRIVATE_KEY?.replace(/\\n/g, '\n');
  if (!email || !key) {
    throw new Error('Missing GA_CLIENT_EMAIL or GA_PRIVATE_KEY environment variables.');
  }

  _admin = new AnalyticsAdminServiceClient({
    credentials: { client_email: email, private_key: key },
  });
  return _admin;
}

export interface CreatedProperty {
  propertyName: string;
  propertyId: string;
  streamName: string;
  measurementId: string;
}

const normalizeUri = (siteUrl?: string) => {
  if (!siteUrl) return undefined;
  const host = siteUrl
    .trim()
    .replace(/^https?:\/\//i, '')
    .replace(/\/+$/, '');
  return host ? `https://${host}/` : undefined;
};

/**
 * 建一个 WEB 属性 + 一个 web data stream，返回 propertyId 与 measurementId
 * （即写进 `<site>/lib/seo-config.ts` 和 `dashboard/lib/sites.ts` 的那两个值）。
 */
export async function createWebProperty({
  displayName,
  siteUrl,
}: {
  displayName: string;
  siteUrl?: string;
}): Promise<CreatedProperty> {
  const name = displayName.trim();
  if (!name) throw new Error('displayName 不能为空');
  if (name.length > 100) throw new Error('displayName 超过 GA4 上限 100 字符');

  const admin = getAdminClient();

  const [property] = await admin.createProperty({
    property: {
      parent: `accounts/${accountId()}`,
      displayName: name,
      // 统一 UTC + USD：站点是英文站，营收以美元计（Adsterra 结算币种）
      timeZone: 'Etc/UTC',
      currencyCode: 'USD',
    },
  });

  const propertyName = property.name;
  if (!propertyName) throw new Error('createProperty 未返回属性名');

  try {
    const [stream] = await admin.createDataStream({
      parent: propertyName,
      dataStream: {
        type: 'WEB_DATA_STREAM',
        displayName: siteUrl ?? name,
        webStreamData: { defaultUri: normalizeUri(siteUrl) },
      },
    });

    const measurementId = stream.webStreamData?.measurementId;
    if (!measurementId) throw new Error('createDataStream 未返回 measurementId');

    return {
      propertyName,
      propertyId: propertyName.split('/')[1],
      streamName: stream.name ?? '',
      measurementId,
    };
  } catch (err) {
    // 数据流建失败就别留个空属性在账号里，否则以后按名字对不上。
    await admin.deleteProperty({ name: propertyName }).catch(() => {});
    throw err;
  }
}

/** 删（移入回收站）一个属性。建站失败回滚、以及自检时用。 */
export async function deleteProperty(propertyId: string): Promise<void> {
  const id = String(propertyId).replace(/^properties\//, '').trim();
  if (!/^\d+$/.test(id)) throw new Error(`propertyId 不合法：${propertyId}`);
  await getAdminClient().deleteProperty({ name: `properties/${id}` });
}

/** 列出账号下全部属性（自检 / 对账用）。 */
export async function listProperties() {
  const admin = getAdminClient();
  // v1beta 的 listProperties 用 filter 表达父账号，没有 parent 字段。
  const [props] = await admin.listProperties({
    filter: `parent:accounts/${accountId()}`,
    pageSize: 200,
  });
  return props.map((p: { name?: string | null; displayName?: string | null; parent?: string | null }) => ({
    propertyId: p.name?.split('/')[1] ?? '',
    displayName: p.displayName ?? '',
    parent: p.parent ?? '',
  }));
}
