# EXPAND-2026-11-17-shiftatmidnightwiki — 交接记录

> 执行体：建站协调员 + 玩家反馈分析师 + QA 审核员
> 日期：2026-11-17
> 状态：✅ 已部署、校验通过、**未 commit**（主 Agent 统一提交）

## 1. 选题

- **新页 slug**：`accessibility-options-guide`
- **路径**：`shiftatmidnightwiki/content/guides/accessibility-options-guide.md`
- **标题**：Shift At Midnight Accessibility Options and Controls（52 字符）
- **搜索意图**：`shift at midnight accessibility options` / `rebind keys` / `toggle sprint` / `skip run section` / `difficulty options` / `controls`
- **为什么选它**：
  1. 现有 50 篇无任何 accessibility 主题（全站 grep `accessib` 零命中），控制器页只覆盖手柄/Deck，不覆盖键位重绑、蹲伏/冲刺切换、跳跃段跳过、难度选项。
  2. Steam 讨论区形成一个跨 3 个月的连续缺口簇：2026-08-12、2026-08-14、2026-10-06、2026-10-11、2026-11-04 均有玩家提出同类问题，不是单帖孤证。
  3. 问题具体、可回答、可核验：能明确区分“官方已确认”“玩家报告缺失”“纯请求”三类，不需要编造设置项。
  4. 竞品已有同主题页面并进入搜索索引，说明存在真实检索需求；本页不复制竞品内容，只用一手 Steam 帖与官方公告重建。

## 2. 真实玩家反馈证据

采集方式：Steam 讨论区页面直抓（curl，200）+ Steam 评测页直抓 + Steam News API 全量公告。Reddit 直连被 403 拦截（`www.reddit.com` 与 `old.reddit.com` 均 Blocked），本轮未使用任何 Reddit 内容；样本来自 Steam 两个面（讨论区 + 评测）加官方公告，共阅读 15 个综合讨论帖、15 个 Bug 子版标题、14 个反馈子版标题、10 条最新评测、10 条差评。

| # | 日期 | 来源/URL | 原文摘录（可核验） | 用途 |
|---|------|----------|-------------------|------|
| 1 | 2026-11-04 | https://steamcommunity.com/app/3722330/discussions/0/567050311117612743/ | “they need to either let players choose to skip this or add customizable keymode options for crouch and sprint (i.e give players the option to choose toggle or hold mode for sprint and crouch…)” / “The controls work fine as is for the regular in-shop combat… not platform running though” | 蹲伏/冲刺无 toggle、追逐段不可跳过、控制不适配跳跃段 |
| 2 | 2026-10-11 | https://steamcommunity.com/app/3722330/discussions/1/581684930426177128/ | “the ‘T’ key falls where I want my movement keys to be. But I can't rebind it because it's permanently bound to ‘Show dialogue history’” | T 键硬绑定、键位重绑存在上限 |
| 3 | 2026-08-07 | https://steamcommunity.com/app/3722330/discussions/2/582804662258970245/ | “is there any chance the shoot button could become customizable? I like picking things up with LMB” | 鼠标开火键不可改 |
| 4 | 2026-08-14 | https://steamcommunity.com/app/3722330/discussions/2/418424007826765700/ | “Possibility to lower troll encounters for SOLO… it's kinda annoying when you play alone” | 单人难度/遇敌频率无设置 |
| 5 | 2026-08-12 | https://steamcommunity.com/app/3722330/discussions/2/581679396200438306/ | “Difficulty Scalers. Starting from ‘easy mode’ in endless is good for teaching but tedious once you've completed the game.” | 难度选项仅为请求，非已实装 |
| 6 | 2026-10-06 | https://steamcommunity.com/app/3722330/discussions/1/581684201211007429/ | “The box used for restocking the shelves is mostly off-screen… Dialogue… goes out of bounds… ‘Personal funds’ is likewise slightly out of bounds. There are no issues with the HUD” | 4:3/CRT UI 裁切 |
| 7 | 2026-08-20 | https://steamcommunity.com/games/3722330/announcements/detail/1841579228665914 | “Added individual volume sliders for each player” | 唯一官方确认的无障碍相邻设置 |
| 8 | 2026-11-17 复核 | Steam News API `ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100` | 36 条公告全量扫描；accessibility/subtitle/colorblind/rebind/toggle/difficulty/FOV 等关键词仅命中 “volume”（#7）与 demo 的 “field of view”（宽屏支持描述） | 支撑“无其他官方无障碍设置描述”的限定结论 |
| 9 | 2026-10-31 抓取，2026-11-17 复核不可达 | https://store.steampowered.com/app/3722330/Shift_At_Midnight/ | Steam 版控制器声明为键盘/鼠标；Steam Deck = Playable（默认配置可跑、文字可读，但手柄图标不匹配、文本输入不自动弹键盘） | 控制器/Deck 限制；复用本站控制器页已抓 payload |

