# QA (quick) — godzillameleewiki — 2026-12-26

## 范围

- 本轮变更：新增 1 篇 `content/guides/skip-monster-intro-guide.md`；新增 1 个原创 SVG `public/images/godzilla-skip-intro-enter-flow.svg`；未改任何既有页
- 线上：https://godzillameleewiki.vercel.app/guides/skip-monster-intro-guide
- 构建报告：`logs/expand-godzillameleewiki-2026-12-26.md`

## 结果

**QA: ✅ PASS（1/1 页；0 🔴 阻断 / 0 🟡 警告）**

> 页面内容来自 Steam 讨论帖 1 条线索（1 OP + 3 回复），全部逐字核对；非官方内容全部标 `[Community]` / `[Unconfirmed]`；无虚构机制、无编造引文、无编造开发者回复。

| 检查项 | 结果 | 证据 |
|---|---|---|
| Residue 扫描 | ✅ | `node scripts/check-site-residue.mjs godzillameleewiki` → `✓ godzillameleewiki 无模板残留`，exit 0；按 skill 2.2 的手写 grep（SpiritVale / Witchspire / The Mound / Sephiria / DinoBlade / Tears of Metal 等他站游戏名）→ 0 命中；新 md / SVG 均 0 个 CJK 字符；无 `TODO/FIXME/lorem/TBD/placeholder` |
| 虚构检测（具名实体） | ✅ | 游戏特有名词：**Enter**（仅玩家 OP 回复给出）、**A**（Xbox 手柄回复）、`King Ghidorah! VS! Rodan!`（OP 原文）、`Monster A! VS! Monster B!` 为正文对 OP 引文的改写概括（非引文，书写为不带引号的说明句——见下方「诚实标注」）、`Godzilla: Save The Earth`（OP 原文提及的前作）；未编造 Boss/角色/武器名、未编造开发者回复或发布日期 |
| 引文逐字核对 | ✅ | 对本地抓取的 `https://steamcommunity.com/app/4251460/discussions/0/415058161127796703/`（HTTP 200）`html.unescape` 后逐条 FOUND（9/9）：OP `I would love to skip the monster intros to fights. It was added in Godzilla: Save The Earth I think.`、`is in a pretty good state solo play wise without it`、`King Ghidorah! VS! Rodan!`、`I hit any button on mouse and keyboard and cannot skip the intros. From Punch, Rage, Taunt, Grab, Jump, Sprint, up, down, left, right, menu. Nothing.`、`on my Xbox controller I can skip the intros for the fights with A`、`Okay, so I found it's ENTER on keyboard. For whatever reason.`、`You can skip the intros, unless I'm entirely misunderstanding what your talking about?`、`I dunno what the button is on MK&B`、`Might be a keybind issue, those are skippable with a controller` |
| 引文日期/回复数 | ✅ | 原帖 `Date Posted`/评论时间戳：OP **24 Dec @ 1:35am PST**（data-timestamp 1798104907 = 2026-12-24 09:35 UTC）；4 条回复 **24 Dec @ 4:30pm / 4:59pm / 5:25pm / 5:35pm PST**；`Showing 1 - 4 of 4 comments`、`total_count: 4`。正文写「posted December 24, 2026」「4 replies」「reaches that answer in four posts」「The next reply…; the OP then posts the fix」→ 与原帖一致；页面写「Dec 24」×5（正文 2 + 表格 3）→ 一致 |
| 官方数据范围限定 | ✅ | Steam News API（`ISteamNews/GetNewsForApp/v2?appid=4251460&feeds=steam_community_announcements`，12-26 复核，5 条）原文：`skip` / `intro` / `cutscene` 各 **0 次**（12-21 公告 7,483 字符、12-22 hotfix 53 字符、11-4 hotfix 182、11-3 hotfix 36、demo 公告 647 全查）；12-21 公告 Input System Changes 逐条命中：`Allow input remapping on PC keyboards.`、`Keyboard and mouse bindings customizable on PC.`、`Can be changed in settings or via the pause menu`；store appdetails（12-26，cc=us）：categories 含 `Full controller support` / `Gamepad Recommended`，detailed_description + short_description 中 `skip`/`intro`/`cutscene` 0 次 ✅ |
| 官方「未提」的限定 | ✅ | 正文/表格只说「December 21 notes / December 22 hotfix / store page checked December 26, 2026 未提 intro-skip key / versus screen / cutscene toggle」= 对这几份源的否定性事实，未扩大到「官方永远没有」；「有没有开关」「其它手柄」「联机是否也播 intro」「重映射后 Enter 是否有效」写 `not confirmed as of 2026-12-26` 并标 `[Unconfirmed]` |
| 内部一致性 | ✅ | 与既有 `controller-rebinding-guide`（12-23）一致：同样写「December 21 更新加 PC 键盘重映射，设置或暂停菜单可改」「controller schemes 可在设置或暂停菜单改」；与 `custom-battle-settings-guide`（12-25）一致：1v1 固定 best of 3、campaign 单回合；与 `gigan-megalon-1v1-rumor-guide`（12-24）一致：offline / Custom 1v1 计入 Rumor；未与 `stages-guide`、`unlock-all-monsters-guide` 冲突 |
| 来源 | ✅ | 5 条 `sources` = Official 3（12-21 公告、12-22 hotfix、Steam 商店页）+ Community 1（'Feature request, Skippable Monster Intros' 讨论帖 0/415058161127796703）+ Editorial 1；全部 URL + 日期 + 核实文本 |
| 写作规格 | ✅ | title 53 字符（40–60）；description 156 字符（140–160）；md H1 = 1（线上渲染 H1 = 1）；首段 50 词（40–60）；lint 口径 1 篇改动 0 ERROR / 0 WARN；正文 lint 词 1,215（800–1,500 内）；H2 8 / H3 0，无跳级 |
| 非文字元素 | ✅ | 原创 SVG `public/images/godzilla-skip-intro-enter-flow.svg`（1200×640，英文，`<title>`/`<desc>`，0 CJK，xmllint 通过，7,395 bytes，线上 200 `image/svg+xml` 7,395 bytes）；正文 2 张数据表（7 行含表头 = 6 数据行 / 5 行含表头 = 4 数据行，合计 12 个 `<tr>`）；未用竞品截图或 AI 假游戏画面 |
| 批量痕迹 | ✅ | 单篇新稿，非模板复制；无「同类只换名词」结构 |
| 内部链接与 related | ✅ | related 6 个（`controller-rebinding-guide` / `controls-guide` / `beginner-guide` / `custom-battle-settings-guide` / `faq-content` / `december-21-update-patch-notes`）均存在、块状数组；正文站内链接 7 处 / 7 个落点均存在（`gigan-megalon-1v1-rumor-guide`、`custom-battle-settings-guide`、`controller-rebinding-guide`、`controls-guide`、`beginner-guide`、`december-21-update-patch-notes`、`faq-content`） |
| lint | ✅ | `node scripts/lint-guides.mjs godzillameleewiki --changed` → exit 0，`全部通过 ✅`（1 篇 = 新页）；`--json` → `{"files":1,"errors":[],"warns":[]}`；全站 `node scripts/lint-guides.mjs godzillameleewiki` → exit 0，0 ERROR / 15 WARN（15 条均为存量页缺 markdown H1，新页不在其中） |
| 广告位 | ✅ | `node scripts/check-ad-slots.mjs godzillameleewiki --live` → exit 0，`共 1 站，通过 1，失败 0`；新页线上 `id="container-..."` ×1 |
| SEO 检查（线上） | ✅ | `node scripts/seo-check.mjs --site godzillameleewiki --live --report logs/seo-fix-godzillameleewiki.md` → **exit 0**，`summary: {"errors":0,"warns":9}`；WARN 分类：`S-CANONICAL-STATIC`×1、`L-CANONICAL`×4、`L-TITLE-LEN`×3、`L-DESC-LEN`×1 —— 全部存量，findings 中 `skip` 相关 0 条；无结构层 ERROR（canonical 与长度按 2026-10-29 决定暂不处理） |
| 线上验证 | ✅ | `dig +short @1.1.1.1 godzillameleewiki.vercel.app \| tail -1` → `216.198.79.195`；`curl --resolve godzillameleewiki.vercel.app:443:216.198.79.195 https://godzillameleewiki.vercel.app/guides/skip-monster-intro-guide` → **HTTP 200**，65,210 bytes；`<h1` 出现 **1** 次（H2 8、`<tr>` 12、tables 2、SVG 引用 2）；`<title>` = `Godzilla Melee Remastered: How to Skip Monster Intros · Godzilla: Destroy All Monsters Melee Remastered Wiki` |
| sitemap | ✅ | 同 `--resolve` 抓 `/sitemap.xml` → HTTP 200，5,116 bytes，**29** 条 `<loc>`，`skip-monster-intro-guide` 命中 1 次 |
| 线上 SVG | ✅ | 同 `--resolve` 抓 `/images/godzilla-skip-intro-enter-flow.svg` → HTTP 200，`image/svg+xml`，7,395 bytes |
| /guides 列表 | ✅ | 同 `--resolve` 抓 `/guides` → HTTP 200，`skip-monster-intro-guide` 命中 1 次；`/` → HTTP 200 |
| deploy-log | ✅ | `logs/deploy-log.jsonl` 末行 `{"ts":"2026-12-26T21:08:58+0800","site":"godzillameleewiki","commit":"030bf045","status":"ok","url":"https://godzillameleewiki.vercel.app"}`；新部署 `https://godzillameleewiki-8nby5hsu0-zhaoq0103s-projects.vercel.app` |

