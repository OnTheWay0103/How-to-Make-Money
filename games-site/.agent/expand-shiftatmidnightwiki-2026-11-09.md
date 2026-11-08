# EXPAND-2026-11-09 — shiftatmidnightwiki

- 状态：**SKIP（新页）+ 2 页事实修正并部署**（主 Agent 复核后追加指令，见 §9）
- 站点：`shiftatmidnightwiki`（Shift At Midnight，Steam appid 3722330，PV30=1238，lifeStatus=加码）
- 前置校验：`node scripts/expansion-targets.mjs --verify shiftatmidnightwiki` → **exit 0**
- 站内现状：45 篇攻略，最近 10 天每天 +1 篇（10-28 起连续），已产出的最后三篇为 `bug-fixes-stuck-items-softlocks`（11-07）、`mods-guide`（11-07）、`calendar-killer-guide`（11-06）
- 结论：本轮候选**全部**不满足「真实反馈 + 具体 + 站内未覆盖 + 不编造」四条件，按任务规则**宁缺毋滥，不写**。跳过理由已写入 `.agent/expand-daily.json` → `skips[]`。

---

## 1. 采集面与可达性（如实记录）

| 通道 | 状态 | 证据 |
|---|---|---|
| `api.steampowered.com/ISteamNews/GetNewsForApp`（appid 3722330） | ✅ 可达 | HTTP 200，**36 条公告**全文；最新补丁仍为 **2026-09-01「30 NEW CUSTOMERS + MORE」**，其后只有 10-26 CRACK bundle 合集包、11-01 Steam Scream 促销、11-02 Horror Game Awards 三条**非玩法**公告 → 无 9 月以来新机制可供作事实锚点 |
| `store.steampowered.com` store HTML / `/api/appdetails` | ❌ 超时 | curl exit 28，0 B |
| `steamcommunity.com`（讨论区） | ❌ 不可达 | `--resolve` 仍 HTTP 000 / ECONNRESET；WebFetch ECONNRESET |
| Steam 评测文本 API | ❌ 302 | 带 UA / 年龄 Cookie / Referer / `cc=us` / 换 CDN IP 全部 302 回商店首页 → 逐条评测原文拿不到 |
| `www.reddit.com` / `old.reddit.com` / `api.reddit.com` | ❌ | 登录墙 / `Blocked` / WebFetch 无法抓取；多个 Redlib 镜像 000 |
| 竞对/社区站（shiftatmidnight.wiki、shiftatmidnightonline.com、nichegameguides、ntgame、tposegaming、gamerblurb、shiftatmidnight.blog、thegamer） | ✅ 可读 | 但按 `docs/STRATEGY-内容生产.md` 第三节，**竞对正文不作事实来源**，只能用于判定「哪些问题被多个独立站点单独成篇」= 频率信号 |

**采集后果**：拿不到任何一条可引用的玩家原帖，频率只能用「多个独立社区站为同一问题各自成篇」间接推断。这本身不构成跳过理由（此前多轮也如此），但把可写的题材压到了「官方有原文」或「多站口径一致」两类。

## 2. 查重（45 篇全量 grep，任务强制项）

对候选主题逐个在 `shiftatmidnightwiki/content/guides/` 全目录 grep（`rtk proxy grep -ril`，规避 rtk hook 对 `grep -h` 的改写）：

| 候选主题 | grep 命令要点 | 命中 |
|---|---|---|
| cheat / promo / redeem code | `cheat code\|redeem\|promo code\|roblox code` | **0 命中**（未覆盖） |
| cheat（单字） | `cheat` | 仅 `mods-guide.md` 1 篇 |
| `networkissues` / beta branch | `networkissues\|network-issues\|Game Versions` | **6 篇已有**：`patch-notes-history`（含完整 opt-in 步骤）、`faq-content`、`endless-mode-guide`、`after-night-13-guide`、`pc-performance-guide`、`gas-pump-guide` |
| security camera | `security camera` | **6 篇已旁提**：`gas-pump`、`shop-rating-cleaning-guide`、`rakes`、`traps`、`bug-fixes`、`after-night-13` |
| patience | `patience` | **6 篇已旁提**：`gas-pump`、`speedrun`、`rakes`、`stealth`、`traps`、`doppelganger` |
| anomaly lens | `anomaly` | 4 篇已提：`speedrun`、`norbert-the-gnome-guide`、`all-doppelgangers-list`、`enemy-bestiary` |
| second gun | `second gun\|two guns\|another gun` | 正文 **0**，仅出现在 `rakes` / `after-night-13` / `gas-pump` 的 **sources 块**引用里 |
| how long / 时长 | `how long` | 4 篇已提（`dentist`、`faq-content`、`endless-mode-guide`、`after-night-13`） |
| 具名顾客 | `full list of customers` | 0 命中；但 `all-doppelgangers-list` 已有具名档一节（Net Pongsak / Elena Park / Rudnick Wex / Lisa Cannon / Anita Varma） |
| 顾客专页 slug | `ls \| grep -i "customer\|code"` | **无 customer-* 页、无 code 页** |

