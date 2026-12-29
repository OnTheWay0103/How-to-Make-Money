# 扩充记录 — sephiriawiki（2026-12-29 21:00 轮）

> 任务编号：EXPAND-2026-12-29-2100-sephiriawiki
> 站点：`sephiriawiki`（Sephiria，TEAM HORAY；host: sephiriawiki.vercel.app，Steam appid 2436940）
> 结果：built（新增 1 页 `mid-run-save-guide`）
> Gate：`node scripts/expansion-targets.mjs --verify sephiriawiki` → exit 0（`PV30=1202 状态=加码`）

## 1. 选题依据（complaint-driven 为主 + system-inventory 复核）

2026-12-29 21:03–21:12 抓取：Steam 讨论区 General 列表第 1–3 页（`fp=1..3`，各 15 帖）+ Bug Reports 列表第 1–3 页（`fp=1..3`，各 15 帖），逐帖抓取 16 个主题帖全文（含热门回复帖：`what build is the best so far?` 11 回复、`Please revert the Barnacle crossbow`、`AI Disclosure` 25 回复、`Mid Run Save a thing?` 3 回复、`I am Sephiroth's Contractor`、`Give me some of your favorite builds!`、`Personalizing or increasing potion box drops in multiplayer` 13 回复、`Shooting Star on Pause Menu?`、`Toughness Stat`、`Got stuck in the border of a bookcase and it ruined my day.` 7 回复、`I keep getting "cannot open during combat"...`）；Steam 负评测列表 `negativereviews/?browsefilter=mostrecent&l=english`（10 条，10-30 → 12-28）+ 最近评测 `reviews/?browsefilter=mostrecent&l=english`（10 条，12-27 → 12-29）；Steam News API（`ISteamNews/GetNewsForApp/v2`，appid 2436940，count=200 → 114 条全量，2024-06-10 → 2026-12-04）+ Steam News Hub（`store.steampowered.com/news/app/2436940` 页面 50 条 events，取 `view` URL 与 gid 对照）；置顶官方 Technical Support FAQ 帖；Reddit `r/Sephiria` → 403 不可达（无 Reddit 来源）。

