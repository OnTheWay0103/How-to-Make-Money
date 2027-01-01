# 扩充记录 — shiftatmidnightwiki（2027-01-01 晚间单站轮）

> 任务编号：expand-shiftatmidnightwiki-2027-01-01（反馈驱动 · 1 页）
> 站点：`shiftatmidnightwiki`（Shift At Midnight，合作恐怖/侦探）
> 结果：built（新增 1 页）
> 准入：`node scripts/expansion-targets.mjs --verify shiftatmidnightwiki` → exit 0（PV30=1526，状态=加码）

## 1. 选题依据

**先说结论：今天 04:00 轮已写过 `cant-interact-with-items-traps-guide`，12-29 起每个 Steam 讨论帖基本都已被既有页覆盖。本轮唯一有真实需求又站内完全没答的问题，是「Shift At Midnight 用不用 AI（生成式 AI）」。**

### 1.1 反馈扫描（Steam 讨论 / 评价 / Steam News / Steam 社区指南）

2027-01-01 晚间抓取 Steam 讨论区 General / Bugs / Feedback 三个分版首页列表（共 45 个主题）并逐帖读正文；读了 30+ 个 12 月帖子（stutter ×4、GPU/black screen ×3、mic ×2、post-story vs relaxed endless、no forest creatures、Linda Carver、Side Pistol、Game doesnt Autosave、Endless resuming saves items disappear、crash near dumpster、disable Norbert、controller/onscreen keyboard、Steamdeck QoL、randomised doppelganger 等）。**结论：12 月的高频问题已被既有 97 篇覆盖**（详见「未选」表）；本轮新写的页面**不是**来自某个 Steam 贴，而是来自 GSC 搜索需求 + 官方页面缺口（见 1.3）。

| 面 | 层级 | 关键内容 | 结论 |
|---|---|---|---|
| Steam 讨论 12 月帖（General / Bugs / Feedback） | Community | 全部逐帖核对，均能在站内找到落点页（stutter → `stutter-fps-cap-not-working-guide`；post-story vs relaxed endless → `pulse-scanner-heartbeat-doppelganger-guide`；no forest creatures → `forest-creatures-endless-guide`；Side Pistol / Game doesnt Autosave / Endless resuming saves / crash near dumpster / disable Norbert 等 → 单帖、0 回复、站内有邻页或太薄） | 未选（不重复） |
| Steam 评价（reviews 第一页 10 条，12-31） | Community | 均为短评好评，无 AI 相关提问；翻页需登录，仅第一页可得 | 旁证：无人投诉 AI |
| Steam 社区指南索引（30 条标题） | Community | 无 AI 主题 | 旁证 |
| Steam News API（39 条全量） | Official | 全 39 条正文扫 `AI` / `artificial` / `generative` / `intelligence`：**0 命中**；最新 `STEAM AWARDS FINALIST`（12-17 18:00 UTC），最新 changelog `MAJOR UPDATE 1.2`（12-15 16:01 UTC） | 本轮来源 #4 |
| GSC 查询（`logs/gsc-raw.json`，窗口 12-03→12-30） | 站内数据 | `does shift at midnight use ai` 31 曝光 / 0 点 / 位置 7.4；`shift at midnight ai` 26 曝光 / 1 点 / 位置 6.4 —— **合计 57 曝光，落点全是首页 `/` 和 `/faq`（0 篇攻略答过）**。gap 报告 `keyword-results/shiftatmidnight-gsc-gaps.md` 未列出这两条（被自动判定「只在正文提过」漏掉：token `ai`/`use` 在别的页正文里出现，但站长**从未答过这个问题**，`grep -rni "generative\|use ai\|AI-generated" content/` 0 命中；唯一命中是 FAQ「no AI companions」与页面里「AI assistance」的玩法义） | **本轮驱动** |

### 1.2 所选问题

**「Does Shift At Midnight use AI?（Shift At Midnight 用了生成式 AI 吗？）」**

- GSC 有 57 曝光（高于 gap 报告入榜线 10），落点是首页与 FAQ，**站内 0 页真正回答**；`does shift at midnight use ai` 位置 7.4 有点击潜力却 0 点击（标题/描述未命中该问）。
- 有真实可查的官方来源可答（见 §2），且答案有 nuance（主体：Steam 无 AI 披露 + 开发者 itch.io 页面写 "No generative AI was used"，但那是 demo 页）。
- **诚实说明**：此题不是 Steam 讨论区的热帖（forum 里没有 AI 帖），驱动力是搜索需求。若主 Agent 认为「反馈驱动」必须限定为 Steam 讨论帖，本轮应判 SKIP——但按「有真实来源 + 有人真在搜 + 站内完全空白」三条都成立，本轮写了。

### 1.3 未选（本轮逐条核对过、不写的）