## 3. 候选逐条否决

| # | 候选 | 频率信号 | 未覆盖？ | 不编造？ | 否决理由 |
|---|---|---|---|---|---|
| 1 | 顾客耐心表 / 为什么客人走了 | 社区站单独成篇 + 玩家常问 | 部分（6 篇旁提，无专页） | **❌** | **来源直接冲突**：`shiftatmidnight.wiki` 称 Story Mode 全程有耐心上限；`shiftatmidnight.blog` 与 `nichegameguides` 称 Story Mode 除 Shift 13 外无限耐心。官方只有两句 —— 2026-07-29「Removed patience in ENDLESS MODE / POST-STORY MODE」、2026-09-01「Re-enabled patience for ENDLESS MODE」，**对 Story Mode 一字未提**。中心命题无法裁决，写出来大概率是错的 |
| 2 | 安全摄像头 | 官方公告提及 + 竞对成篇 | 6 篇旁提 | **❌** | 官方全部可用事实只有一句「Added Security Cameras in ENDLESS MODE. These can be viewed on the computer and let you keep an eye on anything that might emerge from the forest.」（2026-09-01）。竞对页自行补出监视器位置与按键，并把 Emotoscope 写成 Emotion Detector，与官方口径互斥 → 唯一可用事实不足 200 词，扩到 1,200 必然注水 |
| 3 | Cheat codes / steam code / xbox code | Google Suggest 5 条（关键词报告唯一 🔴 成组缺口） | ✅ 0 命中 | ✅ | **频率不成立**：账号近四周 GSC 32 条候选里 **code 类 0 条**（0 曝光）；答案本身是「没有作弊码」，唯一的真 code = 官方 beta 分支访问码 `networkissues`，而这码已在 **6 篇**里写过（`patch-notes-history` 甚至有完整步骤）→ 新页=换标题重复，自噬 |
| 4 | 第二把枪（官方 2026-07-29 新增） | 无 suggest、无 GSC | ✅ 正文 0 解释 | ✅ | 官方原文只有一句「A second gun can be purchased in the store to use during regular store hours」，价格/购买入口/是否联机共享/与第一把枪差异全部无来源 → 一句话撑不起独立页 |
| 5 | Anomaly Lens 专页 | 竞对面向回归玩家提及 | 4 篇旁提 | **❌** | 官方 36 条公告 grep `anomaly` / `lens` = **0 命中** → 连「它是不是官方机制」都无官方源，按规则不写 |
| 6 | 具名顾客/角色（**GSC 最大需求簇**） | **GSC 实测**：Trey Banks 38+19、antler guy 34、Frank Park 22+19、Dia Nuur 15+13、Crystal Compton 14、Oswald Snoot 12+10、Jin Seo 11、Mateo 10，四周合计 ≈250 曝光 | ✅ 站内具名档（Net Pongsak 等 5 人）与这批名字**不重合** | **❌** | 事实只能来自竞对正文（shiftatmidnight.wiki 的 customers 页、thegamer 的 tells 列表），按规则竞对正文不作事实来源；GSC 只证明有人这么搜，不证明游戏里有什么。写=编造 |
| 7 | Xbox / Game Pass 平台总览页 | GSC 有 xbox 类查询，站内无 Xbox 页 | ✅ | ✅ | 与 `keyword-results/shiftatmidnight.md` 结论冲突：**「Info/发售平台 108 词 —— 不建议单独建页」**；且内容会与 `multiplayer-faq`（跨平台池）、`pc-performance`（排错）、`controller-support-steam-deck`、`save-system-and-cloud` 四页 ≈70% 重复 → 自噬 |
| 8 | 游戏时长 / How Long to Beat | suggest 有「game length」 | 4 篇已提 | **❌** | 无可核验的小时数来源（Steam 评测 API 不可达、Metacritic 仅 2 篇评测且未给时长），写=估数 |
| 9 | 成就重写（Steam 10 个具名成就 + 全球解锁率） | suggest「achievement guide / trophy guide」 | ⚠️ 已有 `achievements-guide` | ✅ | 属**改写既有页**，不是新页；见 §7 缺陷 a |