| 面 | 层级 | URL | 抓取日期 | 关键内容 |
|---|---|---|---|---|
| Steam 讨论 — `Mid Run Save a thing?`（General，3 条回复；列表页无标题，帖内 OP 标题） | Community | https://steamcommunity.com/app/2436940/discussions/0/596271270005376516/ | OP 2025-04-04；回复 2025-04-04（Steam 标记为解答）、2026-12-28 两次；12-29 抓取 | OP：`Hey was just wondering if mid run saving was a thing in this game. Bought it regardless as I loved Dungreed just looking for some info for future runs. Thanks.`；解答回复：`If you quit a game, it'll return at the start of the latest area.`；12-28 回复 #2：`Does this also work for co-op?`；#3 为引文气泡，HTML 中无正文 |
| Steam 讨论 — `Got stuck in the border of a bookcase and it ruined my day.`（General，7 条回复） | Community | https://steamcommunity.com/app/2436940/discussions/0/569300630414448398/ | OP 2026-10-19；回复至 2026-10-31；12-29 抓取 | OP：`I ended up having to quit out of the game, lost all my sapphires`；回复 #4：`I mean, "quit" restarts at the start of the floor for me. It's only "Forfeit" that kills the run. (You could even use this for savescumming if you wanted; the item RNG is fixed but it could save you some rerolls)` |
| Steam 负评测列表（English negative-only，10 条） | Community | https://steamcommunity.com/app/2436940/negativereviews/?browsefilter=mostrecent&l=english | 12-29 抓取（10-30 → 12-28 的 10 条） | 11-08（70.1h）：`Had an awesome built after 10 hours of playing. About to go fight Askard. Got stuck in the table. I and my friend had to forfeit the run. Absolutely ♥♥♥♥♥♥♥♥. Please fix it.`；11-07（26.4h）：`Game ending bug that players can encounter that's been known for months. The bench after 3rd boss can trap players with no way to tp or esscape.`；10-30（49.2h）：`There is zero way to rejoin. You waste hours leveling gear, backpack jenga, and working towards victory only to have it randomly snatched away.`；11-07（31.6h）：`Please add the unstuck button`；11-07（70.1h）：`Mechanically and visually the game is a masterpiece. Unfortunately...`；12-04：AI 翻译披露；11-11：29.0h；11-02：AI；11-01：colourblind mode；12-28（2.7h）：`lovely aesthetic...` |
| Steam 公告 — `1.1.5 Update` | Official | https://store.steampowered.com/news/app/2436940/view/694279538276827979 | 2026-12-04；12-29 News API + 公告页 | `Improved an issue where the entire save slot could not be loaded if part of the save data was corrupted.`；`Fixed an issue where the save file path could be set incorrectly in certain environments.`；`Fixed an issue where you could get stuck on a blank screen if a mid-run save failed to load.` + `In this case, a notice is now displayed and you are returned to the village.` |
| Steam 公告 — `1.1.1 Update` | Official | https://store.steampowered.com/news/app/2436940/view/694276363007297537 | 2026-10-30；12-29 News API | `Fixed a bug where potions in the extra potion slots granted by the 'Alchemy' combo were not saved in mid-run saves.`；另有 mod 校验与 minor bugs |
| Steam 公告 — `1.1.0 Beta Update` | Official | https://store.steampowered.com/news/app/2436940/view/694276363007295839 | 2026-10-29；12-29 News API | `Please back up your existing save data before joining the beta test.`（链接 Save data location guide）；Steam Workshop mod support；Workshop beta 分支 |
| Steam 公告 — `1.0 Update` | Official | https://store.steampowered.com/news/app/2436940/view/692016318956700220 | 2026-07-31；12-29 News API | `Mid-run save data from the Early Access version cannot be continued in the official version; the run will end and you will return to town.`（1.0.19 → Chapter 6 下）；Multiplayer 节：`Players who have been kicked can no longer rejoin the same game.`；`Clients now leave the lobby as well when the host's game ends.` |
| Steam 公告 — `0.900.6 Beta Update` | Official | https://store.steampowered.com/news/app/2436940/view/498334899948749235 | 2025-10-14；12-29 News API | `Save system logic changed` → `Due to this change, item drop probability bonuses will not be applied when loading mid-run sessions saved in previous versions. Please abandon and restart any mid-run sessions after updating.` |
| Steam 公告 — `0.8.7 Update` / `0.8.9 Update` / `0.7.25 & 26 Update` | Official | 见 sources（News API feed URL） | 2025-08-13 / 2025-09-04 / 2025-04-21；12-29 News API | 0.8.7：`Fixed a bug where items in expanded slots would disappear when loading a mid-save file after visiting an inventory expansion event room.`；0.8.9：`Fixed the issue where items would occasionally not be properly saved during mid-save after visiting subspace shops and other elements.`；0.7.25 & 26：`An error occurred during the process of implementing several test functions for the multiplayer mid-save function, so the code was temporarily removed, rolled back to the previous state, and the 0.7.26 patch was newly distributed.` |
| Steam 公告 — `0.11.0 Update: Chapter 5` / `0.11.3 Update` | Official | https://store.steampowered.com/news/app/2436940/view/532126482488624647 · /528749598024400966 | 2026-03-25 / 2026-03-27；12-29 News API | 0.11.0：0.10.x mid-save 可能加载失败 → `remove the mid-save data from the save files`；`Mid-save file: SlotName+TMP.sav (e.g., SLOT1TMP.sav)`；`remove the SLOT?TMP.sav file while Sephiria is running, then access the corresponding slot`；0.11.3：`Save file location: {My Documents}/Saved Games/Sephiria` |
| 置顶 — `Sephiria Technical Support FAQ`（TEAM HORAY） | Official | https://steamcommunity.com/app/2436940/discussions/0/596284150003074945/ | 置顶 2025-08-25；12-29 抓取 | `When Progress Disappears`：`%USERPROFILE%\Saved Games\Sephiria\`（Windows）/ Finder → `[USERPROFILE]/Saved Games/Sephiria`（Mac），`find the backup_date.sav file corresponding to the save slot you're using (Slot1, Slot2, Slot3)`，`SLOT1backup_20250822_184201.sav` → `Change the file name to SLOT1.sav`；无 mid-run / quit / Forfeit 条目 |

