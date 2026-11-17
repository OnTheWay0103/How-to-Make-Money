#!/usr/bin/env node
/**
 * serp-verdict.mjs — 闸门 2 的 SERP 结论回写（2026-11-16 加）
 *
 * ── 为什么有它（2026-11-14~16 实测）────────────────────────────────────────
 * 排序第一键是「攻略型词绝对数」，而攻略型词多 ≈ 大作 ≈ 一定有 Fextralife /
 * Game8 / IGN / Fandom 的专属 hub。闸门 2 的域名探测看不见这些品牌 hub，所以
 * 队列前 5 名看起来 P 很低，主 Agent 一做 SERP 复核就被全部划掉 —— 而且被划掉的
 * 不补位、结论也不落盘，下一轮脚本重新按同样的排序取同样的 5 个，
 * 第 6 名之后真正能建的候选（11-16 的 Electoral Carnage / CPM 2）永远进不了队列。
 * 实测连续 4 轮（11-14 21:00 ~ 11-16 04:00）队列逐字相同、0 产出。
 *
 * ── 做法 ───────────────────────────────────────────────────────────────────
 * 把每轮主 Agent 的 SERP 结论写进 logs/serp-verdicts.json，daily-scan 读取后按
 * `P_eff = max(P_探测, P_SERP)` 重判 gate2：P_eff ≥ 3 的候选直接不进队列，
 * 名额自动顺延给后面的候选。结论有效期 TTL_DAYS（默认 30 天），过期自动重判 ——
 * 竞争不会一夜消失，但也不该永久判死。
 *
 * ── 用法 ───────────────────────────────────────────────────────────────────
 *   node scripts/serp-verdict.mjs --set <slug> --p 3.5 --note "Game8 + Fextralife 两个厚站"
 *   node scripts/serp-verdict.mjs --set <slug> --old 2 --new 4 --note "2 个老站 + 4 个发行周新站"
 *   node scripts/serp-verdict.mjs --set <slug> --official --note "发行商官方 wiki: wiki.hoodedhorse.com"   # 硬否决
 *   node scripts/serp-verdict.mjs --set <slug> --old 0 --new 4 --cohort --note "4 站全部发行 ±3 天注册"       # 红海同批标记
 *   node scripts/serp-verdict.mjs --set <slug> --p 1 --note "SERP 仅单篇，无专属 hub" --name "Game Name"
 *   node scripts/serp-verdict.mjs --list
 *   node scripts/serp-verdict.mjs --list --json
 *   node scripts/serp-verdict.mjs --prune        # 清掉过期条目
 *
 * 退出码：0 正常；2 用法错误。
 */

import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
export const VERDICT_FILE = path.join(ROOT, 'logs', 'serp-verdicts.json');
/* 闸门 3（可写性 / 撞名）的落盘 —— 2026-11-17 加。
   为什么需要：闸门 2 的 `P` 只量竞争，量不到「这堆词根本不属于这款游戏」。
   2026-11-17 实测 Auto Immune（292 词里 143 条是医疗词，指向本作仅 3 条）和
   Catacomb（154 词 0 条指向 appid 4794160）都过了闸 1/闸 2，
   但闸 3 不通过。结论只写在当天 md 里 → 第二天脚本按同一排序再排一遍，
   md 又被下一轮覆盖，和 11-14~16 连续 4 轮同队列的失效模式完全一样。
   P 不能改成 ≥3 来凑排除（那是篡改竞争测量），所以单独记一份。 */
export const GATE3_FILE = path.join(ROOT, 'logs', 'gate3-rejects.json');
export const TTL_DAYS = 30;

function readStore() {
  try {
    const raw = JSON.parse(fs.readFileSync(VERDICT_FILE, 'utf8'));
    if (raw && typeof raw.verdicts === 'object' && raw.verdicts) return raw;
  } catch {
    // 文件不存在或损坏都当作空库 —— 回写是增益项，MUST NOT 因为它挂掉整轮扫描
  }
  return { ttlDays: TTL_DAYS, updatedAt: null, verdicts: {} };
}

function writeStore(store) {
  fs.mkdirSync(path.dirname(VERDICT_FILE), { recursive: true });
  store.ttlDays = TTL_DAYS;
  store.updatedAt = new Date().toISOString();
  fs.writeFileSync(VERDICT_FILE, JSON.stringify(store, null, 2) + '\n');
}

function daysSince(iso) {
  const t = Date.parse(iso);
  if (Number.isNaN(t)) return Infinity;
  return (Date.now() - t) / 86_400_000;
}