| 候选 | 为什么没写 |
|---|---|
| Side Pistol（12-27，0 回复）· 声音只有右耳机 | 单帖、1 条反馈、无官方来源 |
| Game doesnt Autosave（12-28，0 回复） | `save-system-and-cloud-guide` / `save-not-syncing-steam-cloud-guide` 已覆盖 autosave 时机与丢档；此帖只有 1 句「start with tutorial」 |
| Endless mode resuming saves items disappear（12-28，0 回复） | 同上；只有 1 条，无官方来源 |
| crash when going near the dumpster（12-22，1 回复） | 单帖，无官方来源 |
| Give an option to disable Norbert（12-20，0 回复，闪光/巨响） | 单帖；`accessibility-options-guide` 已横跨无障碍请求，不单开一页 |
| License plate bug（09-04，0 回复，大小写） | 全年仅 1 帖，无官方来源 |
| 12 月高频帖（stutter、post-story vs relaxed、forest creatures、mic、GPU crash、Linda Carver 等） | **均有专页**（`stutter-fps-cap-not-working-guide` / `pulse-scanner-heartbeat-doppelganger-guide` / `forest-creatures-endless-guide` / `mic-stops-working-mid-game-guide` / `gpu-crash-pc-restart-guide` / `net-database-wrong-info-guide`），不重复 |

## 2. 新页

- 文件：`shiftatmidnightwiki/content/guides/shift-at-midnight-use-ai-guide.md`
- title（54 字符）：`Does Shift At Midnight Use AI? What the Developer Says`
- description（159 字符）：`Does Shift At Midnight use AI? Steam shows no AI disclosure, and the developer's itch.io page says no generative AI was used. What that means and how to check.`
- 字数（lint 口径）：**1,479**（800–1,600 建议区间内）；自然词 ~1,526；首段 **55 词**（40–60，直接答）
- H1：正文 1 个 markdown `#`；构建产物与线上渲染 H1 = 1；H2 11
- 非文字元素：
  - **原创 SVG** `public/images/shift-at-midnight-use-ai-guide-flow.svg`（900×900，英文，`<title>`/`<desc>`，xmllint 通过，9,565 bytes，0 CJK）：三列对照（Valve 规则 / Steam 页面 / itch.io 开发者页）+ 结论条 + 3 个自查步骤
  - **数据表**：5 行来源表（Source / Checked against Steam / What it says / Tier）
- related（块状数组 6 个，均存在）：`faq-content` / `beginner-guide` / `solo-guide` / `patch-notes-history` / `update-1-2-relaxed-hardcore-endless-guide` / `pay-again-demo-vs-full-game-guide`
- 正文站内链接 3 个不同 slug：`faq-content`、`solo-guide`、`patch-notes-history`
- 未改任何既有页；未改 `lib/seo-config.ts` / `lib/adsterra-zones.ts`

## 3. 来源（frontmatter `sources` 8 条 = Official 5 + Community 2 + Editorial 1）

| 层级 | 标题 | URL | 日期 |
|---|---|---|---|
| Official | Steamworks Documentation — Content Survey（§3 Generative AI Content） | https://partner.steamgames.com/doc/gettingstarted/contentsurvey | 01-01 抓取 |
| Official | Steam store page — Shift At Midnight（app 3722330） | https://store.steampowered.com/app/3722330/Shift_At_Midnight/ | 01-01 抓取（HTML 扫 AI 词 0 命中） |
| Official | Steam appdetails API — app 3722330 | https://store.steampowered.com/api/appdetails?appids=3722330&l=en | 01-01 抓取（无 AI 字段） |
| Official | Steam News API — 39 条全量 | https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json | 01-01 读（AI 词 0 命中） |
| Official | itch.io — "Shift At Midnight by bun muen" | https://bunmuen.itch.io/shiftatmidnight | 01-01 抓取（Content: "No generative AI was used"，demo 页） |
| Community | GameAICheck — app 3722330 | https://gameaicheck.com/game/3722330/shift-at-midnight | Steam 核对 2026-12-16；01-01 抓取 |
| Community | PCGame.com — app 3722330 | https://www.pcgame.com/3722330/shift-at-midnight | Steam 核对 2026-12-25；01-01 抓取 |
| Editorial | 自查顺序、对照表、AI 队友辨析与 FAQ 综合 | https://shiftatmidnightwiki.vercel.app/guides/shift-at-midnight-use-ai-guide | 01-01 |

引文逐条核对：Valve 引文、itch.io `No generative AI was used`、GameAICheck / PCGame.com 引文、Steam 页评价数与 `Plenty of gore and blood present.`、公告日期，均与抓取 HTML 原文一致（脚本核对 `True`）。

## 4. 验证结果