**所选问题**：**「Sephiria 中途存档到底怎么工作——Quit 和 Forfeit 的区别、重新加载回到哪、哪些东西会被存、版本边界、联机里管不管用」**。≥3 条 Steam 讨论/评测（Mid Run Save 帖、bookcase 帖、负评测列表 4 条有效抱怨）+ 11 条官方公告/FAQ（≥3 独立来源）；题目具体；站内 51 篇全站 grep `mid-run save` / `mid run` / `quit vs forfeit` / `Forfeit`：仅 `floor-3-boss-table-trap-guide` 与 `stuck-soft-lock-recovery-guide` 在「卡死恢复」语境里提过一条社区回复（quit ≠ Forfeit），没有任何一页讲「mid-run save 机制本身 / 存档里有什么 / 版本边界 / 1.0 的 EA mid-run save 断裂 / 1.1.5 的加载失败处理」。

**system-inventory-driven（第二条路径，复核）**：官方公告里 mid-save 相关条目 11 条（0.7.24 / 0.7.31 / 0.7.50 / 0.7.25&26 / 0.8.7 / 0.8.9 / 0.900.6 / 0.11.0 / 1.0 / 1.1.1 / 1.1.5）对比站内 51 篇：「mid-run save」grep 仅命中 2 篇的 sources 摘录（patch 1.1.5 公告摘录、1.1.0 公告摘录），正文无覆盖；1.0 的 EA mid-run save 断裂在 `full-release-guide` / `save-file-guide` 中 0 命中（已核）。具备可写素材。

**同轮其它候选的取舍**（未写，留作后续轮）：
- `The Barnacle` crossbow revert 请求（12-15 OP，0 回复）—— 单帖 + 0 回复，且 `patch-1-0-31-build-changes-guide` 已写 1.0.31 的 Barnacle 改动与数值。
- `what build is the best so far?`（11 回复，OP 为 2024-06 的 EA 帖，2026-12 有 6 条新回复）—— 评论自嘲「this was an early access discussion」，且 `builds-guide` / `crossbow-build-guide` 等已覆盖 build 讨论。
- `Give me some of your favorite builds!`（4 回复，11-11）—— 同上，属 build 推荐。
- `Personalizing or increasing potion box drops in multiplayer`（13 回复，11-29）—— 建议帖，与 `potions-consumables-guide` / `coop-guide` 部分重叠。
- `I keep getting "cannot open during combat" when blocking/attacking?`（2 回复，12-25）—— 单帖、2 回复，且是手柄 L3 误触（用户自解），不足以成页。
- `Stuck On the Table after the 3rd boss`（20 回复，10-20）—— 已被 12-26 新页 `floor-3-boss-table-trap-guide` 覆盖。
- `Got stuck in the border of a bookcase ...`（7 回复）—— 与 `stuck-soft-lock-recovery-guide` / `floor-3-boss-table-trap-guide` 同主题；本轮只取其中「quit ≠ Forfeit」一句作为 mid-run save 页的社区证据。
- `Flourish Staff: Solar Blade DPS nearly halves above ~150% attack speed`（11 回复）—— 单武器数值 bug 帖，未展开（本轮未确认可写细节）。
- `Toughness Stat`（4 回复）、`Shooting Star on Pause Menu?`（0 回复）、`I am Sephiroth's Contractor`（0 回复，翻译/趣闻）—— 均为单帖小问题。
- `AI Disclosure`（25 回复，12-18）—— 上一轮（04:00）已作为附节写进 `skip-cutscene-dialogue-guide`；本轮不重复。
- `Controller doesn't work on Mac`（16 回复）—— 已被 12-24 `mac-controller-not-working-guide` 覆盖。