## 4. 为什么 GSC 最大需求簇（具名顾客，≈250 曝光）也不能写

`keyword-results/shiftatmidnight-gsc-gaps.md` 已把 32 条候选**全部判为「观察」**，明确结论是「共 32 条候选，其中**该写 0 条**」，并自带警示：「GSC query 只证明有人这么搜，不证明游戏里有这个东西」。同时该报告的「只缺小节」表给出的正确动作是**在落点页补一节**，不是新开页。

也就是说：站内分析员对这批词的结论与我本轮重判一致 —— **需求真实但事实不可核验**。本轮没有推翻该结论的新证据，故不写。

## 5. 决策依据（规则条文）

- 任务指令：无候选同时满足「真实反馈 + 具体 + 未覆盖 + 不编造」→ **MUST NOT 写**，记 `skips[]` 并回报。
- `docs/agents/04-Profile-建站协调员.md`：不得编造数值/版本号；`[Unconfirmed]` 只能用于「有来源但未确认」，不能用于「无来源凭空写」。
- `docs/STRATEGY-内容生产.md` §3：竞对正文、搜索建议不作事实来源。
- `docs/STRATEGY-生命周期与止损.md`：需求/竞争之外还有一条 —— 扩词只认 `expansion-targets.mjs --verify` exit 0（本站已 exit 0，**资格不是跳过原因**，题材才是）。

## 6. 复检触发条件（带失效期，避免天天重复跳过）

满足任一条即重评，下一次自动重试不早于 **2026-11-10**：

1. **Steam 评测 API 或 Reddit 恢复可达**（拿到逐条玩家原帖）→ 重评「具名顾客」与「耐心表」两类；
2. **官方发布 2026-09-01 之后的玩法补丁** → 按新机制重评（当前 36 条公告里最新玩法补丁仍是 2026-09-01）；
3. **耐心口径出现 ≥2 个独立非竞对来源且互相一致** → 可写耐心页（当前 3 站口径互斥，1 支持 Story Mode 有耐心、2 支持无限耐心）；
4. 若主 Agent 裁定允许用竞对正文作**线索**并逐条标注 `[Community]`，则「具名顾客」可写 —— 但需主 Agent 明确放宽 §3，本轮不擅自放宽。

## 7. 边界外发现（**本轮未改动**，交主 Agent 裁定）

两处为既有页面的**事实缺陷**。发现时不属于本轮扩充范围，未做修改；主 Agent 复核后已下令直接修正，**已于同日执行并部署，见 §9**：

- **a) `achievements-guide.md` 结论已过时 / 属假阴性**：页面写「the official achievement list is not yet reliably documented in public sources」，正文明说「If they exist」并用「goal type」占位。但 Steam 公开 **10 个具名成就**且全球解锁率可查。本轮实测 `ISteamUserStats/GetGlobalAchievementPercentagesForApp/v2/?gameid=3722330` → HTTP 200，返回 10 条：

  | 内部 ID | 全球解锁率 |
  |---|---:|
  | ACH_FIRST_BLOOD | 96.6% |
  | ACH_STILL_BREATHING | 93.3% |
  | ACH_SILENCED | 89.2% |
  | ACH_FREED | 79.4% |
  | ACH_RELENTLESS | 45.0% |
  | ACH_LAST_PERFORMANCE | 44.2% |
  | ACH_GRAVE_DECISION | 35.1% |
  | ACH_LOCKED_AND_LOADED | 20.6% |
  | ACH_TRUE_ENDING | 15.7% |
  | ACH_EMPTY_HOME | 11.0% |

  即 First Blood / Still Breathing / Silenced / Freed / Relentless / Last Performance / Grave Decision / Locked And Loaded / True Ending / Empty Home 十项。该页 `updated: 2026-11-04`，近期更新过但结论未改 → **不是「无来源」，是站内已有页主动否定了可查的官方数据**。
- **b) `multiplayer-faq-guide.md` 把官方事实降级为传闻**：页面写 6 人上限是「community-documented / reportedly」，而官方 2026-07-23 公告原文是「When creating a lobby, you can now select a max player count of 6 players.」；同页 `sources` 的 Community 层也把「the July 2026 patch that lets Steam lobby hosts raise the cap toward 6 players」写成社区来源。另外该页「Fixing Failed to Join Session」表是 join 类查询的落点，却**未收录**官方 `networkissues` beta 分支（官方 2026-07-22「CAN'T JOIN A LOBBY?」公告给出的正是这个修法）。
- **c) 交叉引用**：`endless-mode-guide`、`after-night-13-guide`、`gas-pump-guide` 都正确区分了「`networkissues` 是联机修复分支，不是 Endless beta」——说明口径在站内已一致，只有 `multiplayer-faq-guide` 这一篇落后。