/**
 * 返回 `Map<slug, { p, note, name, checkedAt, ageDays, fresh }>`。
 * stderr 不再打印任何东西：调用方（daily-scan）自己决定怎么记。
 */
export function loadVerdicts(ttlDays = TTL_DAYS) {
  const store = readStore();
  const out = new Map();
  for (const [slug, v] of Object.entries(store.verdicts)) {
    const age = daysSince(v.checkedAt);
    out.set(slug, { ...v, ageDays: Number(age.toFixed(1)), fresh: age <= ttlDays });
  }
  return out;
}

/**
 * 闸门 3（可写性 / 撞名）排除名单。
 * 返回 `Map<slug, { reason, name, rejectedAt, ageDays, fresh }>`。
 * 与 SERP 结论一样带 TTL：撞名通常不会自己消失，但游戏真的火起来会变 —— 30 天后重判。
 */
export function loadGate3Rejects(ttlDays = TTL_DAYS) {
  let raw = null;
  try {
    raw = JSON.parse(fs.readFileSync(GATE3_FILE, 'utf8'));
  } catch {
    // 不存在或损坏都当空库 —— 与 SERP 结论同口径，MUST NOT 因此挂掉整轮扫描
  }
  const out = new Map();
  const rejects = raw && typeof raw.rejects === 'object' && raw.rejects ? raw.rejects : {};
  for (const [slug, v] of Object.entries(rejects)) {
    const age = daysSince(v.rejectedAt);
    out.set(slug, { ...v, ageDays: Number(age.toFixed(1)), fresh: age <= ttlDays });
  }
  return out;
}

function readGate3Store() {
  try {
    const raw = JSON.parse(fs.readFileSync(GATE3_FILE, 'utf8'));
    if (raw && typeof raw.rejects === 'object' && raw.rejects) return raw;
  } catch {
    // 同上
  }
  return { ttlDays: TTL_DAYS, updatedAt: null, rejects: {} };
}

function writeGate3Store(store) {
  fs.mkdirSync(path.dirname(GATE3_FILE), { recursive: true });
  store.ttlDays = TTL_DAYS;
  store.updatedAt = new Date().toISOString();
  fs.writeFileSync(GATE3_FILE, JSON.stringify(store, null, 2) + '\n');
}

