# 扩充记录 — shiftatmidnightwiki（2026-12-23）

> 任务编号：EXPAND-2026-12-23-shiftatmidnightwiki（2026-12-23 04:00 coordinator 轮）
> 站点：`shiftatmidnightwiki`（Shift At Midnight，合作恐怖/侦探）
> 结果：built（新增 1 页）

> 准入检查：`node scripts/expansion-targets.mjs --verify shiftatmidnightwiki` → exit 0（PV30=1293，状态=加码）。

## 1. 两条选题路径的实际抓取（URL + 抓取日期）

| 面 | 层级 | URL | 抓取日期 | 关键内容 |
|---|---|---|---|---|
| Steam News API（app 3722330，39 条全量） | Official | https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json | 2026-12-23 读取 | 39 条全量扫描：`hat hunter` 命中 1 条 = `MAJOR UPDATE 1.2`（2026-12-15，`New Hat Hunter achievement`）；`hat`/`hats` 命中 3 条 = 1.2 + 2026-02-23 `UPDATED DEMO THIS STEAM NEXT FEST`（`Uniform Customization: Hats have been added to the dress code.`、`The "Spin Wheel": A game of chance has been installed in the break room.`）+ 2026-06-08 延期帖（`party hats` 比喻）；`wheel` 仅命中 2026-02-23。最新条目 `STEAM AWARDS FINALIST`（12-17）。 |
| Steam 公告「MAJOR UPDATE 1.2」 | Official | https://store.steampowered.com/news/app/3722330/view/1851729137134092 | 2026-12-15 发布；2026-12-23 经 News API 复核 | 列 `New Hat Hunter achievement`，未给帽数/解锁步骤/代币成本/轮盘赔率；结尾 `Many bug fixes and optimizations` + 让玩家去官方 Discord 报 bug。 |
| Steam appdetails（app 3722330） | Official | https://store.steampowered.com/api/appdetails?appids=3722330&l=english&cc=us | 2026-12-23 抓取（success: true） | Bun Muen / Kwalee / 2026-07-22；特性 `Multiplayer`、`Proximity chat`、`Interrogate customers`、`Story Mode with 13 Randomly Generated Shifts`、`Gas Station Management`、`Character customisation`、`Endless Mode (BETA)`。 |
| Steam 成就统计页（schema） | Official | https://steamcommunity.com/stats/3722330/achievements | 2026-12-23 抓取 | 共 11 条成就；新增 `ACH_HAT_HUNTER`，name `Hat Hunter`，description `Collect all hats with the wheel spin`，`hidden:false`、`archived:false`，独立分组 1 条。 |
| Steam 成就百分比 API | Official | https://api.steampowered.com/ISteamUserStats/GetGlobalAchievementPercentagesForApp/v2/?gameid=3722330 | 2026-12-23 抓取（HTTP 200） | 11 条：原十条 96.5%→11.1%；`ACH_HAT_HUNTER` = **0.1%**。 |
| Steam 讨论区（Bugs 1–2 页、General 1 页、Feedback 1 页；搜索 `hats` / `all hats` / `spin wheel` / `hat hunter` / `achievement not unlocking` / `pulse scanner` / `heartbeat` / `storage room` / `laser cannon` / `scanner`） | Community | https://steamcommunity.com/app/3722330/discussions/1/ · /0/ · /2/ | 2026-12-23 抓取 | 帽子相关 4 条独立玩家帖（见 §2）；近期 bug 帖含 dumpster crash（12-22）、blood moon 新夜崩溃、Relaxed Endless 低心跳伪人但 scanner 不可用（12 月）、司机 report card 矛盾、spin wheel 像素红区抱怨等（多数已有页覆盖，见 §2）。 |
| Steam 近期评测页（mostrecent 10 条） | Community | https://steamcommunity.com/app/3722330/reviews/?browsefilter=mostrecent | 2026-12-23 抓取 | 10 条近期评测（9 推荐 / 1 不推荐）；唯一负评 `not enough content game gets repetitive and boring`；无 Hat Hunter 相关抱怨（新品项，讨论区更早）。 |
| Checkpoint Guides 成就指南 | Community | https://checkpointguides.com/shift-at-midnight-achievement-guide/ | 2026-12-22 更新；2026-12-23 抓取 | `Added Hat Hunter, the achievement that came with Update 1.2.`；`Hat Hunter: added in Update 1.2 on December 15, and it wants every hat off the gambling wheel. The wheel sits in the break room from Shift 2, a spin costs 5 tokens and two of its six slices are hats. It never hands you one you already own, so every hat is progress...`；`Every achievement can be earned solo.` |
| TheGamesEdge 成就指南 | Community | https://thegamesedge.com/shift-at-midnight-achievements-guide | 页面元数据 2026-07-25 发布 / 2026-10-04 修改；2026-12-23 抓取 | `Tokens scattered throughout the store let you spin the prize wheel for five tokens per spin. A lucky spin can yield $10.00.`；`Hat rewards disappear from the pool, and any spin that lands on a hat refunds all five tokens instead of wasting them.`（早于 1.2，未提 Hat Hunter）。 |
| Tpose Gaming 指南 | Community | https://tposegaming.com/how-to-beat-shift-at-midnight-guide/ | 2026-12-23 抓取（WebFetch；curl 403） | `Once you unlock all the hats, landing on one refunds your five tokens.`（成就表未含 Hat Hunter）。 |
| ShiftAtMidnightDB — Hats | Community | https://shiftatmidnightdb.com/en/hats/ | 2026-12-23 抓取（HTTP 200） | 非官方 fan DB：`29 records`，列出 29 个帽名（Banana Peel … Ushanka，正文全列）。 |
| Disguise mod（Thunderstore） | Community | https://thunderstore.io/c/shift-at-midnight/p/Clementinise/Disguise/ | 2026-12-23 抓取（HTTP 200） | `Walk up to the customization locker and interact with it as normal. You now get a menu with two choices: MODELS : who you turn up as / HATS : the game's own hat locker`；`Hats still work: your hat is refitted to the head you are wearing.` |
| Xmodhub「Unlock Hats Locker」（冲突记录） | Community | https://www.xmodhub.com/info/blog/shift-at-midnight-unlock-hats-locker/ | 2026-07-28 发布；2026-12-23 抓取（HTTP 200） | 声称 `over a dozen` / `all 15+ cosmetic hats`，靠 `shift objectives`、隐藏成就与 `locker codes`（如 `0451`）解锁——与官方成就描述（wheel spin）及 29 条 fan DB 冲突；只作冲突记录，不当事实。 |
| 本机 Reddit | — | `old.reddit.com` / `www.reddit.com` | 2026-12-23 尝试 | 仍不可达（Blocked / 连接重置），无 Reddit 来源（与前两日一致）。 |
| WebSearch 检索 | 发现面 | 多次搜索 `"Shift At Midnight" "Hat Hunter"` / `all hats` / `Pulse Scanner` / `Storage Room` / `Laser Cannon` / `mimic objects` 等 | 2026-12-23 | 命中 Checkpoint Guides、TheGamesEdge、TposeGaming、GamesRef（403 未取正文）、ShiftAtMidnightDB、Xmodhub；1.2 其余新物品（Pulse Scanner、Laser Cannon、Storage Room、gift boxes、mimic objects）除公告列名外无足够社区数据。 |

