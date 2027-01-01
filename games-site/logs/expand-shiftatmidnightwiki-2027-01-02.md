# 扩充记录 — shiftatmidnightwiki（2027-01-02 04:00 轮）

> 任务：反馈驱动 +1 篇（04:00 轮）
> 站点：`shiftatmidnightwiki`（Shift At Midnight，Steam appid 3722330，host: shiftatmidnightwiki.vercel.app）
> 结果：built（新增 1 页；站点 98 → 99 篇）
> 前置：`node scripts/expansion-targets.mjs --verify shiftatmidnightwiki` → `✅ shiftatmidnightwiki 在本轮可扩清单内：PV30=1510 状态=加码`（exit 0）

## 1. 选题依据（真实玩家反馈 + 官方系统清单）

**所选问题**：**「POST-STORY MODE 和 RELAXED ENDLESS 有什么区别：打完 13 夜后 save 变成 POST-STORY MODE，Update 1.2 又拆出 Relaxed Endless / Hardcore Endless —— 两者是不是一回事、该留哪个存档、会错过什么」**

- **高频 + 具体（Steam 讨论区，appid 3722330，2027-01-02 抓取）**：
  - 12-28 「Difference between POST-STORY MODE and RELAXED ENDLESS.」（1 回复）：OP「my save file became POST-STORY MODE... when I started a fresh new RELAXED ENDLESS save, it gave me some heartbeat detector, but it is not there on my POST-STORY MODE save... if the POST-STORY MODE and RELAXED ENDLESS have any differences? Mostly if there is some content that I will miss...」；12-31 回复「the main difference is Relaxed Endless drops the patience mechanic... everything like the emotion reader, is just random」。
  - 08-02 「Post story mode vs Endless」（1 回复）：「Dumb question but are these identical? Just want to check before starting a new save.」；回复「the difference is in post story mode, you are already established and basically nothing can touch you... In starting endless with a fresh fire, you are thrown into the chaos of more than half of the game mechanics already being unlocked from shift1」。
  - 11-05 「Post Story Mode not triggering after Night 13」（0 回复）：「After Night 13 the save should have switched to Post Story Mode. It didn't... Endless mode is unlocked. The save still isn't marked Post Story Mode.」
  - 07-28 「Is story post mode bugged?」（5 回复）：OP 问 post-story 后的事件与 log 错乱；开发者徽章回复「I have logged this for the team to check :]」。
- **system-inventory 路径**：官方 Update 1.2 公告（12-15）把 Endless 拆成 RELAXED ENDLESS（「Customer patience disabled. Quota disabled.」）与 HARDCORE ENDLESS（「Customer patience enabled. Death / Failing to hit quota results in losing all progress」）；官方公告从未定义 POST-STORY MODE，只在 07-29 公告里「ENDLESS MODE / POST-STORY MODE」并列出现一次 → 官方明说有、但两名字关系无专页。
- **站内未覆盖（但有过邻接覆盖，已在下方备注）**：没有以「POST-STORY MODE vs Relaxed Endless」为题/答的独立页；`after-night-13-guide`（11-05，早于 1.2）有 Post-Story Mode 一节但未涉及 Relaxed Endless；`update-1-2-relaxed-hardcore-endless-guide`（12-16）覆盖 Relaxed/Hardcore 但未比 Post-Story；`pulse-scanner-heartbeat-doppelganger-guide`（12-29）在 FAQ 一节引用了 12-28 帖，但主体是 Pulse Scanner。
- **诚实的自噬风险提示**：昨日（2027-01-01 晚间）记录把「post-story vs relaxed endless」帖判为已由 `pulse-scanner-heartbeat-doppelganger-guide` 覆盖（「未选（不重复）」）。本轮仍开专页，理由是：前页只回答了「Pulse Scanner 在不在 / heartbeat 是什么」，而 12-28 帖的主问题「两模式是否一回事、留哪个存档、会错过什么」需要一个完整的对照表 + 官方口径 + 决定清单。**若主 Agent 认为这构成自噬，可直接撤该页并判本轮 SKIP**（见 §6 备注）。
- **剔除的其它候选**：stutter / GPU crash / mic / forest creatures / save / 最终追逐 等均已有专页；Side Pistol（12-27，0 回复）、Game doesnt Autosave（12-28，0 回复）、Endless mode resuming saves items disappear（12-28，0 回复）、crash near dumpster（12-22，1 回复）、Robber Bug（12-24，0 回复）、Wall clipping（01-01，0 回复）等单帖/0 回复且无官方来源；troublemaker 相关帖均为 7 月（1.2 前），太薄。

