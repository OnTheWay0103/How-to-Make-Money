# EXPAND-2026-11-21-shiftatmidnightwiki — 交接记录

> 执行体：建站协调员（expand 模式）+ 玩家反馈分析师
> 日期：2026-11-21
> 状态：✅ 新页已写入、lint exit 0、**未部署、未 commit**（按任务要求停在写作与校验）

## 1. 选题

- **新页 slug**：`emotion-scanner-missing-guide`
- **路径**：`shiftatmidnightwiki/content/guides/emotion-scanner-missing-guide.md`
- **标题**：Shift At Midnight Emotion Scanner Missing: Bug Reports（54 字符）
- **搜索意图**：`shift at midnight emotion scanner` / `emotion scanner missing` / `scanner not spawning` / `scanner disappeared` / `scanner tablet` / `emotoscope`
- **为什么选它**：
  1. **真实缺口**：现有 55 篇里 `doppelganger-guide` 只有一小节介绍 Emotoscope（情绪读数），没有任何页面写“扫描仪没刷出来 / 刷出来一次就消失 / 掉在地上复制堆积”。`bug-fixes-stuck-items-softlocks` 只提到 Night 12 的 ID 扫描仪和拾取失效，不是同一设备。
  2. **多源、跨时间**：7 个不同玩家、7 条独立报告，覆盖 2026-07-22 到 2026-09-11，包含单人与联机、从未出现与出现后消失两种形态。
  3. **有官方承认**：2026-07-23 带 Steam 开发者徽章的 hermionekw 回复“logged this to be looked into”；2026-09-17 同一账号在另一帖回复“Thanks for the feedback :]”（仅确认收到反馈，未确认修复）。
  4. **可核验的否定结论**：36 条 Steam 公告全量扫 `scan/scanner/emotoscope/emotion/tablet` 零命中；最新玩法 changelog 为 2026-09-01，只写“Lots of various bug fixes and crash fixes”。
  5. **不是重复主题**：上一轮是 forest limbs 卡拾取（`forest-limbs-stuck-guide`），再上一轮是补货锁死（`restocking-stuck-guide`）；本轮是**具体道具/机制**（扫描仪平板）的缺失与复制，不是同一设备、不是同一交互。

### 明确排除的候选（本轮读过但未选）

| 候选 | 证据 | 为什么不选 |
|---|---|---|
| Post Story Mode 不触发 / Endless 不解锁 | 2026-11-05 两帖（General + Bugs） | `after-night-13-guide` 与 `endless-mode-guide` 已正面覆盖“通关后解锁”主题（后者关键词含 `endless mode unlock`），再做失败分支会自噬；两帖均无开发者回复，无修复线索 |
| 本地化/翻译错误 | 2026-10-18 英语帖、2026-10-19 德语帖，例子具体（Isaac 21 vs 22；“左眼看不见” vs “我不是瞎子”） | 只有两个相邻日期的报告，官方仅 2026-08-20 changelog 泛称“Fixed certain UI and world issues in other languages”，未承认这两条具体错误；证据不足以撑 1,200 词而不注水 |
| Night 19 / Endless 击杀实体后夜晚不结束 | 2026-09-06 帖（开发者 2026-09-17 “logged this”）、2026-10-17 帖 | `entity-survival-guide` 已覆盖实体战；两条报告场景不同（Night 19 vs Endless 巴士），合并会含糊；作为备选保留 |
| 联机丢失全部帽子 | 2026-08-03 单帖 | 单帖孤证，无官方回复 |
| 主菜单无退出按钮 / 电脑与暂停菜单叠加 | 2026-10-19 / 2026-11-06 各单帖 | 单帖、症状窄，撑不起独立页 |
| Mrs. Calhoun（寡妇）问题 | 2026-11-12 单帖 | `new-customers-guide` 与 `characters-guide` 已覆盖该角色 |
| Gas pump 联机不工作 | 2026-08-06 单帖 | `gas-pump-guide` 已覆盖 |
| Cloud Saves | 2026-11-03 帖 | `save-system-and-cloud-guide` 已覆盖 |

## 2. 真实玩家反馈证据

采集方式（2026-11-21）：
- `steamcommunity.com` 可达（200）。讨论区 General / Bugs / Feedback 各翻 3 页，共 135 个主题标题；另用讨论区搜索 `?q=scanner` 与 `?q=emotion` 补查标题未列出的帖子。
- `api.steampowered.com` 的 `ISteamNews/GetNewsForApp` 可达（200，36 条公告），逐条扫关键词。
- `store.steampowered.com` 本机需 `--resolve`：`dig +short @1.1.1.1 store.steampowered.com` → `23.193.226.117`，`curl --resolve store.steampowered.com:443:23.193.226.117` 返回 200（159,548 bytes），读到官方商店描述。
- Reddit 按任务规则**未使用**；`appreviews` JSON API 本轮**未使用**（不需要，且本机常被污染）。
- 评测页 `/app/3722330/reviews/` 第 1 页抓取成功，`scanner|emotoscope` 零命中；仅作旁证，未写进正文。