**查重**（站内 51 篇，全站 grep `mid-run save` / `mid run` / `Forfeit` / `quit`）：
- `floor-3-boss-table-trap-guide` 只在「卡在石头桌」修复步骤里引一句社区回复「quit restarts at the start of the floor ... only "Forfeit" that kills the run」；不解释存档机制 / 版本边界 / 联机规则。
- `stuck-soft-lock-recovery-guide` 讲三种卡死（Talk to Rylie / Library bench / 任务未存），含「不要 Forfeit」提示；不讲 mid-run save。
- `coop-freeze-recovery-guide` 讲联机冻结与 host 存档恢复（无 reconnect）；未讲 mid-run save 与联机的关系。
- `save-file-guide` 讲存档位置/备份/恢复/云同步（路径、SLOT/SLOTTMP、1.0.24/1.0.28 修复）；未讲「运行中续玩」。
- **结论：新页 `mid-run-save-guide`，与 `save-file-guide`（磁盘文件）、`stuck-soft-lock-recovery-guide` / `floor-3-boss-table-trap-guide`（卡死恢复）、`coop-freeze-recovery-guide`（联机冻结）、`game-length-guide`（单局长度）分工；正文互链；上轮 (04:00) `skip-cutscene-dialogue-guide` 未改；未改既有页（本轮无 related 回填）。**

## 2. 新页规格

- 文件：`sephiriawiki/content/guides/mid-run-save-guide.md`
- title（60 字符）：`Sephiria Mid-Run Save: Quit vs Forfeit, What Reloads & Co-op`
- description（154 字符）：`How Sephiria's mid-run save works: quitting and reloading returns you to the start of the latest area, Forfeit ends the run, and what the patch notes say.`
- 字数：lint 口径字母词 **1,563**（800–1,600 内，0 length WARN）；首段 **48 词**（40–60）。
- H1：正文 1 个 markdown `#`；线上渲染 H1 = 1；H2 7，无跳级。
- 非文字元素：原创 SVG `public/images/mid-run-save-guide-flow.svg`（900×580，英文，`<title>`/`<desc>`，0 CJK，xmllint OK，6,142 bytes）+ 2 张数据表（「Exit path」表头 1 + 3 数据行；「Version boundaries」表头 1 + 5 数据行；渲染 `<tr>` 合计 10）；无竞品截图、无 AI 假游戏画面。
- related（块状数组，5 个均存在）：`save-file-guide` / `stuck-soft-lock-recovery-guide` / `floor-3-boss-table-trap-guide` / `coop-freeze-recovery-guide` / `game-length-guide`
- 正文站内链接：3 个落点（`save-file-guide`、`coop-freeze-recovery-guide`、`multiplayer-connection-fix-guide`，均存在）
- 未改任何既有页（本轮无 related 回填）

## 3. 来源清单（frontmatter `sources` 15 条 = Official 11 + Community 3 + Editorial 1）