## 2. 选题依据（两条路径都跑）

**① complaint-driven（先跑，未得安全新页）**：近 1 周 Steam 讨论/评测里是零散崩溃与 1.2 新系统报告——12-22 `crash when going near the dumpster`（1 回复）、`Blood Moon 新夜开局崩溃`（0 回复）、`Relaxed Endless 伪人低心跳但 scanner 不可用`（0 回复）、`driver report card 矛盾误杀合法司机`（0 回复）、`spin wheel 像素红区赌输`（0 回复）、`endless mode did not unlock`（已有 `update-1-2`/`after-night-13`）、`6 people 断线/崩溃`（已有 `mid-game-crash-black-screen`/`disconnected-from-host`）。这些或已被现有页（`mid-game-crash-black-screen-guide`、`black-screen-stuck-kwalee-logo-guide`、`traps-disappearing-guide`、`save-not-syncing-steam-cloud-guide`、`failed-to-load-il2cpp-launch-error-guide`、`stuck-in-dialogue-guide`）覆盖，或只有单条 0 回复报告、达不到「高频 ≥3 独立来源」或无法撑起 800–1,500 词不编造。**按规则切换 ②，不判 SKIP。**

**② system-inventory-driven（命中）**：官方材料系统清单 × 站内 86 篇现有 slug 逐项对照：
- 商店页 7 项特性（Multiplayer / Proximity chat / Interrogate customers / Story Mode 13 shifts / Gas Station Management / Character customisation / Endless Mode）→ 均有对应页。
- 1.2 公告清单逐项：Relaxed/Hardcore Endless（`update-1-2-relaxed-hardcore-endless-guide` 已写）；53 新顾客 / 13 新车顾客 / 新怪物 / 新 Troublemaker / 新 Thief / Norbert 新出场（`new-customers`、`driver-flamez`、`enemy-bestiary`、`thieves-shoplifters` 等已有或仅公告列名）；Laser Cannon / Pulse Scanner / Storage Room / Christmas gift boxes / mimic objects / 2 个新森林怪物（仅公告列名，无社区细节，2026-12-23 复核仍如此）；**`New Hat Hunter achievement` = 官方明说的新成就，站内 `achievements-guide`（2026-11-09）只列原十条、`spin-wheel-guide`（2026-12-06）与 `character-customization-guide`（2026-11-28）均未提 Hat Hunter，全站无任何 hat hunter / all hats 页** → 确定性空白。
- 叠加 2026-12-23 抓到的官方硬事实：Steam 成就 schema 新增第 11 条 `ACH_HAT_HUNTER`，官方描述 `Collect all hats with the wheel spin`，全球解锁率 0.1%；官方 1.2 公告逐字 `New Hat Hunter achievement`（补丁事实逐字锚定官方原文，合规）。