| # | 日期 | 来源 / URL | 原文摘录（可核验） | 用途 |
|---|------|-----------|-------------------|------|
| 1 | 2026-07-22（帖起） | https://steamcommunity.com/app/3722330/discussions/1/581677493394720659/ | OP（CJ）：“Played until night 5 at the moment, last night(the 4th one) emotion scanner was introduced and next shift it’s gone. I am not sure whether it’s supposed to happen or not.” | 形态二：出现一次后消失；首次给出 Night 4 时点 |
| 2 | 2026-07-23 | 同上，回复（Pianovania） | “Yeah I'm wondering this as well. It feels weird that it'd only be around for one day.” | 同期玩家同疑，排除单人误解 |
| 3 | 2026-07-23 | 同上，**开发者回复（hermionekw，Steam `commentthread_author_developer` 徽章，profile 76561198717462403）** | “Hello, I have logged this to be looked into and will update :]” | 官方承认 #1；未承诺修复时间 |
| 4 | 2026-09-11 | 同上，回复（Idek1415） | “Yeah I got the same thing, I haven't seen the scanner since the night it was introduced. Is there a fix yet?” | 7 周后仍复现、仍无修复 |
| 5 | 2026-07-26（帖起） | https://steamcommunity.com/app/3722330/discussions/1/581677784229836213/ | OP（LacieLikesFire）：“My boyfriend and I made it to Night 5 of story mode, when we realized the recently unlocked emotion scanning tool never appeared. We looked everywhere in the store- triple checked the areas surrounding the counter, started the night over, exited out of the game completely, nothing worked. We made it to Night 7 before calling it quits for the day, but the scanner didn't appear Night 6 or Night 7 either.” / “we let several doppelgangers go because of this bug.” / 两人均 Windows | 形态一：从未出现；已排除“没找对位置/没重启”；给出实际影响 |
| 6 | 2026-08-09（帖起） | https://steamcommunity.com/app/3722330/discussions/1/582804934666386152/ | OP（Nick）：“Windows 10 I'm on my 9th night solo and the emotion scanner has yet to appear.” | 形态一单人版；第 9 夜仍未出现 |
| 7 | 2026-07-24（帖起） | https://steamcommunity.com/app/3722330/discussions/2/581677784229748407/ | OP（doober）：“being able to put back the scanner tablet, like the gun, would be a nice quality of life change so they aren't strewn about when you aren't using them.” | 证明是实体平板；形态三（散落/无法归位）的最早记录 |
| 8 | 2026-09-10（帖起） | https://steamcommunity.com/app/3722330/discussions/1/564793434686219441/ | OP（TaeKwonDodo）：“there is this scanner where you can look with at the customers to see, if they're a doppelganger or not. But the thing is, you can take one and drop it. But the dropped one doesn't disappear. And you can't put it back to where it came from. So you can take and drop until the whole place is full of it. At least it looks like. I don't know it has a limit.” | 形态三：掉落副本不消失、可无限堆积；同时给出扫描仪用途 |
| 9 | 2026-09-17 | 同上，**开发者回复（hermionekw，同上 developer 徽章）** | “Thanks for the feedback :]” | 官方仅确认收到反馈，未确认修复 |
| 10 | 2026-07-30（帖起） | https://steamcommunity.com/app/3722330/discussions/1/581678128090439120/ | OP（Tutuf）：“when i used the tool for the detecting emotions for the first time, the game froze looking at the customer. this happened after i asked about it.” | 形态四：首次使用卡死；单帖，正文标为“可能但未确认” |
| 11 | 2026-07-16（置顶） | https://steamcommunity.com/app/3722330/discussions/1/579425059539619057/ | 置顶帖（hermionekw，developer 徽章）：“Please include in your post: What platform you are playing on / If the issue is a crash or bug / Any images or videos to support” | 官方报 bug 模板，用于“If you report it” |
| 12 | 2026-11-21 读取 | https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json | 36 条公告全量扫 `scan/scanner/emotoscope/emotion/tablet`：**零命中**；最新一条为 2026-11-02 HORROR GAME AWARDS，最新玩法 changelog 为 2026-09-01 “30 NEW CUSTOMERS + MORE”，bug 段仅 “Lots of various bug fixes and crash fixes” | 支撑“截至 2026-11-21 无已发布修复/无官方解释” |
| 13 | 2026-11-21 抓取 | https://store.steampowered.com/app/3722330/Shift_At_Midnight/ | 官方描述：“examine their ID, cross-check their details in the computer, and observe their behaviour.”；另有“Each shift is randomly generated… meaning no 2 shifts are the same”。游戏描述段内 `scanner` / `emotion` 均 0 命中（`tablet` 仅出现在 Steam 页面模板与响应式布局代码中，非游戏文案） | 说明官方文案未命名该道具；提供无扫描仪时的替代筛查口径与随机 shift 依据 |

