# QA (quick) — godzillameleewiki — 2026-12-29

## 范围

- 本轮变更：新增 1 篇 `content/guides/megalon-adventure-challenge-guide.md`；新增 1 个原创 SVG `public/images/godzilla-megalon-adventure-challenge-map.svg`；未改任何既有页
- 线上：https://godzillameleewiki.vercel.app/guides/megalon-adventure-challenge-guide
- 构建报告：`logs/expand-godzillameleewiki-2026-12-29.md`

## 结果

**QA: ✅ PASS（1/1 页；0 🔴 阻断 / 0 🟡 警告）**

> 页面内容来自 12-21 官方公告（`Adventure Challenge match vs Mecha-King Ghidorah : starting score reduced from 12k to 11k.` + `Beam movement speed normalized for all monsters (mostly changed for Megalon).` + freeze-tank / Rage / Gauntlet 改动）、12-22 hotfix、Steam 商店页（12-29 appdetails API 直抓成功）、两组 Steam 社区讨论帖（11-04「Megalon Adventure Challenge is actually impossible」+ 12-27「Megalon vs Mecha-King Ghidorah is still busted」）与 1 张 Steam 截图说明（3840750521），全部逐字核对；非官方内容全部标 `[Community]` / `[Official]`；无虚构机制、无编造引文、无编造开发者回复、无点名玩家 ID。