## 2. 新页规格

- 文件：`shiftatmidnightwiki/content/guides/post-story-mode-vs-relaxed-endless-guide.md`
- title（53 字符）：`Shift At Midnight: Post-Story Mode vs Relaxed Endless`
- description（159 字符）：`Shift At Midnight after the ending: is POST-STORY MODE the same as Relaxed Endless? What Update 1.2 changed, what each save has, and which one to keep playing.`
- 字数（lint 口径字母/词）：**1,477**（目标 800–1,500）；首段 **51 词**（40–60）
- H1：正文 1 个 markdown `#`；线上渲染 H1 = 1；H2 8
- 非文字元素：**原创 SVG** `public/images/post-story-mode-vs-relaxed-endless-guide-flow.svg`（1200×760，英文，`<title>`/`<desc>`，`xmllint --noout` OK，0 CJK，7,314 bytes，Chrome headless `getBBox` 量测 43 个 text 均在画布内、0 溢出）+ **3 张数据表**（表 1「Question / POST-STORY MODE / RELAXED ENDLESS / Label」头+8 数据行；表 2「Patch (2026) / What it says / Source」头+5 数据行；表 3「Confirmed vs. Reported」头+8 数据行）
- related（块状数组，6 个均存在）：`after-night-13-guide` / `update-1-2-relaxed-hardcore-endless-guide` / `pulse-scanner-heartbeat-doppelganger-guide` / `endless-mode-guide` / `forest-creatures-endless-guide` / `save-system-and-cloud-guide`
- 正文站内链接：7 处 / 6 个落点（`update-1-2-relaxed-hardcore-endless-guide`、`endless-mode-guide`、`forest-creatures-endless-guide`、`pulse-scanner-heartbeat-doppelganger-guide`、`after-night-13-guide`、`save-system-and-cloud-guide`）
- 未改任何既有页

## 3. 来源清单（frontmatter `sources` 10 条 = Official 5 + Community 4 + Editorial 1）

- **Official ×5**：Steam `MAJOR UPDATE 1.2`（`store.steampowered.com/news/app/3722330/view/1851729137134092`，12-15，2027-01-02 经 Steam News API 重读）；`SHIFT AT MIDNIGHT TOMORROW!!! 11:00 AM EDT`（`steamcommunity.com/games/3722330/announcements/detail/1838407329268961`，07-21）；`BALANCING, BUG FIXES AND A BITTA CONTENT`（`…/1839676055883047`，07-29）；`30 NEW CUSTOMERS + MORE`（`…/1842212951313679`，09-01）；Steam 商店 appdetails（2027-01-02 抓，l=en）。
- **Community ×4**：Steam 12-28「Difference between POST-STORY MODE and RELAXED ENDLESS.」、08-02「Post story mode vs Endless」、11-05「Post Story Mode not triggering after Night 13」、07-28「Is story post mode bugged?」。
- **Editorial ×1**：对照表、决定清单、SVG、Confirmed vs. Reported 表与 FAQ 综合。
- **引文核对**：本地抓取原件（4 个讨论帖 html、news.json、appdetails.json）逐条检索：正文 24 段双引号片段全部命中抓取原文（`…` 与 `...` 省略号按段匹配；新闻正文先剥 `[b]`/`[/p]` 等标签后匹配）；成稿中 3 处引文按原文修正过标点（「no patience」改为不带引号、「so I will use it.」改为「so I will use it (the one with POST-STORY)」、「'Rakes'」改为省略号段）。sources 内 `text:` 引文均来自抓取原文。