## 8. 本轮改动清单

| 文件 | 动作 |
|---|---|
| `.agent/expand-shiftatmidnightwiki-2026-11-09.md` | 新建（本文件） |
| `.agent/expand-daily.json` | `skips[]` 追加一条 |
| `.agent/deploy-log.jsonl` | 追加本次部署记录 |
| `content/guides/achievements-guide.md` | **重写**（§9） |
| `content/guides/multiplayer-faq-guide.md` | **修正 6 人上限与 join 排查表**（§9） |
| 其他页面 / `lib/` / 广告 / GA / 其他站点 | **零改动** |

未执行：新增页（本轮 SKIP）。未执行 git commit（按指令，主 Agent 负责提交）。

---

## 9. 追加执行 — 两页事实修正（主 Agent 2026-11-09 复核后指令）

主 Agent 裁定：§7 发现的两个既有页缺陷直接修掉，只改这两页、不新增页。已全部执行并部署。

### 9.1 `achievements-guide.md`（重写）

| 项 | 结果 |
|---|---|
| 数据源 | `ISteamUserStats/GetGlobalAchievementPercentagesForApp/v2/?gameid=3722330`，**2026-11-09 实测 HTTP 200，返回 exactly 10 条** |
| 成就表 | 10 行，列 = 名次 / 成就名 / Steam key（`ACH_*`）/ 全球解锁率 / 官方解锁条件。解锁率 First Blood 96.6 → Empty Home 11.0，全部为 API 原值 |
| 解锁条件口径 | 9 行写 **"Not published"**；只有 Locked And Loaded 写"**Partly published**"，依据官方 2026-09-01 公告原文「Added Chainsaw as a purchasable melee weapon - now required for the LOCKED AND LOADED achievement」。**未按成就名猜任何条件** |
| 新增内容 | API 口径说明、解锁率该怎么读（含"低解锁率≠难"）、纯按解锁率的难度分档、复玩前先查自己 profile、7 步 100% 路线、Xbox 未核验声明、FAQ 6 条、"本页不声称什么"5 条 |
| 正文 | **1,600 词**（lint 上限 1,600，未越界；口径 ≥1,200 已满足） |
| title | 55 字符（`Shift At Midnight Achievements: All 10 and Unlock Rates`） |
| description | 159 字符 |
| H1 | 1 个（markdown `#`，渲染时被 `ReactMarkdown` 去掉首个标题行，线上 H1 由 layout 出，实测 1） |
| 站内链接 | 7 条（chainsaw / weapons / story-walkthrough / endings / bug-fixes / save） |
| frontmatter | `version 1.0→2.0`、`updated 2026-11-04→2026-11-09`、`related` 块状数组 6 项（新增 chainsaw-guide / save-system-and-cloud-guide / bug-fixes-stuck-items-softlocks）、`sources` 三条三层（2 Official 带 URL+日期 + 1 Editorial） |

### 9.2 `multiplayer-faq-guide.md`（修正）

| 项 | 改前 | 改后 |
|---|---|---|
| 6 人上限 | 「community-documented / reportedly lets the Steam lobby host raise the cap toward 6」「possible but unofficial」 | 官方 2026-07-23 公告原文直引 **「When creating a lobby, you can now select a max player count of 6 players.」** + 同帖警告「designed and has always been marketed around a maximum of 3 players」「outside of the way the game is designed」「not recommended for your first playthrough」→ 结论改成「6 是官方大厅设置，3 是设计上限」 |
| join 排查表 | 4 行，无官方修法；「Joint fails at 6-player cap → Drop back to 3；cap change is community-reported and unstable」 | 6 行，新增「官方 `networkissues` beta 分支」与「混合 build」两行；6 人行的表述改为官方口径 |
| 新增小节 | — | **「The official network-issues beta branch」**：Properties → Game Versions & Betas → 访问码 `networkissues` → 选 `network-issues-patch` → 全队同做，并注明 Steam-only、不是 Endless beta、build 必须一致 |
| 快速答案表 | 「6 possible on Steam via a community-reported patch」 | 「the lobby menu officially allows 6 (not recommended above 3)」 |
| sources | Community 层把 6 人补丁列为社区来源 | 新增 2 条 **Official（各带 URL + 2026-11-09 抓取日）**；Community 层收缩为「跨平台池划分 + 其余 join 症状」 |
| frontmatter | `version 1.0`、`updated 2026-08-25`、description 197 字符 | `version 1.1`、`updated 2026-11-09`、description **149 字符** |
| 其他 | — | 补 1 个 markdown H1（渲染时被去掉，线上 H1 仍为 1）；`related` 增 `patch-notes-history` |

