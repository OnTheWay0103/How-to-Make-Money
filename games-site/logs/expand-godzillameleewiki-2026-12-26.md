# 扩充记录 — godzillameleewiki（2026-12-26）

> 任务编号：EXPAND-2026-12-26-godzillameleewiki（21:00 round）
> 站点：`godzillameleewiki`（Godzilla: Destroy All Monsters Melee Remastered，怪兽格斗；host: godzillameleewiki.vercel.app，Steam appid 4251460）
> 结果：built（新增 1 页）

## 1. 选题依据（complaint-driven，先跑）

2026-12-26 抓取 Steam 讨论区 General 第 1 页（15 帖，帖子列表显示 276 个活跃主题）、Bug Reporting 第 1–3 页（45 帖）、26 条帖子正文与回复（General 14 + Bug 12）、Steam 官方源（News API 全部 5 条 + 商店页 appdetails）与 Steam 社区指南索引（9 条）；Reddit 403 不可达，无 Reddit 来源。

| 面 | 层级 | URL | 抓取日期 | 关键内容 |
|---|---|---|---|---|
| Steam 讨论 — 「Feature request, Skippable Monster Intros」（General，4 回复） | Community | https://steamcommunity.com/app/4251460/discussions/0/415058161127796703/ | 12-24 发帖（1:35am PST）；回复 12-24 16:30 / 16:59 / 17:25 / 17:35 PST；12-26 抓取 | OP：`I would love to skip the monster intros to fights. It was added in Godzilla: Save The Earth I think.`；`the game is in a pretty good state solo play wise without it`；回复：`on my Xbox controller I can skip the intros for the fights with A`；OP：`I'm talking about "King Ghidorah! VS! Rodan!" I hit any button on mouse and keyboard and cannot skip the intros. From Punch, Rage, Taunt, Grab, Jump, Sprint, up, down, left, right, menu. Nothing.`；回复：`Might be a keybind issue, those are skippable with a controller`；OP：`Okay, so I found it's ENTER on keyboard. For whatever reason.`；无开发者回复 |
| Steam 公告 — 「First Major Update - Patch Notes for December 21, 2026」 | Official | https://steamcommunity.com/games/4251460/announcements/detail/435323919973484259 | 12-21 发布；12-26 经 News API 复核 | 全文 `skip`/`intro`/`cutscene` 各 0 次；Input System Changes 只提 jump/diagonal/tap-hold/control schemes/鼠标暂停菜单/PC 键盘重映射，`Allow input remapping on PC keyboards.`；未提 intro 跳过键、versus 屏或 intro 设置 |
| Steam 公告 — 「Hotfix - December 22, 2026」 | Official | https://steamcommunity.com/games/4251460/announcements/detail/1852363463753368 | 12-22 发布；12-26 经 News API 复核 | 仅 `Fixed an issue with rebinding controls for arrow keys`，未提 intro / skip |
| Steam 商店页 appdetails | Official | https://store.steampowered.com/app/4251460/ | 12-26 访问（`appdetails?appids=4251460&l=english&cc=us`） | 描述与特性里 `skip`/`intro`/`cutscene` 均 0 次；分类含 `Full controller support` / `Gamepad Recommended`；无 intro 开关 |
| Steam 讨论区 General 第 1 页（15 帖） | Community | https://steamcommunity.com/app/4251460/discussions/0/ | 12-25 23:52 PST 有新帖、25 日多帖有新回复；12-26 抓取 | 12-25 新帖 `This Game Needs MAC compatibility!`（0 回复）；热帖：`Why nerf Destroyah and Mecha king-Ghidorah?`（7）、`The Game Preview....Amazing`（21）、`Skippable Monster Intros`（4）、`What do you guys think of the new balancing update?`（9）、`Keyboard Controls`（4，末帖 12-24）、`holy crap this game dropped like a fly....`（14）、`Stage Cheese`（3，昨日已写） |
| Steam 讨论区 Bug Reporting（第 1–3 页，46 帖） | Community | https://steamcommunity.com/app/4251460/discussions/1/ | 12-26 抓取 | 已抓正文的 12 条：`Teleporting below the map?`、`Vehicles and buildings on the Vortaak Mothership`、`Can´t block`、`Adventure Completion Crash`、`buggy movement when teleporting as gigan...`、`Unable to use energy/beam attacks in multiplayer if connection is poor`、`Weird input issues?`、`King Ghidorah's Gravity Beams & Storm Gusts Not Showing`、`Orga's sound effects are too loud...`、`having problems with online`、`Monster Island volcano lava doesn't hurt NPC's, just the player`、`game keeps crashing...switch tabs` |
| Steam 社区指南索引（9 条） | Community | https://steamcommunity.com/app/4251460/guides/ | 12-26 抓取 | 9 条指南（成就、画廊、研究点等）**全部未提** intro 跳过 / versus 屏 / Enter 键 |