**所选问题（满足高频/具体/缺口）**：**「Shift At Midnight Hat Hunter 成就怎么解锁 / 全部帽子怎么收集」**
- 官方锚定：1.2 公告 `New Hat Hunter achievement` + Steam 成就描述 `Collect all hats with the wheel spin` + 0.1% 全球解锁率（Steam API，2026-12-23）。
- 独立玩家来源（≥3）：① Steam 讨论 `Gameplay suggestions`（Baezdiazm，2026-07-24，2 回复）`after acquiring all hats it is pretty much useless to try to spin the wheel`；② `Recommendations for future updates`（egg (real)，2026-07-25）`If you unlock all hats, the hats sections of the wheel should just be removed.`；③ `Bug with loosing all hats in multiplayer`（EZRI，2026-08-03，Feedback）`Played with 6 people / once all hats were unlocked, they became inaccessible except for the session host.`；④ `Spin The Wheel Suggestion`（Finest Dawn，2026-12-16，1.2 次日）`instead of the wheel feeding you back the coins you spent if you have all the hats`。
- 社区实测补充（≥3 向导一致）：Checkpoint Guides（12-22 更新，5 tokens/spin、2/6 扇区为帽、不重复、Shift 2 起）、TheGamesEdge（5 tokens/spin、$10、完成后退 5 tokens）、TposeGaming（完成后退 5 tokens）、ShiftAtMidnightDB（29 帽名清单）、Disguise mod（hat locker）。

## 3. 查重对比（与既有 86 篇 slug 划界）

`ls shiftatmidnightwiki/content/guides/` 现有 86 个 md；`grep -il "hat hunter"` 仅命中 `update-1-2-relaxed-hardcore-endless-guide.md`（只列名 `New Hat Hunter achievement`，无 how-to）；`grep -il "all hats"` 0 命中；`grep -il "hats"` 命中 `spin-wheel-guide`、`character-customization-guide`、`update-1-2...` 等，但均无成就/全帽收集页。

| 既有页 | 它回答什么 | 新页如何区分（不重叠意图） |
|---|---|---|
| `spin-wheel-guide` | 轮盘在哪、代币经济、奖励表、何时值得赌 | 新页只回答 **Hat Hunter 成就 / 集齐全部帽子**；代币经济与回本决策链回该页，不重复展开 |
| `character-customization-guide` | 角色定制范围、locker/hat locker、body model、mod | 新页只写「帽子从哪来、多少顶、成就怎么跳」；equip/locker 细节链回该页 |
| `achievements-guide` | 原十条成就与全球率、100% 路线（2026-11-09，早于 1.2） | 新页只写第 11 条 Hat Hunter；在正文明确旧页时间口径，不重抄十条 |
| `achievements-not-unlocking-guide` | 成就未解锁的通用排查 | 新页只留一句链接，不重复排查树 |
| `update-1-2-relaxed-hardcore-endless-guide` | 1.2 全部变更概览 | 新页只深挖 Hat Hunter 一条，其余 1.2 内容链回该页 |
| `money-guide` | 赚钱 / $250 True Ending 目标 | 新页只提醒代币与治疗/现金目标冲突，链回 money-guide |