- **Official ×11**：`1.1.5 Update`（2026-12-04）、`1.1.1 Update`（2026-10-30）、`1.1.0 Beta Update`（2026-10-29）、`1.0 Update`（2026-07-31，含 1.0.19 节）、`0.900.6 Beta Update`（2025-10-14）、`0.8.7 Update`（2025-08-13）、`0.8.9 Update`（2025-09-04）、`0.7.25 & 26 Update`（2025-04-21）、`0.11.0 Update: Chapter 5`（2026-03-25）、`0.11.3 Update`（2026-03-27）、置顶 `Sephiria Technical Support FAQ`（2025-08-25 置顶，2026-12-29 访问）。
- **Community ×3**：`Mid Run Save a thing?` 帖（2025-04-04 OP，2026-12-28 回复）、`Got stuck in the border of a bookcase and it ruined my day.` 帖（2026-10-19 OP，2026-10-31 回复）、Steam 负评测列表（English negative-only，11-07 / 11-08 / 10-30，引文合集）。
- **Editorial ×1**：Quit vs Forfeit 决策图 + 「mid-run save 记得住什么」清单 + solo/co-op 规则的编辑综合。
- **URL 说明**：0.8.7 / 0.8.9 / 0.7.25&26 这三条 older gid 在当前 News Hub 的 50 条 events 里没有 `store.steampowered.com/news/app/2436940/view/<id>` 页面（已实测构造的 view id 返回 Hub 首页，非该公告），故 sources 用 ISteamNews `GetNewsForApp` 返回的 feed URL（`steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/<gid>`）；其余 7 条 `store.steampowered.com/news/app/2436940/view/<id>` 均实测 200 且 `<title>` 为对应公告（1.1.5 → `Sephiria - 1.1.5 Update - Steam News` 等）。
- **引文核对**：正文 31 段引号片段中 26 段为来源原文逐字命中（对 12-29 抓取原件：News API JSON 去 BBCode / 讨论 HTML 渲染文本 / 负评测 HTML / FAQ HTML 归一化后比对），另 5 段为概念性引号（见 QA 报告「引文逐字核对」）；0.11.0 的 `SLOT?TMP.sav` 与 `SlotName+TMP.sav` 按原帖 BBCode 去掉 `[u]` 标签后核对（原帖为 `SlotName[u]TMP[/u].sav`）；`0.900.6` 的 `Due to this change, ...` 原文含 `Due to this change, ` 前缀，正文引用从 `item drop probability bonuses` 起（不含前缀）；FAQ 的 `SLOT1backup_20250822_184201.sav` 原文为 `(Example: SLOT1backup_20250822_184201.sav)`（不是 `e.g.`），正文未照抄 `e.g.` 形式。不点名玩家 ID（评测/讨论只给 URL），未编造开发者回复；「quit 回到楼层起点」明确标为 player-reported 非官方 binding；「联机 mid-run save」明确标「无确认 / community-reported」。

## 4. 验证结果

| 项 | 命令 | 结果 |
|----|------|------|
| lint（改动页） | `node scripts/lint-guides.mjs sephiriawiki --changed` | ✅ exit 0，2 篇（新页 + 上轮 `skip-cutscene-dialogue-guide`）全部通过，0 ERROR / 0 WARN |
| 模板残留 | `node scripts/check-site-residue.mjs sephiriawiki` | ✅ `✓ sephiriawiki 无模板残留`，exit 0 |
| seo-check（本地） | `node scripts/seo-check.mjs --site sephiriawiki`（部署脚本 0d 步） | ✅ ERROR 0 / WARN 92（均存量） |
| 构建 | `cd sephiriawiki && pnpm build` | ✅ exit 0（65/65 static pages，`/guides/mid-run-save-guide` 已生成；产物 H1=1、H2=8、tables=2、tr=10、SVG 引用 2、可见广告容器 1） |
| 部署（第 1 次） | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh deploy-wiki-site.sh sephiriawiki` | ✅ exit 0；新部署 `https://sephiriawiki-nix7wieh7-zhaoq0103s-projects.vercel.app`；21:14:25 写入 `logs/deploy-log.jsonl`（`status:"ok"`） |
| 部署（第 2 次，改 sources 措辞后） | 同上 | ✅ exit 0；新部署 `https://sephiriawiki-b4bnp9iul-zhaoq0103s-projects.vercel.app`；21:16:19 写入 deploy-log |
| 部署（第 3 次，去掉表格里非逐字转述引号后） | 同上 | ✅ exit 0；新部署 `https://sephiriawiki-jms0b60tp-zhaoq0103s-projects.vercel.app`；`vercel inspect sephiriawiki.vercel.app` → status Ready、url = 该部署（alias 已指向）；21:18:44 写入 deploy-log |
| seo-check（线上） | `node scripts/seo-check.mjs --site sephiriawiki --live --report logs/seo-fix-sephiriawiki.md` | ✅ exit 0，ERROR 0 / WARN 103（均存量；报告中 `mid-run-save` 0 条）；无结构层 ERROR |
| 广告位（本地） | `node scripts/check-ad-slots.mjs sephiriawiki` | ✅ exit 0，`共 1 站，通过 1，失败 0` |
| 广告位（线上） | `node scripts/check-ad-slots.mjs sephiriawiki --live` | ✅ exit 0，`共 1 站，通过 1，失败 0` |
| 线上验证（新页） | `dig +short @1.1.1.1 sephiriawiki.vercel.app`（64.29.17.67，最新部署 `sephiriawiki-jms0b60tp`）+ `curl --resolve ... /guides/mid-run-save-guide` | ✅ HTTP 200（78,501 bytes）；`<title>` = `Sephiria Mid-Run Save: Quit vs Forfeit, What Reloads & Co-op · Sephiria Wiki`；H1=1；H2=8；tables=2；`<tr>`=10；SVG 引用 2；可见广告容器 1；canonical 指向自身；`Quit or Forfeit` / `it's only Forfeit that kills the run` / `Quit vs Forfeit` 命中 |
| 线上验证（SVG） | `curl --resolve ... /images/mid-run-save-guide-flow.svg` | ✅ HTTP 200，`image/svg+xml`，6,142 bytes（与本地 `cmp` 一致） |
| sitemap | 生产域 `/sitemap.xml` | ✅ HTTP 200，60 条 `<loc>`（= 52 篇 + 静态页），含 `/guides/mid-run-save-guide` 1 次 |
| `/guides` 列表 | 生产域 `/guides` | ✅ HTTP 200，含 `mid-run-save-guide`；`/` → HTTP 200 |
| JSON-LD | 线上 HTML | ✅ `Article` 块 headline = 新 title，description 一致 |