/* ─── CLI ─────────────────────────────────────────────────────────────────── */
const isMain = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(import.meta.filename);
if (!isMain) {
  // 被 import 时什么都不做
} else {
  const argv = process.argv.slice(2);
  const has = (f) => argv.includes(f);
  const val = (f) => {
    const i = argv.indexOf(f);
    return i >= 0 ? argv[i + 1] : undefined;
  };

  if (has('--set')) {
    const slug = val('--set');
    const pRaw = val('--p');
    const note = val('--note');
    const name = val('--name');
    const official = has('--official');
    const cohort = has('--cohort');
    const oldRaw = val('--old');
    const newRaw = val('--new');
    const p = Number(pRaw);
    const oldCount = oldRaw === undefined ? undefined : Number(oldRaw);
    const newCount = newRaw === undefined ? undefined : Number(newRaw);

    if (!slug || !/^[a-z0-9]+$/.test(slug)) {
      console.error('❌ --set 需要小写字母数字 slug，例如 --set electoralcarnage');
      process.exit(2);
    }
    for (const [flag, value] of [['--old', oldCount], ['--new', newCount]]) {
      if (value !== undefined && (!Number.isInteger(value) || value < 0)) {
        console.error(`❌ ${flag} 需要 ≥ 0 的整数（站点个数）`);
        process.exit(2);
      }
    }
    if (official && pRaw !== undefined) {
      console.error('❌ --official 与 --p 互斥：官方 wiki 直接硬否决，不参与计分');
      process.exit(2);
    }
    if (!official && oldRaw === undefined && newRaw === undefined && (!Number.isFinite(p) || p < 0)) {
      console.error('❌ 需要 --p（旧口径）或 --old/--new（新口径）或 --official（官方 wiki）');
      process.exit(2);
    }
    if (!note || !note.trim()) {
      console.error('❌ --note 必填：写清 SERP 命中了哪几个专属 hub（这是复核证据链）');
      process.exit(2);
    }

    const store = readStore();
    const entry = {
      name: name || store.verdicts[slug]?.name || slug,
      note: note.trim(),
      checkedAt: new Date().toISOString(),
    };
    if (official) entry.official = true;
    if (cohort) entry.cohort = true;
    if (oldCount !== undefined) entry.old = oldCount;
    if (newCount !== undefined) entry.new = newCount;
    if (!official) {
      entry.p = Number.isFinite(p) ? p : Number((((oldCount ?? 0) + Math.min(newCount ?? 0, 1))).toFixed(2));
    }
    store.verdicts[slug] = entry;
    writeStore(store);
    const verdict = official
      ? '官方 wiki，硬否决'
      : oldCount !== undefined || newCount !== undefined
        ? `P_SERP=${entry.p}（老 ${oldCount ?? 0} + 新站合并 ${Math.min(newCount ?? 0, 1)}）`
        : `P_SERP=${p}`;
    console.log(`✅ ${slug} → ${verdict}（${entry.p >= 3 || official ? '后续队列将跳过' : '可进队列'}），TTL ${TTL_DAYS} 天`);
    console.log(`   文件：${path.relative(ROOT, VERDICT_FILE)}`);
    process.exit(0);
  }

  if (has('--reject3')) {
    const slug = val('--reject3');
    const reason = val('--reason');
    const name = val('--name');
    if (!slug || !/^[a-z0-9]+$/.test(slug)) {
      console.error('❌ --reject3 需要小写字母数字 slug，例如 --reject3 autoimmune');
      process.exit(2);
    }
    if (!reason || !reason.trim()) {
      console.error('❌ --reason 必填：写清闸门 3 卡在哪（撞名证据要给具体词条与计数）');
      process.exit(2);
    }
    const store = readGate3Store();
    store.rejects[slug] = {
      name: name || store.rejects[slug]?.name || slug,
      reason: reason.trim(),
      rejectedAt: new Date().toISOString(),
    };
    writeGate3Store(store);
    console.log(`✅ ${slug} → 闸门3 排除（TTL ${TTL_DAYS} 天，期间不进采词队列也不进建站队列）`);
    console.log(`   文件：${path.relative(ROOT, GATE3_FILE)}`);
    process.exit(0);
  }

  if (has('--unreject3')) {
    const slug = val('--unreject3');
    const store = readGate3Store();
    if (!slug || !store.rejects[slug]) {
      console.error('❌ 该 slug 不在闸门3 名单里');
      process.exit(2);
    }
    delete store.rejects[slug];
    writeGate3Store(store);
    console.log(`✅ ${slug} 已移出闸门3 名单，下一轮重新判定`);
    process.exit(0);
  }

  if (has('--prune')) {
    const store = readStore();
    let removed = 0;
    for (const [slug, v] of Object.entries(store.verdicts)) {
      if (daysSince(v.checkedAt) > TTL_DAYS) {
        delete store.verdicts[slug];
        removed++;
      }
    }
    writeStore(store);
    console.log(`✅ 清理过期条目 ${removed} 条（TTL ${TTL_DAYS} 天）`);
    process.exit(0);
  }

  if (has('--list') || argv.length === 0) {
    const map = loadVerdicts();
    const rows = [...map.entries()].sort((a, b) => Date.parse(b[1].checkedAt) - Date.parse(a[1].checkedAt));
    if (has('--json')) {
      console.log(
        JSON.stringify(
          rows.map(([slug, v]) => ({ slug, ...v })),
          null,
          2,
        ),
      );
      process.exit(0);
    }
    if (!rows.length) {
      console.log(`（空）尚未记录任何 SERP 结论。文件：${path.relative(ROOT, VERDICT_FILE)}`);
      process.exit(0);
    }
    console.log(`SERP 复核结论（TTL ${TTL_DAYS} 天，P_eff ≥ 3 的候选不进队列）：\n`);
    for (const [slug, v] of rows) {
      const flag = v.fresh ? '✓' : '⌛过期';
      console.log(`${flag} ${slug}  P_SERP=${v.p}  (${v.ageDays} 天前)  ${v.name}`);
      console.log(`    ${v.note}`);
    }
    const g3 = [...loadGate3Rejects().entries()].sort(
      (a, b) => Date.parse(b[1].rejectedAt) - Date.parse(a[1].rejectedAt),
    );
    if (g3.length) {
      console.log(`\n闸门3 排除名单（TTL ${TTL_DAYS} 天，期间不采词也不进建站队列）：\n`);
      for (const [slug, v] of g3) {
        console.log(`${v.fresh ? '✓' : '⌛过期'} ${slug}  (${v.ageDays} 天前)  ${v.name}`);
        console.log(`    ${v.reason}`);
      }
    }
    process.exit(0);
  }

  console.error(
    '用法：--set <slug> --p <n> --note "<证据>" ｜ --list [--json] ｜ --prune ｜ --reject3 <slug> --reason "<证据>" ｜ --unreject3 <slug>',
  );
  process.exit(2);
}