新页 slug：`hat-hunter-achievement-guide`（独立搜索意图：`shift at midnight hat hunter` / `all hats` / `how many hats` / `how to get hats`）。

## 4. 新页规格

- 文件：`shiftatmidnightwiki/content/guides/hat-hunter-achievement-guide.md`
- title（50 字符）：`Shift At Midnight Hat Hunter: How to Get Every Hat`
- description（159 字符）：`How the Shift At Midnight Hat Hunter achievement works: how hats unlock from the wheel spin, how many hats exist, what spins cost in tokens, and the co-op bug.`
- 字数：lint 口径字母词 **1,324**（800–1,500 内，0 length WARN）；split words 1,539；首段 **52 词**（40–60）。
- H1：正文 1 个 markdown `#`；模板丢弃首行 `#` 以 frontmatter.title 渲染唯一 `<h1>`（构建产物与线上实测 H1 = 1）；H2 10 / H3 6，无跳级。
- 非文字元素（5 个：1 SVG + 4 表）：
  1. 原创 SVG 决策/流程图：`shiftatmidnightwiki/public/images/hat-hunter-achievement-guide-flow.svg`（900×660，英文标注，带 `<title>`/`<desc>`，XML 校验通过，0 CJK；正文 `![...](/images/hat-hunter-achievement-guide-flow.svg)` + Figure 1 图注）
  2. 表「Hat Hunter at a glance / Official record」：8 行数据 × 2 列
  3. 表「Spin result / Community report / Status」：3 行数据 × 3 列
  4. 表「Dated player reports」：4 行数据 × 5 列（含线程链接、玩家、日期）
  5. 表「Token budget」：4 行数据 × 4 列（估算与依据）
- 未用竞品截图，未用 AI 假游戏画面。
- related（块状数组，7 个均存在）：`spin-wheel-guide` / `character-customization-guide` / `achievements-guide` / `achievements-not-unlocking-guide` / `update-1-2-relaxed-hardcore-endless-guide` / `money-guide` / `patch-notes-history`
- 站内正文链接：`achievements-guide`、`spin-wheel-guide`、`character-customization-guide`、`achievements-not-unlocking-guide`、`money-guide`（全部存在）
- 互链回填（仅 3 篇既有页 `related:` 块状数组各 +1 行 `- hat-hunter-achievement-guide`，未改其它字段）：`spin-wheel-guide.md`、`character-customization-guide.md`、`achievements-guide.md`

## 5. 来源清单（frontmatter `sources` 共 16 条 = Official 4 + Community 11 + Editorial 1）

- **Official ×4**：Steam 公告 `MAJOR UPDATE 1.2`（12-15 发布，12-23 复核，逐字 `New Hat Hunter achievement`）；Steam News API 39 条全量扫描（12-23 读，含 02-23 demo 帖 `Uniform Customization: Hats have been added to the dress code.` 与 `"Spin Wheel": A game of chance has been installed in the break room.`）；Steam `GetGlobalAchievementPercentagesForApp`（12-23 抓取，11 条，`ACH_HAT_HUNTER` 0.1%）；Steam 成就统计页（12-23 抓取，`ACH_HAT_HUNTER` / `Collect all hats with the wheel spin` / `hidden:false` / 共 11 条）。
- **Community ×11**：Checkpoint Guides（12-22 更新）；TheGamesEdge（07-25 发布 / 10-04 修改）；TposeGaming；Steam 讨论 `Spin The Wheel Suggestion`（Finest Dawn 12-16）；`Gameplay suggestions`（Baezdiazm 07-24，2 回复）；`Recommendations for future updates`（egg (real) 07-25）；`Bug with loosing all hats in multiplayer`（EZRI 08-03，0 回复）；`Token glitch`（MrFox 08-11，相邻多人代币报告，仅入 sources 未入正文表格）；ShiftAtMidnightDB `/en/hats/`（29 records）；Disguise mod（Thunderstore，12-23 抓取）；Xmodhub（07-28 发布，冲突记录）。
- **Editorial ×1**：Token budget 估算、实操清单与 FAQ 综合。
- **引文核对**：12-23 抓取的 News API JSON / Steam 成就统计页 / Checkpoint / TheGamesEdge / 4 条 Steam 讨论帖 / Disguise 页 / Xmodhub 逐条归一化去标签命中（详见 QA 记录）；TposeGaming 经 WebFetch 确认。Jake/开发者回复无（本主题无官方回复）。