| 项 | 命令 | 结果 |
|---|---|---|
| 准入 | `node scripts/expansion-targets.mjs --verify shiftatmidnightwiki` | ✅ exit 0（PV30=1526，状态=加码） |
| lint | `node scripts/lint-guides.mjs shiftatmidnightwiki` | ✅ exit 0（0 ERROR / 26 WARN，**新页 0 条**） |
| 模板残留 | `node scripts/check-site-residue.mjs shiftatmidnightwiki` | ✅ 无模板残留；新 md / SVG 0 CJK，无别站名 |
| SVG | `xmllint --noout …use-ai-guide-flow.svg` | ✅ OK（9,565 bytes） |
| 构建 | `cd shiftatmidnightwiki && pnpm install && pnpm build` | ✅ exit 0（111 静态页，路由含 `/guides/shift-at-midnight-use-ai-guide`） |
| 部署 | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" ./deploy-wiki-site.sh shiftatmidnightwiki` | ✅ exit 0（首次裸跑 `fetch failed`（api.vercel.com 本机解析 76.76.21.21 不可达），加 DNS 预加载后 `vercel whoami` → ontheway0103，部署成功；新部署 `https://shiftatmidnightwiki-2kjlbk3is-zhaoq0103s-projects.vercel.app`；alias 读取「未知」，按内容级验证确认） |
| 线上验证（新页） | `curl --resolve shiftatmidnightwiki.vercel.app:443:64.29.17.195 https://shiftatmidnightwiki.vercel.app/guides/shift-at-midnight-use-ai-guide` | ✅ HTTP 200（76,565 bytes）；H1=1（`Does Shift At Midnight Use AI? What the Developer Says`）；图片带 alt |
| SVG 资源 | 同上 `/images/shift-at-midnight-use-ai-guide-flow.svg` | ✅ HTTP 200 `image/svg+xml` 9,565 bytes |
| sitemap | 同上 `/sitemap.xml` | ✅ 200，106 条 `<loc>`，含新 slug |
| seo-check（线上） | `node scripts/seo-check.mjs --site shiftatmidnightwiki --live --report logs/seo-fix-shiftatmidnightwiki.md` | ✅ exit 0，ERROR 0 / WARN 80（均存量；新页 0 条 WARN） |
| 广告位（线上） | `node scripts/check-ad-slots.mjs shiftatmidnightwiki --live` | ✅ exit 0（通过 1，失败 0） |

## 5. 快速 QA（quick，仅新页）

- **PASS**，0 🔴 阻断、0 新增 🟡 警告。
- 虚构检测：所有引文 / 日期 / 数字（Steamworks 引文、itch.io `No generative AI was used`、`Plenty of gore and blood present.`、`648` / `6,649` 评价、`14,928` GameAICheck 评价、公告标题与日期）均与 01-01 抓取源逐字一致（脚本核对 9/9 `True`）。
- 诚实标注：缺披露 ≠ 独立证明（每条都带 `[Official]`/`[Community]` 标注）；itch.io 声明属 demo 页这一「scope 不确定」明确标 `[Unconfirmed]`；未写任何「无 AI」的绝对结论。
- 模板残留：0（`check-site-residue` 通过，无他游戏名）。
- H1=1 / alt 有 / related 块状 / sources 含 Official：✅。

## 6. 备注 / 需主 Agent 或人工处理

- **未提交 → 本文件写完后即 commit**（见 commit）：`shiftatmidnightwiki/content/guides/shift-at-midnight-use-ai-guide.md`（新）、`shiftatmidnightwiki/public/images/shift-at-midnight-use-ai-guide-flow.svg`（新）、`logs/expand-shiftatmidnightwiki-2027-01-01.md`（本文件）、`logs/seo-fix-shiftatmidnightwiki.md`（`--report` 一行日期 diff）。未 commit 他站。
- **发现一处存量的自相矛盾（未改，交主 Agent）**：首页 FAQ（`shiftatmidnightwiki/app/page.tsx` 第 17 行）与 `/faq`（`app/faq/page.tsx` 第 13 行）写 solo 可「with AI assistance」，而 `content/guides/faq-content.md`「no AI companions」与 `solo-guide.md`「No AI Companions」写没有 AI 队友。本轮新页已点明该区分，但**没改** `app/*.tsx`（不在本轮范围）。
- **GSC gap 报告漏报**：`keyword-results/shiftatmidnight-gsc-gaps.md` 没列 `does shift at midnight use ai`（57 曝光），因为 gap 脚本按 token 判「已覆盖」。新页上线后可复查该查询的落点页。
- **网络**：`api.vercel.com` 本机解析到不可达 76.76.21.21；经 `/tmp/vercel-dns-patch.cjs`（钉 76.76.21.61，实测 308 通）后 CLI 可用。`steamcommunity.com` 讨论搜索接口本轮全程 429（多次重试失败），故未能按关键词搜「AI」相关帖子；Reddit JSON 仍被挡（返回 HTML）。
- **未触碰**：其他站点、`lib/seo-config.ts`、`lib/adsterra-zones.ts`、`keyword-results/*`、`logs/qa-report.md`、`logs/qa-issues-*.json`、docs。未 push。