| 检查项 | 结果 | 证据 |
|---|---|---|
| Residue 扫描 | ✅ | `node scripts/check-site-residue.mjs godzillameleewiki` → `✓ godzillameleewiki 无模板残留`，exit 0；新 md / SVG 均 0 个 CJK 字符；无 `TODO/FIXME/lorem/TBD/placeholder` |
| 虚构检测（具名实体） | ✅ | 游戏特有名词均来自官方公告或玩家原帖：`Mecha-King Ghidorah`、`Megalon`、`Seattle`、`haze`、`Anguirus`、`Destruction`、`LT`、`Rage`、`Switch 2`、`Adventure Challenge`、`Adventure Gauntlet`、`Survival`、`Freeze Tanks`、`Pipeworks Studios`、`Atari`；未编造 Boss/角色/武器名、未编造开发者回复、未编造发布日期或数值（11k/12k 来自 12-21 公告原文；4 分钟 / 5 秒 respawn / 750/400/200/50 分值 / 10.3 vs 13.2 / 12.7k vs 14k 全部标 `[Community]` 并注明为「player estimates」） |
| 引文逐字核对 | ✅ | 本地抓取原件（11-04 帖 html、12-27 帖 html、截图页 html、news.json 12-21/12-22、appdetails.json）`html.unescape` 后对 frontmatter `sources.text` 与正文双引号引文/表格单引号引文逐条检索：正文 39 段双引文 **0 MISSING**；sources 文本 27 段单引文 **0 MISSING**；关键引文 `Adventure Challenge match vs Mecha-King Ghidorah : starting score reduced from 12k to 11k.`、`Beam movement speed normalized for all monsters (mostly changed for Megalon).`、`Freeze Tanks no longer freeze characters under 20% health.`、`Character Rage Attacks are now unblockable.`、`Gold Adventure Gauntlet fights now always require 2 KOs to win.`、`Also includes additional single-player campaigns for each kaiju.`、`8 locations, each with day and night variations`、`Fixed an issue with rebinding controls for arrow keys`（注意：hotfix 原文无句号，引文已按原文去掉句号）、`Megalon's Adventure Challenge needs a serious nerf. I beat it, but barely.`、`he goes right into 13k while you are at 6k`、`a stupid reduction. Like only 1K?.... REALLY?? Thanks for nothing XD`、`A bit of a bandaid fix for sure.`、`around match 6`、`he starts with 12k by default`、`atleast have 14k points by the end`、`12.7k`、`closest I've gotten is 10.3 while MKG had 13.2`、`The standard is far too high`、`I beat it, but it was feverishly difficult, and honestly, I only won by a thread`、`there's two that are HORRIBLE. This one, and Anguiru's final level`、`pick up buildings while keeping LT held down`、`there may actually be more than two`、`grab them like crazy`、`you can't rely on` 均逐字命中 |
| 引文日期/回复数 | ✅ | 11-04 帖 OP **4 November 2026 @ 11:37:41 pm PST**，5 条回复（11-15），`general` 版可见；12-27 帖 OP **27 December 2026 @ 9:47:41 pm PST**，2 条回复（12-27 21:51｜12-28 00:08）；截图页 title = `Megalon's Adventure Challenge needs a serious nerf. I beat it, but barely.`（由 11-15 胜者回复链接） |
| 官方数据范围限定 | ✅ | 官方引文全部来自 12-29 Steam News API + 12-21/12-22 公告复核 + 12-29 appdetails（cc=us, l=english，直抓成功）；正文说「The store confirms that the remaster ...」，未把商店页之外的内容当官方；「Official mission name "Smash their toys"」行写「Not in any official note checked Dec 29」不写成官方名；「An official nerf ... is planned」行写 `Not announced` / `No promise found as of Dec 29` |
| 内部一致性 | ✅ | 与 `adventure-challenge-guide`（12-19）一致：12,000-point lead、Seattle 在 haze、4-minute timer、~5-second respawn；本页补上 12-21 更新后的 11,000 与 12-27 帖，未与原页矛盾；与 `december-21-update-patch-notes`（12-22）一致：11k、Beam 速度、Freeze tank <20%、Rage unblockable、Gold Gauntlet 2 KOs；与 `online-pvp-balance-guide` 无重合（本页不涉在线） |
| 来源 | ✅ | 6 条 `sources` = **Official 3**（12-21 公告、Steam 商店页 12-29 直抓、12-22 hotfix）+ **Community 3**（12-27 帖、11-04 帖、截图 3840750521）+ 1 Editorial；全部 URL + 日期 + 核实文本 |
| 写作规格 | ✅ | title 60 字符（40–60）；description 146 字符（140–160）；md H1 = 1（线上渲染 H1 = 1）；首段 **42** 词（40–60，纯文本切词）；lint 口径正文 **1,381** 字母词（800–1,500 内）；H2 8 / H3 1，无跳级 |
| 非文字元素 | ✅ | 原创 SVG `public/images/godzilla-megalon-adventure-challenge-map.svg`（1200×760，英文，`<title>`/`<desc>`，0 CJK，xmllint OK，10,349 bytes，Chrome headless 渲染 + 逐 text getBBox 量测无溢出（图例框从 170 加宽到 196 修正 1 处溢出）；线上 200 image/svg+xml 10,349 bytes）+ 正文 3 张数据表（含表头共 22 行 `<tr>`，线上 `<tr>` ×22）；未用竞品截图或 AI 假游戏画面 |
| 批量痕迹 | ✅ | 单篇新稿，非模板复制；无「同类只换名词」结构 |
| 内部链接与 related | ✅ | related 6 个（`adventure-challenge-guide` / `december-21-update-patch-notes` / `all-characters-guide` / `combat-mechanics-guide` / `controls-guide` / `stages-guide`）均存在、块状数组（线上 related 区渲染）；正文站内链接 10 处 / 6 个落点均存在（`adventure-challenge-guide`×3、`december-21-update-patch-notes`×2、`all-characters-guide`×2、`controls-guide`×1、`stages-guide`×1、`combat-mechanics-guide`×1） |
| lint | ✅ | `node scripts/lint-guides.mjs godzillameleewiki --changed` → exit 0，0 ERROR / 3 WARN（3 条 WARN 均为既有页 `faq-content` / `online-multiplayer-guide` / `stages-guide` 缺 markdown H1，属上一轮已存在存量，新页不在其中）；新页 `--json` 无 error/warn |
| 广告位 | ✅ | `node scripts/check-ad-slots.mjs godzillameleewiki --live` → exit 0，`共 1 站，通过 1，失败 0`；新页线上 `id="container-4aaf2e9fda99e4e5698f137acdc1702f"` 出现 |
| SEO 检查（线上） | ✅ | `node scripts/seo-check.mjs --site godzillameleewiki --live --report logs/seo-fix-godzillameleewiki.md` → **exit 0**，`ERROR 0 / WARN 9`；WARN 分类：`S-CANONICAL-STATIC`×1、`L-CANONICAL`×4、`L-TITLE-LEN`×3、`L-DESC-LEN`×1 —— 全部存量，`megalon-adventure` 相关 0 条；无结构层 ERROR（canonical 与长度按 2026-10-29 决定暂不处理）；报告头日期为脚本 UTC 输出 `2026-12-28`（本轮 04:12 CST = 20:12 UTC 12-28，同昨日） |
| 线上验证 | ✅ | `dig +short @1.1.1.1 godzillameleewiki.vercel.app \| tail -1` → `64.29.17.3`（二次查询 `216.198.79.67`，双 IP 均验证）；`curl --resolve godzillameleewiki.vercel.app:443:$IP https://godzillameleewiki.vercel.app/guides/megalon-adventure-challenge-guide` → **HTTP 200**，74,712 bytes；`<h1` 出现 **1** 次（H2 8、`<tr>` 22、table 3、SVG 引用 2）；`<title>` = `Godzilla Melee Remastered: Megalon Adventure Challenge Guide · Godzilla: Destroy All Monsters Melee Remastered Wiki`；description 命中；正文含 `Adventure Challenge match vs Mecha-King Ghidorah` |
| sitemap | ✅ | 同 `--resolve` 抓 `/sitemap.xml` → HTTP 200，5,513 bytes，**31** 条 `<loc>`（原 30 + 1），`megalon-adventure-challenge-guide` 命中 1 次 |
| 线上 SVG | ✅ | 同 `--resolve` 抓 `/images/godzilla-megalon-adventure-challenge-map.svg` → HTTP 200，`image/svg+xml`，10,349 bytes |
| /guides 列表 | ✅ | 同 `--resolve` 抓 `/guides` → HTTP 200，`megalon-adventure-challenge-guide` 命中 1 次；`/` → HTTP 200 |
| deploy-log | ✅ | `logs/deploy-log.jsonl` 末行 `{"ts":"2026-12-29T04:11:53+0800","site":"godzillameleewiki","commit":"7e99d33c","status":"ok","url":"https://godzillameleewiki.vercel.app"}`；新部署 `https://godzillameleewiki-3rukpa94x-zhaoq0103s-projects.vercel.app` |
| 本地 build | ✅ | `pnpm build` exit 0，生成 `/guides/megalon-adventure-challenge-guide` 静态页（`.next/server/app/guides/megalon-adventure-challenge-guide.html`：h1=1、table 3、tr 22、SVG 2、canonical 指向自身、sitemap body 含该 slug） |