## 6. 验证结果

| 项 | 命令 | 结果 |
|----|------|------|
| 准入 | `node scripts/expansion-targets.mjs --verify shiftatmidnightwiki` | ✅ exit 0（PV30=1293 状态=加码） |
| lint（改动页） | `node scripts/lint-guides.mjs shiftatmidnightwiki --changed` | ✅ exit 0，0 ERROR / 1 WARN（存量 `all-doppelgangers-list.md` h1；新页与 3 篇 related 回填 0 告警） |
| 模板残留 | `node scripts/check-site-residue.mjs shiftatmidnightwiki` | ✅ exit 0（`✓ shiftatmidnightwiki 无模板残留`） |
| seo-check（本地） | `node scripts/seo-check.mjs --site shiftatmidnightwiki` | ✅ exit 0，ERROR 0 / WARN 71（均存量） |
| 构建 | `cd shiftatmidnightwiki && pnpm install && pnpm build` | ✅ exit 0（99/99 static pages，`/guides/hat-hunter-achievement-guide` 已生成）；构建产物 H1=1、H2=10、tables=4、tr=23、SVG 引用 2、ad container 1 |
| 部署 | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh deploy-wiki-site.sh shiftatmidnightwiki` | ✅ exit 0 ×2（初版 04:10:52 → `shiftatmidnightwiki-n3wbkezqt-...`；补 Disguise 来源与引号校准后 04:12:32 → `shiftatmidnightwiki-exeq0lstx-zhaoq0103s-projects.vercel.app`）；`vercel inspect` 3 次取不到生产别名（显示「未知」），按内容级验证确认生产域为新页；`logs/deploy-log.jsonl` 追加 2 行 `status:"ok"`（commit 5a2d5457） |
| seo-check（线上） | `node scripts/seo-check.mjs --site shiftatmidnightwiki --live --report logs/seo-fix-shiftatmidnightwiki.md` | ✅ exit 0，ERROR 0 / WARN 81（均存量，新页无 WARN/ERROR；报告已写入） |
| 广告位（线上） | `node scripts/check-ad-slots.mjs shiftatmidnightwiki --live` | ✅ exit 0，`共 1 站，通过 1，失败 0` |
| 线上验证（新页） | `dig +short @1.1.1.1 shiftatmidnightwiki.vercel.app A` → 64.29.17.67；`curl --resolve` | ✅ HTTP 200（82,427 bytes，`text/html`）；`<title>Shift At Midnight Hat Hunter: How to Get Every Hat · Shift At Midnight Wiki</title>`；meta description 159 字符命中；H1=1；H2=10；tables=4；tr=23；`hat-hunter-achievement-guide-flow.svg` ×2；`Figure 1` ×2；`Dated Reports` ×4；`Token Budget` ×4；精确引文命中；广告容器 1（攻略页恰好 1） |
| SVG 资源 | `curl --resolve ... /images/hat-hunter-achievement-guide-flow.svg` | ✅ HTTP 200，`image/svg+xml`，8,379 bytes；XML 可解析、英文标注、带 `<title>`/`<desc>`、0 CJK |
| sitemap | `curl --resolve ... /sitemap.xml` | ✅ HTTP 200，94 条 `<loc>`（前值 93 +1），含 `hat-hunter-achievement-guide`；`/guides` HTTP 200 且包含该 slug（5 处） |
| 相关回填 | `curl --resolve ... /guides/{spin-wheel-guide,character-customization-guide,achievements-guide}` | ✅ 三页均 HTTP 200、H1=1、页面含 `hat-hunter-achievement-guide` 链接 ×3 |
| 站点可达性 | curl `/` | ✅ HTTP 200 |
| QA quick | 本记录 §7 + `logs/qa-expand-shiftatmidnightwiki-2026-12-23.md` | ✅ PASS |

## 7. QA 结论（quick 自检）

**QA 结果: ✅ PASS**（新增 1 篇；0 阻断，0 警告）

- **Residue**：`check-site-residue.mjs` exit 0；新 md 与 SVG 0 CJK、无 TODO/FIXME/lorem/TBD、无 Hugo shortcode、无他站游戏名/域名；3 篇既有页仅 related 各 +1 行。
- **编造检测**：引文对 12-23 抓取原件逐条命中（见 QA 记录）；帽数 29 标 fan DB + `[Unconfirmed]`；5 tokens/spin、2/6 扇区、Shift 2、不重复、`$10.00`、完成后退 tokens 全部标 `[Community]`；Xmodhub 的 15+/locker codes 只作冲突记录；回溯解锁、Xbox 列表、未弹出原因标 `[Unconfirmed]`；未编造开发者/玩家引述与数值。
- **写作规格**：title 50、description 159、md H1=1（线上 H1=1）、首段 52 词、lint 1,324 词（≤1,500）、H2 10 / H3 6。
- **非文字元素**：原创 SVG（线上 200 `image/svg+xml` 8,379 bytes，XML 校验通过）+ 4 张有列头带来源的表（8/3/4/4 行数据）；无竞品截图、无 AI 假游戏画面。
- **来源**：16 条 = Official 4 + Community 11 + Editorial 1，≥2 独立来源且 ≥1 官方；全部实测可达（TposeGaming 经 WebFetch）。
- **基建**：build exit 0（99/99）；deploy exit 0；线上新页 200、H1=1、title/desc 命中、SVG 200、sitemap 94 条含新 slug、`/guides` 列出、3 篇回填生效；`seo-check --live` exit 0 ERROR 0 / WARN 81；`check-ad-slots --live` exit 0；GA id 存在、dashboard 已注册。
- **一致性**：与 spin-wheel / character-customization / achievements / achievements-not-unlocking / update-1-2 / money 六页互链并划界；未声称官方已给出帽数/赔率/回溯发放。

## 8. 备注 / 需主 Agent 或人工处理

- **待主 Agent 提交**：`shiftatmidnightwiki/content/guides/hat-hunter-achievement-guide.md`（新）、`shiftatmidnightwiki/public/images/hat-hunter-achievement-guide-flow.svg`（新；`git check-ignore` 未命中，但按惯例 `git add -f public/...` 更稳）、`shiftatmidnightwiki/content/guides/spin-wheel-guide.md`（related +1）、`character-customization-guide.md`（related +1）、`achievements-guide.md`（related +1）、`logs/expand-shiftatmidnightwiki-2026-12-23.md`、`logs/qa-expand-shiftatmidnightwiki-2026-12-23.md`、`logs/seo-fix-shiftatmidnightwiki.md`（脚本 `--report` 覆盖生成）、`logs/deploy-log.jsonl`（部署脚本自动追加 2 行）。
- **建议的既有页事实校准（本轮未改正文，只回填 related）**：`achievements-guide.md`（updated 2026-11-09）仍写 `exactly ten Steam achievements` 且描述「10 个」，`character-customization-guide.md`（2026-11-28）仍写帽数/解锁方式「official count 未发布、社区 locker codes 不采信」——两者均早于 Update 1.2；官方 1.2 已新增第 11 条 `ACH_HAT_HUNTER`（描述 `Collect all hats with the wheel spin`），Steam 统计页今日 11 条、0.1%，fan DB 列 29 帽。建议主 Agent 下一轮安排小校准（或在 `achievements-guide` 补 Hat Hunter 一节 / 改标题描述为 11 条），本轮为保持改动最小未动正文。
- **部署**：两次部署均 exit 0（初版与终版；终版补 Disguise 来源 + Spin Wheel 引号校准），生产 alias 无法由 `vercel inspect` 读取（3 次「未知」），已按内容级验证（title / description / H1=1 / 精确引文 / SVG 200 / sitemap 94 条 / 3 篇回填线上生效）确认生产域为新页。
- **网络限制**：Reddit 仍不可达；TposeGaming 对 curl 返回 403（WebFetch 可读）；GamesRef 403 未取正文（未引用其数据）；`store.steampowered.com/appreviews` 未用，评测改抓 `steamcommunity.com/app/3722330/reviews/?browsefilter=mostrecent`（10 条，仅作背景）。
- **未触碰**：未改 `lib/seo-config.ts`、`lib/adsterra-zones.ts`、广告组件、其他站点、`keyword-results/*`、`CANDIDATE-POOL.md`、`logs/expand-daily.json`、`STATS-游戏站点统计.md`、`build-history.json`、`logs/qa-report.md`；未 git add / commit / push（按任务要求由 coordinator 统一提交）。
