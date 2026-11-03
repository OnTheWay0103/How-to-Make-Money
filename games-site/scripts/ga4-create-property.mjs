#!/usr/bin/env node
/**
 * 调 dashboard 的 `/api/ga4/property` 建 GA4 属性 + web data stream，
 * 拿回 `propertyId` 与 `measurementId`（`G-XXXXXXXXXX`），然后：
 *   1. 写 `<site>/lib/seo-config.ts` 与 `dashboard/lib/sites.ts`
 *   2. 回填飞书「站点台账(人工)」的 GA4 两列
 *
 * 为什么绕一圈调 dashboard：GA 的私钥只存在 Vercel 环境变量里（Sensitive，
 * `vercel env pull` 拉不出来），与其再导一份 JSON key 到本机多养一个凭证，
 * 不如让 dashboard 用已有凭证开接口。实现见 scripts/lib/ga4-property.mjs。
 *
 * 用法：
 *   node scripts/ga4-create-property.mjs --list
 *   node scripts/ga4-create-property.mjs --name "Foo Wiki" --dir foowiki --siteurl foowiki.vercel.app
 *   node scripts/ga4-create-property.mjs --dir foowiki          # 只回填飞书（属性已建好时）
 *   node scripts/ga4-create-property.mjs --delete 123456789     # 建坏了回滚
 *
 * 建站时由 `new-site.mjs` 自动调用（`--no-ga4` 关掉）。
 */

import fs from 'node:fs';
import path from 'node:path';
import {
  GA_IDS_FILE,
  applyGaIds,
  backfillManualLedger,
  createPropertyForSite,
  dashboardCall,
  readGaIds,
} from './lib/ga4-property.mjs';

const REPO = path.resolve(import.meta.dirname, '..');
const OUT = path.join(REPO, '.agent', 'new-site-ga4.json');

function opt(flag, fallback) {
  const i = process.argv.indexOf(flag);
  return i !== -1 && process.argv[i + 1] ? process.argv[i + 1] : fallback;
}

const has = (flag) => process.argv.includes(flag);

async function main() {
  if (has('--list')) {
    const d = dashboardCall('GET', '/api/ga4/property');
    console.log(`账号下共 ${d.count} 个属性：`);
    for (const p of d.properties) console.log(`  ${p.propertyId}  ${p.displayName}`);
    return;
  }

  const delId = opt('--delete', null);
  if (delId) {
    const d = dashboardCall('DELETE', `/api/ga4/property?id=${encodeURIComponent(delId)}`);
    console.log(`已删除属性 ${d.deleted}（GA4 侧进入回收站，35 天内可恢复）。`);
    return;
  }

  const dir = opt('--dir', null);
  const name = opt('--name', null);
  const siteUrl = opt('--siteurl', null) ?? undefined;
  const month = opt('--month', undefined);

  // 只回填：属性已经建好（在 .agent/ga4-ids.json 里），这次只补飞书 + 落地。
  if (dir && !name) {
    const known = readGaIds()[dir];
    if (!known) {
      throw new Error(
        `${dir} 在 ${path.relative(REPO, GA_IDS_FILE)} 里没有记录。要新建属性请带 --name。`,
      );
    }
    console.log(`复用已建属性：${known.propertyId} / ${known.gaId}`);
    applyGaIds(GA_IDS_FILE, { only: dir });
    reportLedger(
      dir,
      backfillManualLedger(dir, known, { ...(month ? { month } : {}), host: siteUrl, createIfMissing: true }),
    );
    return;
  }

  if (!name) {
    console.error(
      [
        '用法：',
        '  node scripts/ga4-create-property.mjs --list',
        '  node scripts/ga4-create-property.mjs --name "Foo Wiki" [--siteurl foowiki.vercel.app] [--dir foowiki]',
        '  node scripts/ga4-create-property.mjs --dir foowiki        # 只回填飞书',
        '  node scripts/ga4-create-property.mjs --delete 123456789',
      ].join('\n'),
    );
    process.exit(1);
  }

  if (dir) {
    const existed = readGaIds()[dir];
    if (existed && !has('--force')) {
      throw new Error(
        `${dir} 已经建过 GA4 属性（${existed.propertyId} / ${existed.gaId}），重复建会在账号里留一个孤儿属性。\n` +
          `要复用就只回填：node scripts/ga4-create-property.mjs --dir ${dir}\n` +
          `确实要再建一个：加 --force。`,
      );
    }
  }

  // 不带 --dir 时只建属性、不落地（老用法，给「先建好、稍后再接」的场景留着）。
  if (!dir) {
    const d = dashboardCall('POST', '/api/ga4/property', { displayName: name, siteUrl });
    writeArtifact({ ...d, dir: null, displayName: name, siteUrl });
    console.log('已创建 GA4 属性：');
    console.log(`  propertyId    : ${d.propertyId}`);
    console.log(`  measurementId : ${d.measurementId}`);
    console.log(`\n已写入 ${path.relative(REPO, OUT)}`);
    console.log('没带 --dir，站点配置与飞书都没动。要落地请带 --dir <站点目录> 重跑。');
    return;
  }

  return createPropertyForSite({
    dir,
    displayName: name,
    siteUrl,
    ...(month ? { month } : {}),
  }).then((r) => {
    writeArtifact({
      propertyId: r.propertyId,
      measurementId: r.gaId,
      propertyName: r.propertyName,
      streamName: r.streamName,
      dir,
      displayName: name,
      siteUrl,
    });

    console.log('已创建 GA4 属性：');
    console.log(`  propertyId    : ${r.propertyId}`);
    console.log(`  measurementId : ${r.gaId}`);
    console.log(`  propertyName  : ${r.propertyName}`);
    console.log(`\n已并入 ${path.relative(REPO, GA_IDS_FILE)}`);
    reportLedger(dir, r.ledger);
    console.log(
      '\n不用再单独给服务账号加该属性的读取者 —— 它是账号级「编辑者」，新属性自动继承。',
    );
  });
}

function writeArtifact({ propertyId, measurementId, propertyName, streamName, dir, displayName, siteUrl }) {
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(
    OUT,
    JSON.stringify(
      {
        createdAt: new Date().toISOString(),
        dir: dir ?? null,
        displayName,
        siteUrl: siteUrl ?? null,
        propertyId,
        measurementId,
        propertyName,
        streamName,
      },
      null,
      2,
    ),
  );
}

function reportLedger(dir, r) {
  if (r.created) console.log(`✓ 飞书「${r.table}」补了 ${dir} 一行（站点 + GA4 两列）`);
  else if (r.updated) console.log(`✓ 飞书「${r.table}」已回填 ${dir} 的 GA4 两列`);
  else if (r.unchanged) console.log(`- 飞书表无需改动（${r.reason}）`);
  else console.warn(`⚠ 飞书未回填：${r.reason}`);
}

try {
  await main();
} catch (err) {
  console.error(err.message);
  process.exit(1);
}
