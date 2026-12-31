# QA (quick) — sephiriawiki — 2027-01-01 04:00 轮

## 范围

- 本轮变更：新增 1 篇 `content/guides/grimoire-spellbook-guide.md`；新增 1 个原创 SVG `public/images/grimoire-guide-flow.svg`；未改任何既有页
- 线上：https://sephiriawiki.vercel.app/guides/grimoire-spellbook-guide
- 构建报告：`logs/expand-sephiriawiki-2027-01-01-0400.md`

## 结果

**QA: ✅ PASS（1/1 页；0 🔴 阻断 / 0 🟡 警告）**

| 检查项 | 结果 | 证据 |
|---|---|---|
| Residue 扫描 | ✅ | `node scripts/check-site-residue.mjs sephiriawiki` → `✓ sephiriawiki 无模板残留`，exit 0；新 md / SVG 均 0 个 CJK 字符（python 计数 = 0）；无 TODO/FIXME/lorem/TBD；无 `{{` 占位符 |
| lint | ✅ | `node scripts/lint-guides.mjs sephiriawiki --changed` → exit 0，0 ERROR / 0 WARN（新页） |
| 事实标注 | ✅ | 关键事实均有来源：`#grimoire` 标签 = spellbook（Steam `What is the grimoire actually?` 帖）、`Unlock Artifact` 节点解锁（Steam `How to get spells` 帖）、casting mode / Left Shift / `Cast stance input`（Steam `Offensive spell casting needs a rework` 帖）、skills UI / hotkey 绑定（Combo System 公开 beta 公告）、quick cast 键 / RT 默认（1.0.26 公告）、Grimoire Haste / Evasion 缩放（0.12.0 公告）、Magic Wound（1.0.31 公告）、教学屏（Bug Reports 帖） |
| 引文逐字核对 | ✅ | 正文引号内文本逐条对 2027-01-01 抓取原件（Steam 讨论页 HTML + News API 114 条）核验，全部命中：`all items that are #grimoires are active item spell books`、`Grimoires are spells, you'll see them from time to time...`、`You get most of the spells through one of the "Unlock Artifact" nodes in the Destiny Inscription.`、`spellbooks. if you don't have any yet ya gotta unlock em up the inscription tree (meta progression) they are really good tbh.`、`If you hold left shift (by default) you enter casting mode...`、`So in order to cast spells you need spell books...`、`I bind my spells to my thumb buttons...`、`Grimoire haste becomes like what windsong attack speed was`、`But Weapon Damage does not work with it, while Grimoire Damage does.`、`It doesn't auto cast them.`（Meditation Book 段）、`bind hotkeys by dragging skills or entering keys`、`Increases Grimoire Damage by 30%.`、`Magic Wound: Increases Grimoire damage taken by 6% for 10 seconds. (Max 5 stacks)`、`A collection of support artifacts that allow more effective use of spellbooks.`、`#Lake: A combo that enhances maximum MP and MP-using abilities.`、`Magic quick slots can now be expanded up to 8 slots.`、`More quick cast keys can now be added in the Options - Gamepad menu`、`The RT key has been changed to the default key for Quick Cast 1`、`A gamepad skill UI is now displayed on screen.`、`Evasion increases Grimoire Damage per 5/4/3/2/1`、`6 Artifact and 1 Grimoire have been added.`、`Added 2 new Artifacts, 2 new Tablets, and 1 new Grimoire.`、`Subspace Shop: Fixed an issue where magic icons did not disappear after purchasing spellbooks.`、`Unlock Grimoires at the mirror, use a Mixing Pot, obtain a Grimoire from the pot`、`Fixed an issue where magic casting mode was not canceled while the Steam overlay was open.`——均已用脚本在原件中 grep 命中 |
| 官方 vs 社区区分 | ✅ | 公告数字与线文标 `[Official]`；解锁路径 / 施法键位 / 分享经验标 `[Community]`；未把社区说法写成官方事实（如「Unlock Artifact 节点解锁」无官方直述，正文写「Players asking how to get them get the same answer」）；「No official announcement read for this page gives a full spell list」明写 |
| 版本号 / 日期 | ✅ | 1.0.26 = 2026-08-13；0.12.0 = 2026-05-13；1.0.31 = 2026-09-10；1.1.0 Beta = 2026-10-29；0.7.43 = 2025-07-01；0.11.0 = 2026-03-25；0.11.5 = 2026-04-03；0.10.15 = 2026-02-12；0.8.13 = 2025-09-17；Combo System beta = 2025-10-01（均为 News API gid 日期）；帖子 OP 日期按 Steam 页面显示 + 原始 timestamp 核过（Apr 2025 修正为 2025-04-06 / 04-07 UTC；Aug 2026；Jul 2026；Sep 2025；Sep 2026；Dec 2026） |
| 写作规格 | ✅ | title 60 字符（40–60）；description 149 字符（140–160）；md H1 = 1（线上渲染 H1 = 1）；首段 49 词（40–60）；lint 词数 **1,508**（800–1,600 内，≥1,200）；H2 7，无跳级；站内链接 6 个落点（artifacts-guide / builds-guide / combo-system-guide / controller-casting-keybind-fix-guide / inscriptions-guide / staff-build-guide） |
| 非文字元素 | ✅ | 原创 SVG `public/images/grimoire-guide-flow.svg`（900×620，英文，`<title>`/`<desc>`，xmllint 通过，5,818 bytes，0 CJK；线上 200 `image/svg+xml` 5,818 bytes，与本地 `cmp` 一致；文本宽度按 chars×fs×0.52 估测，所有框内文本 ≤ 420px、全画布 ≤ 644px）+ 2 张数据表（表 1「Question / Answer / Source」头+5 数据行；表 2「Stat / What it does / Source」头+6 数据行；渲染 `<tr>` 合计 13）；未用竞品截图或 AI 假游戏画面 |
| 内部链接与 related | ✅ | related 6 个（`controller-casting-keybind-fix-guide` / `combo-system-guide` / `inscriptions-guide` / `artifacts-guide` / `staff-build-guide` / `builds-guide`）均存在、块状数组（lint exit 0）；正文 6 个落点均存在；线上 `/guides` 列表与 sitemap 均含新页 |
| 来源 | ✅ | 20 条 `sources` = Official 10 + Community 9 + Editorial 1；全部有 URL + 日期（含 accessed 2027-01-01）；10 个 Official URL 实测 200（store.steampowered.com/news/app/2436940/view/<gid>）、9 个 Community 帖均 200、Editorial 为本页自链；≥2 独立来源 + ≥1 官方 |
| 重复 / 自噬 | ✅ | 与 `controller-casting-keybind-fix-guide`（手柄施法键位/patch 1.0.26 重点）、`combo-system-guide`（combo 等级/bond artifact/Fruit Skewer 重点）、`inscriptions-guide`（Destiny Inscription 树/宝石重点）、`artifacts-guide`（artifact 通行品）、`staff-build-guide`（Staff 构筑）分工；全站 grep `grimoire` 只有 7 篇顺带提及，**无任何一页讲「grimoire 是什么 / 怎么拿 / 怎么施法」** |
| 广告位 | ✅ | `node scripts/check-ad-slots.mjs sephiriawiki --live` → exit 0，`共 1 站，通过 1，失败 0`；新页线上 `<div id="container-` 2 处（与站内其它攻略页一致口径） |
| SEO 检查（线上） | ✅ | `node scripts/seo-check.mjs --site sephiriawiki --live --report logs/seo-fix-sephiriawiki.md` → **exit 0**，ERROR 0 / WARN 103；report 中 `grimoire-spellbook-guide` 0 条（新页无 WARN）；无结构层 ERROR |
| 线上验证 | ✅ | `dig +short @1.1.1.1 sephiriawiki.vercel.app` → `216.198.79.195`；`curl --resolve sephiriawiki.vercel.app:443:216.198.79.195 https://sephiriawiki.vercel.app/guides/grimoire-spellbook-guide` → **HTTP 200**（82,838 bytes）；`<h1` ×1；`<tr>` 13；`<table>` 2；ad container 2；SVG 引用 2；canonical 指向自身；title = `Sephiria Grimoire Guide: What It Is and How to Unlock Spells · Sephiria Wiki` |
| sitemap | ✅ | 生产域 `/sitemap.xml` → HTTP 200，**64** 条 `<loc>`，含 `grimoire-spellbook-guide` 1 次；`/guides` → HTTP 200 含新 slug |
| 线上 SVG | ✅ | 生产域 `/images/grimoire-guide-flow.svg` → HTTP 200，`image/svg+xml`，5,818 bytes（与本地 `cmp` 一致） |

## 诚实标注

- `Unlock Artifact` 节点解锁 spells 与 casting mode / Left Shift 操作来自 Steam 社区回复（非官方文档原文），正文标 `[Community, Steam thread, ...]`。
- 官方与社区都写明：没有官方 spell 全表 / 掉落率表，正文直接写 `No announcement read for this page gives a full spell list`。
- 「Grimoire 是 spellbook、带 #grimoire 标签」的标签细节来自玩家回复，标 `[Community]`，官方公告只用 `spellbook` 词于 #Academy / skills UI 上下文（逐字引）。
- 1.0.31 Magic Wand 被 Prismatic Magic Wand 替换的引文逐字来自 1.0.31 公告。
- 「a first-time tutorial」来自 2026-12-03/04 Bug Reports 帖（Community），未声称官方教程存在。

## QA 结论

✅ **PASS** — 无 🔴 阻断、无 🟡 警告；需主 Agent 统一 commit（未 commit）。