**所选问题**：**「Godzilla Melee Remastered 的赛前怪兽开场（"King Ghidorah! VS! Rodan!"）怎么跳过、PC 键盘按什么、手柄按什么、有没有关掉 intro 的设置」** —— 12-24 发帖、同日收帖（末答 12-24 17:35 PST = 12-25 09:35 CST），12-26 讨论列表第 4 帖（4 回复）；官方 12-21 大更新和 12-22 hotfix 全文未提 intro/skip/cutscene；站内 20 篇无专页。

**同轮其它候选的取舍**（均未写，留作后续轮）：
- `Keyboard Controls`（4 回复，末帖 12-24）—— 已被 `controller-rebinding-guide` 覆盖（12-23 更新，引用同一帖的开发者回复）。
- `Round Settings`（0 回复）—— 已被 `custom-battle-settings-guide` 引用并作答（12-25 更新）。
- `Why nerf Destroyah and Mecha king-Ghidorah?`（7 回复）、`What do you guys think of the new balancing update?`（9）—— 属平衡讨论，偏评论，无独立稳定搜索意图。
- `Win 1 v 1 matches with Gigan`（7）—— 已被 `gigan-megalon-1v1-rumor-guide`（12-24）覆盖。
- `holy crap this game dropped like a fly....`（14）—— 已被 `online-multiplayer-guide` 引用（在线人口段）。
- `Magnetic vortex not working in Survival`（0 回复）—— 单源单帖、0 回复，证据不足。
- `Can't block`（bug，6 回复）、`Adventure Completion Crash`（4）、Gigan teleport bug（9）—— 开发者在帖内回复 `The issue has been resolved in our latest patch`；且站点已有 `adventure-challenge-guide` / `achievements-guide` 等相邻页，新开专页收益低。

**查重**（站内 20 篇，全站 grep `skip` / `intro` / `cutscene` / `versus screen` / `ENTER`）：
- `audio-sound-fix-guide`（12-21）只提「游戏 intro 有声、主菜单无声」的音频问题，与跳过无交集。
- `online-multiplayer-guide`（12-16）只提「加载画面会先显示城市再进 intro cutscene」的网络症状，与跳过无交集。
- `controller-rebinding-guide`（12-23）讲 PC 键盘/鼠标重映射与手柄方案，未提 intro 跳过键、Enter、versus 屏。
- `controls-guide`（11-11）/ `beginner-guide`（12-19）有完整输入表与战斗结构，无任何 `intro`/`skip`/`Enter` 字样。
- 全站 grep `ENTER` / `Enter on keyboard` / `skip intro` / `skippable` / `versus screen` → 0 命中；`intro` 仅 2 处（上文两页）。
- **结论：新页 `skip-monster-intro-guide`，与 `controller-rebinding-guide`（重绑定总览）和 `controls-guide`（按键总表）分工（单条 QoL：赛前 intro 跳过键）并回链。**

## 2. 新页规格

- 文件：`godzillameleewiki/content/guides/skip-monster-intro-guide.md`
- title（53 字符）：`Godzilla Melee Remastered: How to Skip Monster Intros`
- description（156 字符）：`Can't skip the pre-fight versus intro in Godzilla Melee Remastered? Players say press Enter on a PC keyboard or A on an Xbox pad. What is confirmed and not.`
- 字数：lint 口径字母词 **1,215**（800–1,500 内，0 length WARN）；首段 **50 词**（40–60）。
- H1：正文 1 个 markdown `#`；线上渲染 H1 = 1；H2 8 / H3 0，无跳级。
- 非文字元素：原创 SVG `public/images/godzilla-skip-intro-enter-flow.svg`（1200×640，英文，`<title>`/`<desc>`，0 CJK，xmllint OK，7,395 bytes）+ 2 张数据表（7 行含表头 = 6 数据行 / 5 行含表头 = 4 数据行，合计 12 个 `<tr>`：7 + 5）；无竞品截图、无 AI 假游戏画面。
- related（块状数组，6 个均存在）：`controller-rebinding-guide` / `controls-guide` / `beginner-guide` / `custom-battle-settings-guide` / `faq-content` / `december-21-update-patch-notes`
- 正文站内链接：7 处 / 7 个落点（`gigan-megalon-1v1-rumor-guide`、`custom-battle-settings-guide`、`controller-rebinding-guide`、`controls-guide`、`beginner-guide`、`december-21-update-patch-notes`、`faq-content`，均存在）
- 未改任何既有页（本轮无 related 回填）

## 3. 来源清单（frontmatter `sources` 5 条 = Official 3 + Community 1 + Editorial 1）

- **Official ×3**：12-21 公告（News API 复核，skip/intro/cutscene 0 次）、12-22 hotfix（News API 复核）、Steam 商店 appdetails（12-26，cc=us）。
- **Community ×1**：'Feature request, Skippable Monster Intros' 讨论帖（0/415058161127796703，OP 12-24 + 4 条回复 12-24）。
- **Editorial ×1**：步骤表、confirmed vs reported 表、FAQ 综合。
- **引文核对**：OP 与 4 条回复的 9 段引文对 12-26 抓取原件 html.unescape 后逐条命中（FOUND ×9）；未点名玩家 ID；未编造开发者回复；「有没有开关」「其它手柄」「联机是否也播」写为 `not confirmed as of 2026-12-26` / `[Unconfirmed]`。