## 诚实标注

- intro 跳过键（PC Enter / Xbox A）来自 Steam 讨论帖（1 OP + 3 回复），官方 12-21 公告、12-22 hotfix 与商店页原文均未提名 → 正文/表格全部标 `[Community]`。
- 「有没有关闭 intro 的设置」「PS/Switch 手柄按什么」「联机/本地多人是否也播 intro」「重绑定后 Enter 是否仍有效」官方与帖子均无说法 → 标 `[Unconfirmed]`，并写 `not confirmed as of 2026-12-26`。
- 正文 `Monster A! VS! Monster B!` 是步骤列表里对 OP 原文 `King Ghidorah! VS! Rodan!` 的泛指改写，未加引号、未标为引文 —— 属非引文概括，可接受。
- 「按住 Enter 不会变成战斗输入」草稿中曾写、已删除（无来源）。
- 未引用任何玩家 ID 以外的个人信息。

## 已知限制（不阻断）

- 讨论帖为 Steam 社区内容（玩家自述），已在 sources 标 `Community`。
- Reddit 403 不可达；Steam 评测 API 返回 302/首页 HTML（未取到评测摘要），本轮未引评测数据。
- 未重跑 `pnpm build`（本轮 quick 模式按派单做 infra 复检：lint / seo-check --live / ad-slots --live / 线上 200 / sitemap / SVG）。

## 未处理（按 2026-10-29 决定）

- canonical WARN（S-CANONICAL-STATIC×1、L-CANONICAL×4）、title/description 长度 WARN（L-TITLE-LEN×3、L-DESC-LEN×1）：不处理。
- 全站 lint 的 15 条存量 WARN（存量页缺 markdown H1）：本轮不处理，新页不在其中。