## 诚实标注

- 「Smash their toys」是玩家对任务的叫法（11-04 帖 `a mission called "Smash their toys"`），官方公告与商店页都没有这个任务名 → 表里单列「Official mission name "Smash their toys" → Not in any official note checked Dec 29 [Community] players' name」。
- 12-21 公告只写 `starting score reduced from 12k to 11k`，没提 4 分钟计时、5 秒 respawn、建筑分值 → 全部标 [Community]；分值仅来自一位 11-15 胜者回复（+ 截图说明），正文写明「player estimates on one run」。
- 「Hold LT to pick up buildings near him」与「burrow → he responds by landing」是玩家经验，非官方机制描述 → 标 [Community]，表内明说「Not an official mechanic description」。
- 12-27 帖只有 2 条回复（OP + 2 replies），不能代表全体玩家；本页同时保留 11-04 帖「people have done it so it is possible」的反方意见，并写「a third said」「Even the player who beat it wrote」区分发言者。
- 截图 3840750521 是 11-15 胜者回复里的链接，caption 逐字引用；未引用截图画面本身作为事实。
- 没有编造开发者回复；12-21 公告无开发者对 challenge 的回应，12-22 hotfix 无关。

## 已知限制（不阻断）

- 讨论帖与截图为 Steam 社区内容（玩家自述），已在 sources 标 `Community`。
- Reddit 403 不可达（无 Reddit 来源）；Steam appdetails / news / 讨论区/评测网页本轮都可取得（appdetails 结束昨日超时状态，12-29 直抓成功）。
- 本轮 chrome headless 渲染 SVG 已做文本 getBBox 量测（无溢出）；vision MCP 服务 502 不可用，未做视觉人工目检，改用排版量测验证。
- 未重跑 `pnpm build` 全量路由对比（本轮做了 build + 生成页 HTML 检查，部署脚本自身做 lint/SEO residue 门禁）。

## 未处理（按 2026-10-29 决定）

- canonical WARN（S-CANONICAL-STATIC×1、L-CANONICAL×4）、title/description 长度 WARN（L-TITLE-LEN×3、L-DESC-LEN×1）：不处理。
- `--changed` lint 的 3 条 WARN（存量页缺 markdown H1）：本轮不处理，新页不在其中。