**开发者身份核验**：#3 与 #9 所在 comment 块均含 `commentthread_author_link commentthread_author_developer`（Steam 官方开发者标记），两次均为 profile `76561198717462403`，与置顶 Bugs 帖同一账号；不是“自称开发者”。

## 3. 页面规格

| 项 | 值 |
|---|---|
| 新增页数 | 1 |
| 文件 | `shiftatmidnightwiki/content/guides/emotion-scanner-missing-guide.md` |
| 正文词数 | **1,600**（lint `countWords` 口径，落在 1,200–1,600 内，正好上限） |
| title | 54 字符（40–60 ✅） |
| description | 157 字符（140–160 ✅） |
| H1 | 1 个（✅） |
| 首段 | 50 词（40–60 ✅） |
| related | 块状数组 6 项：doppelganger-guide / bug-fixes-stuck-items-softlocks / beginner-guide / coop-strategy-guide / night-10-bucket-stuck-guide / forest-limbs-stuck-guide（**全部文件存在**） |
| sources | 10 条：Official 5（两条含开发者回复的帖、置顶模板、News API 全量扫描、Steam 商店页）、Community 4（Nick / Lacie / doober / Tutuf）、Editorial 1 |
| 站内链接 | 3 个目标均存在：doppelganger-guide、bug-fixes-stuck-items-softlocks、beginner-guide |
| 图片 | 无，无 alt 缺口 |
| 编造 | 无。所有日期、引文、账号名、夜数均可在上表 URL 复核；“官方名称是否为 Emotoscope”标为未确认；“首次使用卡死”标为单帖未确认；“无修复”限定为“36 条公告中无一条命名该问题” |

## 4. 校验命令与 exit code

| 步骤 | 命令 | 结果 |
|---|---|---|
| Guide lint（本次改动） | `node scripts/lint-guides.mjs shiftatmidnightwiki --changed` | **exit 0**，0 ERROR / 0 WARN（最终态“全部通过 ✅”） |
| 字段自检 | 脚本比对 title/description 长度、H1 数、related 是否内联、与其余 55 篇 title/description 去重 | title 54、description 157、H1=1、related 为块状、**无重复 title / 无重复 description** |
| 正文词数 | 同上（lint 同口径） | **1,600**（= 上限） |

> 未执行 `pnpm build`、`seo-check`、部署、`git commit`：任务明确要求写到页面与交接记录即停。构建与线上校验由主 Agent 在统一提交/部署阶段执行。

## 5. 写作口径与限定语

- 全文用 `[Official]` / `[Community]` / `[Editorial]` 三级标注；推断段落（对比联机诊断、不要清档、不要指望快捷键）均标 `[Editorial]`。
- “官方名称是 Emotoscope”明确写为未确认；`doppelganger-guide` 里的 Emotoscope 是社区叫法，正文没有把两者当成已证实的同一官方名称。
- “Night 4-5”写为玩家报告时点，不写成官方固定日程；并说明 shift order 随机。
- 没有给出任何“确认可修复”的步骤；明确写“报告里没有可靠恢复方法”。
- 没有出现价格、评分、版本号、Boss 名、未在来源中出现的角色名。

## 6. 待人工事项

- **无必须人工处理的阻断项。**
- 主 Agent 若决定发布，建议顺序：`pnpm install` → `pnpm build` → `node scripts/seo-check.mjs --site shiftatmidnightwiki` → 部署 → `--live` 复检 → `check-ad-slots.mjs --live`。
- 提交：按任务要求**未执行** `git commit` / `git push`，改动留在工作区。

## 7. 改动文件清单

- 新增：`shiftatmidnightwiki/content/guides/emotion-scanner-missing-guide.md`
- 新增：`.agent/expand-shiftatmidnightwiki-2026-11-21.md`（本文件）
- 未改动：`lib/seo-config.ts`、`lib/adsterra-zones.ts`、任何 layout/组件、其它站点目录
- 未产生：部署日志、seo 报告、QA 报告（本轮未部署）