## 4. 验证结果

| 项 | 命令 | 结果 |
|----|------|------|
| 前置 verify | `node scripts/expansion-targets.mjs --verify shiftatmidnightwiki` | ✅ exit 0，`PV30=1510 状态=加码` |
| lint | `node scripts/lint-guides.mjs shiftatmidnightwiki` | ✅ exit 0，0 ERROR / 25 WARN（均存量；新页 0 WARN） |
| 模板残留 | `node scripts/check-site-residue.mjs shiftatmidnightwiki` | ✅ `✓ shiftatmidnightwiki 无模板残留`，exit 0 |
| 本地 seo-check | `node scripts/seo-check.mjs --site shiftatmidnightwiki` | ✅ exit 0，ERROR 0 / WARN 70（均存量） |
| 线上 seo-check | `node scripts/seo-check.mjs --site shiftatmidnightwiki --live --report logs/seo-fix-shiftatmidnightwiki.md` | ✅ exit 0，ERROR 0 / WARN 80（均存量；新页 0 条 ERROR / 0 条 WARN） |
| 线上 ad-slots | `node scripts/check-ad-slots.mjs shiftatmidnightwiki --live` | ✅ exit 0，`共 1 站，通过 1，失败 0` |
| 本地 build | `cd shiftatmidnightwiki && pnpm install --silent && pnpm build` | ✅ exit 0，静态导出含 `/guides/post-story-mode-vs-relaxed-endless-guide`；`.next/server/app/guides/post-story-mode-vs-relaxed-endless-guide.html`（78,189 bytes），h1=1、h2=8、table=3、tr=24、`container-` 2、SVG 引用 2 |
| 部署 | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh ./deploy-wiki-site.sh shiftatmidnightwiki` | ✅ exit 0，最终新部署 `shiftatmidnightwiki-9hmrdq7xe-zhaoq0103s-projects.vercel.app`；脚本内 `vercel inspect` 3 次取不到 alias → 手工 `vercel inspect shiftatmidnightwiki.vercel.app` 确认 Aliases 含 `shiftatmidnightwiki.vercel.app` 且指向本次部署（created Jan 02 04:18，第二轮为 04:2x） |
| 线上新页 | `dig +short @1.1.1.1 shiftatmidnightwiki.vercel.app` → 64.29.17.195 / 216.198.79.195；`curl --resolve … /guides/post-story-mode-vs-relaxed-endless-guide` | ✅ HTTP 200（78,606 bytes）；`<title>` = `Shift At Midnight: Post-Story Mode vs Relaxed Endless · Shift At Midnight Wiki`；H1=1；H2=8；table=3；tr=24；SVG 引用 2；`container-` 2；正文含改后文本 `having no patience`；含 `POST-STORY MODE` 与 `Relaxed Endless` |
| 线上 SVG | `/images/post-story-mode-vs-relaxed-endless-guide-flow.svg` | ✅ HTTP 200，`image/svg+xml`，7,314 bytes，与本地 `cmp` 一致 |
| sitemap | `/sitemap.xml` | ✅ HTTP 200，107 条 `<loc>`，含 `/guides/post-story-mode-vs-relaxed-endless-guide` |
| /guides 列表 | `/guides` | ✅ HTTP 200 |
| 首页 / 未知路径 | `/`、`/guides/zzz-not-exist-xyz` | ✅ 200 / 404（无软 404） |
| SVG 文本量测 | Chrome headless `getBBox`（43 个 text） | ✅ 0 溢出 / 无越界 |

## 5. QA（quick，仅新页）

- **虚构检测**：本页用到的名词 —— `POST-STORY MODE`、`RELAXED ENDLESS`、`HARDCORE ENDLESS`、`Rakes`、`Pulse Scanner`、`heartbeat detector`、`emotion reader`、`Storage Room` —— 均出自 2027-01-02 抓取原文（Steam 讨论帖 / 1.2 与 7 月公告 / 既有页）。没有编造日期、数值或开发者原话；官方未说的一律标 `[Unconfirmed]`（「官方从未定义 POST-STORY MODE」「post-story 存档在 9-01 之后是否还有 patience」「POST-STORY 存档能否选 Relaxed Endless」等）；12-31 的玩家回复未当作官方结论。无 🔴。
- **一致性**：与 `update-1-2-relaxed-hardcore-endless-guide`（1.2 拆分 Relaxed/Hardcore）、`after-night-13-guide`（「The term Post-Story Mode refers to the completed-story state — Unconfirmed」）、`pulse-scanner-heartbeat-doppelganger-guide`（12-28 帖、heartbeat detector 未定）、`forest-creatures-endless-guide`（Rakes in Endless）一致；引用的官方行均为原文。
- **诚实标注**：所有玩家引文均标 `[Community]`；官方未写之处标 `[Official]`（未出现于原文）或 `[Unconfirmed]`；正文写了「This is one report with zero replies」等限定。
- **模板残留**：`check-site-residue` exit 0；无 TODO/FIXME/TBD/lorem；无 CJK；related 为块状数组；无其他游戏名。
- **结论：PASS**（0 ERROR、无虚构、无模板残留、无 CJK）。

## 6. 备注

- 本次新增工作区文件：`shiftatmidnightwiki/content/guides/post-story-mode-vs-relaxed-endless-guide.md`（新）、`shiftatmidnightwiki/public/images/post-story-mode-vs-relaxed-endless-guide-flow.svg`（新）、`logs/expand-shiftatmidnightwiki-2027-01-02.md`（本文件）。
- 工具顺带改动：`logs/deploy-log.jsonl`（部署脚本写入 2 行 `status:"ok"`：首轮 + 引文修正后重部署）、`logs/seo-fix-shiftatmidnightwiki.md`（由 `--report` 重写，ERROR 0 / WARN 80）。
- **自噬风险（交主 Agent 裁决）**：昨日 2027-01-01 记录把「post-story vs relaxed endless」判为 `pulse-scanner-heartbeat-doppelganger-guide` 已覆盖。本页与之的交叠只是「同一帖子」：本页答的是两模式的对照与留哪个存档，不是 Pulse Scanner；正文与 related 都链到该页，另链 `after-night-13-guide` / `update-1-2-relaxed-hardcore-endless-guide`。若主 Agent 判为自噬，可移除本页与 SVG、撤销这次部署对应的提交，本轮 shiftatmidnight 记 SKIP。
- **未触碰**：其他站点、`lib/seo-config.ts`、`lib/adsterra-zones.ts`、`keyword-results/`、`CANDIDATE-POOL.md`、`logs/expand-daily.json`、既有攻略页、`logs/qa-report.md`。
- **未 git commit / push**（本轮只产文件；按任务要求，主 Agent 统一提交）。
- 网络：steamcommunity.com 本轮解析到 23.50.45.51 后转 23.193.225.9；搜索接口多次 429（等 20–45s 后部分恢复，最后两轮搜索仍 429）；Steam News API 与 appdetails 直连可达。部署网络：`api.vercel.com` 用 `/tmp/vercel-dns-patch.cjs` 后 CLI 正常；`deploy-wiki-site.sh` 内 `vercel inspect` 仍 3 次取不到 alias（只告警），手工 inspect 已确认。
- 本轮抓取原件在 `/tmp/expand-20270102/shift/`（仓库外临时目录，未删）。