### 9.3 验收（全部实测）

| 检查 | 结果 |
|---|---|
| `node scripts/lint-guides.mjs shiftatmidnightwiki --changed` | **exit 0**（2 篇，全部通过） |
| `node scripts/check-site-residue.mjs shiftatmidnightwiki` | **exit 0**（无模板残留） |
| `node scripts/check-ad-slots.mjs shiftatmidnightwiki` | **exit 0**（通过 1 / 失败 0） |
| `node scripts/seo-check.mjs --site shiftatmidnightwiki --live`（部署前） | **exit 0**（ERROR 0 / WARN 88） |
| `node scripts/seo-check.mjs --site shiftatmidnightwiki --live`（部署后复跑） | **exit 0**（ERROR 0 / **WARN 87**，两页已无 desc 超长告警） |
| `pnpm install --prefer-offline` | exit 0（Already up to date） |
| `pnpm build` | **exit 0**，`/guides/achievements-guide` 与 `/guides/multiplayer-faq-guide` 均在 prerender 列表 |
| `vercel --prod --yes` | **exit 0**，deployment `shiftatmidnightwiki-ap9g2n6wl-zhaoq0103s-projects.vercel.app` |

### 9.4 线上验证（`dig @1.1.1.1` 取 216.198.79.195 + `curl --resolve`）

| 页面 | HTTP | H1 | canonical | 广告容器 | 新文本命中 |
|---|---:|---:|---|---:|---|
| `/guides/achievements-guide` | **200** | **1** | 自指 `/guides/achievements-guide` | **2** | `96.6`×3、`ACH_FIRST_BLOOD`×3、`Empty Home`×6、`not published`×2、API URL×2 |
| `/guides/multiplayer-faq-guide` | **200** | **1** | 自指 `/guides/multiplayer-faq-guide` | **2** | `you can now select a max player count of 6 players`×4、`networkissues`×6、`network-issues-patch`×6、`Game Versions & Betas`×1 |

sitemap.xml 53 条，两个 slug 各命中 1 次。

### 9.5 边界

- 未改其他页面、未动广告位/GA 配置、未改 `lib/`。
- 未 commit（工作区状态 `1e5f267` + uncommitted，`.agent/deploy-log.jsonl` 的 `commit` 字段即按此记）。
- 遗留：`achievements-guide` 的 Steam 成就显示名是主 Agent 指令给定值，本轮未从 Steam 商店页二次核对（商店页 appdetails 本机仍超时）；API 只返回 `ACH_*` 内部 key 与百分比。如需绝对严格，可下次商店页可达时补一次显示名对照。

### 9.6 主 Agent 追加（2026-11-09 04:35）

- 上条「遗留」已处理一半：用 WebSearch 交叉核对，10 个显示名在 Destructoid / GameRant / TheGamer 的成就指南中一致（`ACH_*` key 与显示名一一对应），但三家直连均被拦（HTTP 000 / Cloudflare 403），只能按搜索索引摘要引用。
- 已改 `sources`：新增 1 条 Community（Destructoid，注明 search-index excerpt、direct fetch blocked），并把正文「display names are the ones used on the Steam achievement page」改为「in-game names, corroborated by Destructoid/GameRant/TheGamer — names only, no conditions copied」。解锁条件仍全部 `Not published`（官方未发布），未从三方指南抄条件。
- 因新增来源段落超过 lint 1,600 词上限，已压缩措辞至不再触发 length WARN，`lint-guides --changed` exit 0（0 ERROR / 0 WARN）。
- 重新 `pnpm build` + `vercel --prod --yes`：deployment `shiftatmidnightwiki-ngwdprjhh-zhaoq0103s-projects.vercel.app`；线上 `/guides/achievements-guide` HTTP 200、H1=1、`Destructoid`×2、`Not published`×3、`ACH_FIRST_BLOOD`×4；`seo-check --live` / `check-ad-slots` / `check-site-residue` 全部 exit 0。
- 仍未核验：成就百分比在不同时刻会漂移（04:10 抓取 Grave Decision 35.1 / Locked And Loaded 20.6；04:30 复抓为 35.2 / 20.5）。页面保留首次抓取快照并已注明「rates drift」，不构成事实错误。