## 4. 验证结果

| 项 | 命令 | 结果 |
|----|------|------|
| lint（全站） | `node scripts/lint-guides.mjs godzillameleewiki` | ✅ exit 0，0 ERROR / 15 WARN（15 条均为存量页缺 markdown H1，与新页无关） |
| lint（改动页） | `node scripts/lint-guides.mjs godzillameleewiki --changed` | ✅ exit 0，`全部通过 ✅`（1 篇，0 ERROR / 0 WARN） |
| 模板残留 | `node scripts/check-site-residue.mjs godzillameleewiki` | ✅ `✓ godzillameleewiki 无模板残留`，exit 0 |
| 构建 | `cd godzillameleewiki && pnpm install && pnpm build` | ✅ exit 0（34/34 static pages，`/guides/skip-monster-intro-guide` 已生成；构建产物 H1=1、H2=8、tables=2、tr=12、SVG 引用 2） |
| 部署 | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh deploy-wiki-site.sh godzillameleewiki` | ✅ exit 0（首次 Not authorized → 自动重试成功；新部署 `https://godzillameleewiki-8nby5hsu0-zhaoq0103s-projects.vercel.app`；`vercel inspect` 取不到 alias，按内容级验证补证） |
| deploy-log | `logs/deploy-log.jsonl` 末行 | `{"ts":"2026-12-26T21:08:58+0800","site":"godzillameleewiki","commit":"030bf045","status":"ok","url":"https://godzillameleewiki.vercel.app"}` |
| 线上验证（新页） | `dig +short @1.1.1.1 godzillameleewiki.vercel.app`（216.198.79.195）+ `curl --resolve ... /guides/skip-monster-intro-guide` | ✅ HTTP 200（65,210 bytes）；`<title>` 含新标题；description 命中；H1=1；H2=8；`<tr>`=12；tables=2；SVG 引用 2；广告容器出现（`id="container-..."` ×1）；正文含 `Enter` |
| 线上验证（SVG） | 同上抓 `/images/godzilla-skip-intro-enter-flow.svg` | ✅ HTTP 200，`content_type: image/svg+xml`，7,395 bytes |
| sitemap | 生产域 `/sitemap.xml` | ✅ HTTP 200，29 条 `<loc>`，含 `/guides/skip-monster-intro-guide` |
| /guides 列表 | 生产域 `/guides` | ✅ HTTP 200，含 `skip-monster-intro-guide` |
| 首页 | 生产域 `/` | ✅ HTTP 200 |
| seo-check（线上） | `node scripts/seo-check.mjs --site godzillameleewiki --live --report logs/seo-fix-godzillameleewiki.md` | ✅ exit 0，ERROR 0 / WARN 9（均存量：L-CANONICAL×4、L-TITLE-LEN×3、S-CANONICAL-STATIC×1、L-DESC-LEN×1；报告内无新页条目）；无结构层 ERROR |
| 广告位（线上） | `node scripts/check-ad-slots.mjs godzillameleewiki --live` | ✅ exit 0，通过 1/1 |

## 5. 备注 / 需主 Agent 或人工处理

- **待主 Agent 提交**（本轮未 git add / commit / push）：`godzillameleewiki/content/guides/skip-monster-intro-guide.md`（新）、`godzillameleewiki/public/images/godzilla-skip-intro-enter-flow.svg`（新，建议 `git add -f`，public/ 规则）、`logs/expand-godzillameleewiki-2026-12-26.md`、`logs/qa-expand-godzillameleewiki-2026-12-26.md`、`logs/seo-fix-godzillameleewiki.md`（脚本 `--report` 覆盖生成）、`logs/deploy-log.jsonl`（部署脚本自动追加 1 行）。
- **未发现结构层 ERROR**；`logs/seo-fix-godzillameleewiki.md` 头部日期为脚本输出的 2026-12-26，ERROR 0 / WARN 9。
- **网络限制**：Reddit 403 不可达，无 Reddit 来源；Steam 评测 API（appreviews）返回 302/首页 HTML，未取到评测摘要，未用评测数据；`appdetails` 首次不带 UA 返回 `success:false`，加 UA + `cc=us` 后成功。
- **数据口径提示**：intro 跳过键（PC Enter / Xbox A）只来自 Steam 讨论帖 1 条线索（1 OP + 3 回复），官方 12-21/12-22 公告与商店页均未提名 → 页内全部标 `[Community]`；「有没有关闭 intro 的设置」「其它手柄（PS/Switch）」「联机/本地多人是否也播 intro」「重绑定后 Enter 是否仍有效」官方无说法 → 标 `[Unconfirmed]` 并写 `not confirmed as of 2026-12-26`；「按住 Enter 不会变成战斗输入」未写入正文（无来源）。
- **未触碰**：其他站点、`lib/`、广告组件、`keyword-results/*`、`CANDIDATE-POOL.md`、`logs/expand-daily.json`、`STATS-游戏站点统计.md`、`build-history.json`、`logs/qa-report.md`、`logs/pending-deploys.md`；未改任何既有攻略页；未 git add / commit / push。