补充旁证（未直接引用进正文，用于判断频率）：
- Bug 子版 2026-10-13 “Insane amount of bugs lately in post-story mode” 同时抱怨无法拾取、物品消失、电脑/ID 卡闪烁。
- 反馈子版 2026-08 “Request: Local Split Screen / Couch Co-op”“Possibility to lower troll encounters for SOLO”。
- 差评（2026-07-25 至 2026-08-29，10 条）高频抱怨集中在：重复、等待、剧情无解答、难度过低；这些已被现有 `how-long-to-beat`、`endings`、`weapons`、`solo` 等页覆盖，故未选为本次主题。

## 3. 页面规格

| 项 | 值 |
|---|---|
| 新增页数 | 1 |
| 文件 | `shiftatmidnightwiki/content/guides/accessibility-options-guide.md` |
| 正文词数 | 1,469（lint 口径，不含 URL） |
| title | 52 字符（40–60 ✅） |
| description | 152 字符（140–160 ✅） |
| H1 | 1 个（✅） |
| 首段 | 55 词（40–60 ✅） |
| related | 块状数组 5 项（controller-support-steam-deck-guide / pc-performance-guide / beginner-guide / solo-guide / faq-content） |
| 来源 | 9 条：Official 2（2026-08-20 公告、Steam 商店页 payload）、Community 6（5 个讨论帖 + 1 个补充帖）、Editorial 1 |
| 站内链接 | 7 个目标文件均存在：controller-support-steam-deck-guide、pc-performance-guide、beginner-guide、solo-guide、faq-content、after-night-13-guide、entity-survival-guide |
| 图片 | 无，无 alt 缺口 |
| 编造 | 无虚构 Boss/武器/角色/版本号/评分/价格；所有“无此设置”均限定为“无官方描述 + 有日期玩家报告” |

## 4. 校验命令与 exit code

| 步骤 | 命令 | 结果 |
|---|---|---|
| Guide lint（本次改动） | `node scripts/lint-guides.mjs shiftatmidnightwiki --changed` | **exit 0**，0 ERROR / 0 WARN |
| 部署 | `./deploy-wiki-site.sh shiftatmidnightwiki` | **exit 0**；`vercel inspect` 3 次取不到 alias（脚本已知并发/传播问题），已按规则做内容级验证 |
| 线上页面（内容级） | `dig +short @1.1.1.1 shiftatmidnightwiki.vercel.app` → `curl --resolve … /guides/accessibility-options-guide` | **HTTP 200**，size ≈73KB，`<h1>` 计数 = **1**，grep 命中 `Quick answer`、`Crouch and sprint cannot be set to toggle`、`Cannot rebind`、`payload read 31 October 2026` |
| SEO live | `node scripts/seo-check.mjs --site shiftatmidnightwiki --live --report logs/seo-fix-shiftatmidnightwiki.md` | **exit 0**，ERROR 0 / WARN 87；无 `S-PLACEHOLDER`；无结构层 ERROR |
| 广告位 live | `node scripts/check-ad-slots.mjs shiftatmidnightwiki --live` | **exit 0**，1 站通过 / 0 失败 |
| Sitemap | `curl --resolve … /sitemap.xml` | **HTTP 200**，包含 `https://shiftatmidnightwiki.vercel.app/guides/accessibility-options-guide` |
| 重复检查 | 51 篇 frontmatter title/description 两两比对 | 新页无重复 title / description |

## 5. QA 结论

- **✅ PASS**，无 🔴 阻断、无 🟡 待修。
- 详细报告见 `.agent/qa-report.md` 的「QA Report — 2026-11-17」节。
- 非阻断备注：
  1. 线上 `<title>` 77 字符 = frontmatter 52 + 模板固定后缀 ` · Shift At Midnight Wiki`（25）。全站既有行为，按 2026-10-29 决定 title/description 长度 WARN 不处理。
  2. Steam 商店页本机 2026-11-17 不可达；控制器/Deck 声明标注为 2026-10-31 payload 抓取，未伪称当日访问。
  3. Reddit 直连 403，本轮未使用 Reddit 样本，也未编造 Reddit 内容。

## 6. 待人工事项

- **无必须人工处理的阻断项。**
- 可选：若主 Agent 希望进一步核实 Steam 控制器/Deck 声明，可在网络可达时重抓 `store.steampowered.com/app/3722330` 并更新来源日期；不影响当前结论。
- 提交：按任务要求**未执行** `git commit` / `git push`，改动留在工作区。

## 7. 改动文件清单

- 新增：`shiftatmidnightwiki/content/guides/accessibility-options-guide.md`
- 新增：`.agent/expand-shiftatmidnightwiki-2026-11-17.md`（本文件）
- 新增：`.agent/qa-report.md`
- 生成：`logs/seo-fix-shiftatmidnightwiki.md`（seo-check 报告）
- 运行产物：`logs/deploy-log.jsonl`（deploy 脚本自动追加）
- 未改动：`lib/seo-config.ts`、`lib/adsterra-zones.ts`、任何 layout/组件、其它站点目录。