## 5. 备注 / 需主 Agent 或人工处理

- **本轮已 commit**：`sephiriawiki/content/guides/mid-run-save-guide.md`、`sephiriawiki/public/images/mid-run-save-guide-flow.svg`（`git add -f`，public/ 规则）、`logs/expand-sephiriawiki-2026-12-29-2100.md`、`logs/qa-report-sephiriawiki-2100.md`、`logs/seo-fix-sephiriawiki.md`（`--live --report` 覆盖生成，头部日期为脚本输出 2026-12-29）。未 commit `logs/deploy-log.jsonl`（含其他站并行写入的行，未 `git add`）；未 `git add` 其他站 / daily-scan / ledger-sync-log。
- **未发现结构层 ERROR**；`logs/seo-fix-sephiriawiki.md` ERROR 0 / WARN 103，`mid-run-save` 0 条。
- **网络限制**：Reddit `r/Sephiria` → 403 不可达，无 Reddit 来源；`store.steampowered.com` 仅 `104.83.197.9` 可连（`104.83.198.104` 超时），新闻公告页需 `--resolve store.steampowered.com:443:104.83.197.9`；`steamcommunity.com` 讨论/评测/FAQ 直连 200；News Hub 异步加载只给最新 50 条 events，older 公告 view URL 无法从 hub 取得（已用 feed URL 兜底并在 sources 注明）。
- **数据口径提示**：官方对「quit 回到区域起点」没有公告原文，正文与 sources 均标为 Community（Steam 标记的解答回复 + 2026-10-23 回复）；「联机 mid-run save」只说 0.7.25&26 的 rollback 这一条官方提及，未写成「联机没有 mid-run save」的绝对结论；1.0 的 EA mid-run save 断裂只写到「Early Access → official version」这句原文；1.1.5 的「notice + 回到村庄」按原文写，未扩写为「run 丢失」的官方定义（正文措辞为 "the run you were in is gone" 属推断，sources 未声称官方这样说 —— 正文已写明 "If the game drops you back to the village with a notice, the run you were in is gone"）。
- **未触碰**：其他站点、`lib/`、广告组件、`keyword-results/*`、`CANDIDATE-POOL.md`、`logs/expand-daily.json`、`STATS-游戏站点统计.md`、`build-history.json`、`logs/qa-report.md`、`logs/pending-deploys.md`；未改任何既有攻略页；未 push。
