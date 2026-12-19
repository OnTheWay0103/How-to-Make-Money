# 扩充记录 — shiftatmidnightwiki（2026-12-20）

> 任务编号：EXPAND-2026-12-20-shiftatmidnightwiki
> 站点：`shiftatmidnightwiki`（Shift At Midnight，合作恐怖/侦探）
> 结果：built（新增 1 页）

> 准入检查：`node scripts/expansion-targets.mjs --verify shiftatmidnightwiki` → exit 0（PV30=1257，状态=加码）。

## 1. 玩家反馈来源（URL + 抓取日期）

| 来源 | 层级 | URL | 抓取日期 | 关键内容 |
|------|------|-----|----------|----------|
| Steam 讨论区「Spider Content?」（General） | Community | https://steamcommunity.com/app/3722330/discussions/0/569298022368014625/ | 2026-09-22 发帖；2026-09-23 回帖；2026-12-20 抓取 | Defraggle Momo：`Is there spider content? Is there a way to disable it or replace the models? A mod, a setting?`；Yorkerz（22 Sep 2026 11:52:44 am PST）：`There's an Arachnophobia mode in the settings.`；Defraggle Momo（23 Sep 2026 7:18:59 pm PST）：`Thank you!`。这是唯一直接给出设置位置的帖子，无回复说明该模式改了什么。 |
| Steam 讨论区「Arachnophobia & Musophobia」（Feedback） | Community | https://steamcommunity.com/app/3722330/discussions/2/581677493394892274/ | 2026-07-24 发帖；回帖至 2026-07-26；2026-12-20 抓取 | Sid（24 Jul 2026 5:08:08 pm PST）：`Please add Musophobia/rat censor option, like for the Arachnophobia setting`；3 条回帖（MekaDovah 等）。该帖把 Arachnophobia 设置当作正式版已有功能引用。 |
| Steam 讨论区「Arachnophobia mode is just stupid」（General） | Community | https://steamcommunity.com/app/3722330/discussions/0/581677784229794619/ | 2026-07-25 发帖；回帖至 2026-07-26 1:08:09 am PST；2026-12-20 抓取 | † MøluscøtrøN †（25 Jul 2026 1:44:48 pm PST）：`Why do so many horror games include an option for people who are afraid of spiders? Isn't that the whole point? to cause fear and discomfort? If you're a coward, just don't play it. No game needs this option.`；15 条回帖，其中 DEVICE_EMPLOYEE：`This is also an INDIE GAME, which came WITH the mode already added.` |
| Steam 讨论区「please add arachnophobia mode」（General） | Community | https://steamcommunity.com/app/3722330/discussions/0/600783421635070970/ | 2025-07-07 发帖；回帖至 2025-07-15；2026-12-20 抓取 | goblina（7 Jul 2025 7:00:53 pm PST）：`I will absolutely buy this game but pls do me a solid even if it's a different la creatura. typls`；15 条回帖。发帖早于正式发售（官方发售日 22 Jul 2026），只证明发售前已有需求，不证明模式何时上线。 |
| Steam 讨论区「Rats」（General） | Community | https://steamcommunity.com/app/3722330/discussions/0/579425364008330635/ | 2026-07-19 发帖；2026-12-20 抓取 | Sid（19 Jul 2026 2:15:50 am PST）：`Can we get a ratphobia mode or whatever my duo is dealthy scared of them :)`；0 回复。 |
| Steam 讨论区「Motion Sickness」（General） | Community | https://steamcommunity.com/app/3722330/discussions/0/690871156198224899/ | 2025-12-29 发帖；2026-12-20 抓取 | Aoitenshi（29 Dec 2025 9:30:26 pm PST）：`I wonder if there is a plan to add an accessibility option to remove screen shake and such.`；0 回复。发售前。 |
| Steam 讨论区「Third person view?」（General） | Community | https://steamcommunity.com/app/3722330/discussions/0/581677493394779936/ | 2026-07-23 发帖；2026-12-20 抓取 | Poison Coyote（23 Jul 2026 1:04:25 pm PST）：`Really cool game. I wish there was a third person option though. People like myself get bad motion sickness when playing in first person. I can't really play long before feeling sick. Please give me the third person camera option.`；0 回复。 |
| Steam 讨论区「Barricade Glitch」（Bugs，含开发者回复） | Community（含 Official 开发者回复） | https://steamcommunity.com/app/3722330/discussions/1/581677784229746352/ | 2026-07-24 发帖；2026-07-25 开发者回复；2026-12-20 抓取 | DrMurdoc（24 Jul 2026 10:31:36 pm PST）：`Spider guy will break a barricade on the door leading into the bathroom, the planks will drop but visually there is still a barricade and the spider will keep trying to attack it. His patience ran out, but he's still stuck trying to destroy it.`；SarahM（Steam `[developer]` 徽章，profile /id/sarahmkwalee）2026-07-25 12:14:25 am PST 回复：`Hi there, we're so sorry to hear you've run into this issue! The build has been rolled back recently, would you be able to let us know whether this is still happening for you?`。回复只确认 spider 敌人 bug 报告，未提 arachnophobia 模式。 |
| Steam News API（app 3722330，39 条） | Official | https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json | 2026-12-20 读取 | 39 条。最新 2026-12-17「STEAM AWARDS FINALIST」；最新玩法 2026-12-15「MAJOR UPDATE 1.2」含 `2 New monsters added during assaults`、`2 New monster types to come out of the forest (ENDLESS MODES ONLY)`、`New mimic objects can spawn around the store` 等，未点名新怪；2026-08-20「15 CUSTOMERS + BUG FIXES」含 `Added individual volume sliders for each player`。全部 39 条均未提 arachnophobia、spider toggle 或模型替换。 |
| Steam appdetails API（app 3722330） | Official | https://store.steampowered.com/api/appdetails?appids=3722330&l=english&cc=us | 2026-12-20 读取 | success: true；developer Bun Muen / publisher Kwalee / release Jul 22, 2026；genres Indie, Simulation；categories：Single-player、Multi-player、Co-op、Online Co-op、Steam Achievements、Adjustable Text Size、Custom Volume Controls、Stereo Sound、Steam Cloud、Family Sharing。**没有** arachnophobia 或 spider 类别。 |
| Steam 公告「15 CUSTOMERS + BUG FIXES」 | Official | https://store.steampowered.com/news/app/3722330/view/1841579228665914 | 2026-08-20 发布；2026-12-20 经 Steam News API 复核 | 含 `Added individual volume sliders for each player`、`Added cloud saves for Steam`；无 arachnophobia 条目。 |
| Steam 公告「MAJOR UPDATE 1.2」 | Official | https://store.steampowered.com/news/app/3722330/view/1851729137134092 | 2026-12-15 发布；2026-12-20 经 Steam News API 复核 | 开发者 Bun Muen；列出 Relaxed/Hardcore Endless、Laser Cannon、Pulse Scanner、Storage Room、2 new monsters during assaults、2 new forest monster types（Endless only）等；结尾约玩家到 Discord 报 bug；无 arachnophobia 或 spider 设置。 |
| Steam 置顶帖「PLEASE REPORT BUGS IN THE SUB FORUM」（开发者 hermionekw） | Official | https://steamcommunity.com/app/3722330/discussions/0/581677493394644971/ | 2026-07-22 发帖；2026-12-20 抓取 | 要求到 discussions/1 报 bug、到 discussions/2 提反馈。 |
| Steam Bugs 版置顶帖「Guide」 | Official | https://steamcommunity.com/app/3722330/discussions/1/579425059539619057/ | 2026-07-16 发帖；2026-12-20 抓取 | 报 bug 需写清：平台、是崩溃还是 bug、附图片或视频。 |

GSC 缺口报告（`keyword-results/shiftatmidnight-gsc-gaps.md`，窗口 2026-11-21→12-18）「该写」候选 0 条；本次选题由 Steam 讨论区真实玩家反馈驱动，不依赖 GSC。同日已复核的其它近期讨论（2026-12-15→12-19）均已被存量页覆盖：高配卡顿 / 物品掉落慢动作→`frame-drops-slow-items-fps-guide` + `pc-performance-guide`；重装/更新后丢档 / Steam Cloud→`save-not-syncing-steam-cloud-guide`（12-19）；Failed to load il2cpp / Smart App Control→`failed-to-load-il2cpp-launch-error-guide`（12-18）；Stuck restocking / traps 无法交互→`restocking-stuck-guide` / `bug-fixes-stuck-items-softlocks`；solo / controller / 重装->`solo-guide` / `controller-support-steam-deck-guide`；1.2 Relaxed/Hardcore / 解锁请求→`update-1-2-relaxed-hardcore-endless-guide`；spin wheel→`spin-wheel-guide`。

## 2. 所选问题

**「Shift At Midnight 的 Arachnophobia mode / 蜘蛛内容开关：设置里到底有没有、在哪、能关掉什么、哪些仍是未确认」**——现有 82 篇中**没有任何一篇**提及 `arachnophobia` 或蜘蛛设置：
- `accessibility-options-guide`（2026-11-21）只按官方公告口径写：无独立无障碍菜单、官方公告确认的邻近设置是 8-20 的 per-player volume slider；**未提**玩家在 Settings 里报告的 Arachnophobia mode；
- `entity-survival-guide` / `enemy-bestiary` / `traps-guide` 只写 Entity / 战斗机制，未把社区报告的「Entity spider / Spider guy」与无障碍开关关联；
- 全站 grep `arachnophobia` 0 命中（`spider` 仅 `traps-guide` 1 处社区引述）。

选题依据：2025-07-07 至 2026-09-22 共 5 个 arachnophobia/spider 主题帖（其中 2 帖 15 条回复、1 帖 3 条回复、1 帖 2 条回复），外加 3 个相关无障碍/恐惧请求帖（ratphobia ×2、screen-shake、third-person motion sickness）；2026-07-24/25 发帖把该设置作为正式版已有功能引用，2026-09-22「Spider Content?」直接给出「Settings 里有 Arachnophobia mode」的答案，且 2026-07-25 Kwalee `[developer]` SarahM 在 Bugs 帖中官方回复了「Spider guy」报告——属具体、持续出现、现有页面完全未覆盖的玩家问题。按岗位卡 complaint-driven + system-inventory-driven 两条路径复核后选定此页； honesty 上明确该设置为社区报告、官方公告未描述其细节。

## 3. 新页

- slug：`arachnophobia-mode-guide`
- 文件：`shiftatmidnightwiki/content/guides/arachnophobia-mode-guide.md`
- title（54 字符）：`Shift At Midnight Arachnophobia Mode: Turn Off Spiders`
- description（154 字符）：`Does Shift At Midnight have an arachnophobia mode? Players say a spider toggle is in Settings. What it changes, where to find it, and what is unconfirmed.`
- 字数：正文 1,408 split words（lint 口径字母词 1,248），800–1,500 口径内且 ≥1,200；首段 48 词（40–60）；按任务要求**不写 `#` 一级标题**（模板渲染页面 H1；线上 H1 = 1）。因无 markdown H1，lint 报 1 条预期 WARN（exit 0；另 1 条 WARN 为昨日 `save-not-syncing-steam-cloud-guide` 存量）
- 非文字元素（2 个）：
  1. 原创 SVG 决策图：`shiftatmidnightwiki/public/images/arachnophobia-mode-guide-settings.svg`（900×640，英文标注，`<title>`/`<desc>`，正文 `![alt](/images/...)` 嵌入 + Figure 1 图注）
  2. 2 张数据表：Dated Player Reports（8 行、4 列头：Date / Thread (forum) / What was said / Status）与 Confirmed vs Unconfirmed（6 行、3 列头），均超 ≥5 行要求
- related（块状数组，6 个均存在）：accessibility-options-guide / entity-survival-guide / enemy-bestiary / update-1-2-relaxed-hardcore-endless-guide / bug-fixes-stuck-items-softlocks / faq-content
- 站内上下文链接：6 个目标（accessibility-options-guide、traps-guide、entity-survival-guide、enemy-bestiary、voice-chat-mic-setup-guide、update-1-2-relaxed-hardcore-endless-guide），全部存在

## 4. 来源清单（页面 frontmatter `sources`，共 15 条 = Official 7 + Community 7 + Editorial 1）

- **Official ×7**：Steam News API（39 条，2026-12-20 读取，全部未提 arachnophobia/spider toggle）；Steam appdetails API（categories 含 Adjustable Text Size / Custom Volume Controls / Stereo Sound，无 arachnophobia 类别）；Steam 公告「15 CUSTOMERS + BUG FIXES」（08-20）；Steam 公告「MAJOR UPDATE 1.2」（12-15）；Steam 讨论「Barricade Glitch」开发者 SarahM `[developer]` 回复（07-25 12:14:25 am PST）；置顶帖「PLEASE REPORT BUGS IN THE SUB FORUM」；Bugs 版置顶「Guide」。
- **Community ×7**：「Spider Content?」（09-22，Yorkerz 给出 Settings 位置）；「Arachnophobia & Musophobia」（07-24）；「Arachnophobia mode is just stupid」（07-25，15 回复）；「please add arachnophobia mode」（2025-07-07，15 回复）；「Rats」（07-19）；「Motion Sickness」（2025-12-29）；「Third person view?」（07-23）。
- **Editorial ×1**：决策图、报告表、Confirmed vs Unconfirmed、相关请求与 FAQ 综合整理。

**事实处理**：所有引文、玩家名、开发者徽章与时间戳均与 2026-12-20 抓取的 Steam 讨论帖原始 HTML/内嵌 JSON 逐条核对（11 条引用全部命中原文，`Really cool game...` 一条因原文位于 meta 标签内、去标签脚本不保留，已直接对原始 HTML `og:description` 核对一致）；明确区分 2025-07-07 发售前请求与 2026-07-24/25 正式版引用；「模式存在 / 位于 Settings」标 [Community] 并写明 39 条官方公告无一提及；「改了什么 / 是否覆盖全部蜘蛛 / 1.2 新怪 / 联机是否共享」全部标 [Unconfirmed]，未编造模型替换效果、菜单位置或开发者承诺；Steam appdetails 类别列表与 1.2 / 8-20 公告引文为 2026-12-20 当日实取。

## 5. 验证结果

| 项 | 命令 | 结果 |
|----|------|------|
| 准入 | `node scripts/expansion-targets.mjs --verify shiftatmidnightwiki` | ✅ exit 0（PV30=1257 状态=加码） |
| lint（改动页） | `node scripts/lint-guides.mjs shiftatmidnightwiki --changed` | ✅ exit 0，0 ERROR / 2 WARN（本页无 markdown H1 为任务要求下的预期 WARN；另 1 条为昨日 `save-not-syncing-steam-cloud-guide` 存量；其余 0 告警） |
| 模板残留 | `node scripts/check-site-residue.mjs shiftatmidnightwiki` | ✅ exit 0（`✓ shiftatmidnightwiki 无模板残留`） |
| seo-check（本地） | `node scripts/seo-check.mjs --site shiftatmidnightwiki` | ✅ exit 0，ERROR 0 / WARN 72（均为存量项） |
| 广告位（render） | `node scripts/check-ad-slots.mjs shiftatmidnightwiki` | ✅ exit 0，通过 1/1 |
| 构建 | `cd shiftatmidnightwiki && pnpm install && pnpm build` | ✅ exit 0，`✓ Compiled successfully`，96/96 static pages，`/guides/arachnophobia-mode-guide` 已生成（文字/SVG 归属修正后共构建 3 次，均 exit 0） |
| 部署 | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" ./deploy-wiki-site.sh shiftatmidnightwiki` | ✅ exit 0；共部署 3 次（首次 `shiftatmidnightwiki-lo1ajkar6-zhaoq0103s-projects.vercel.app`；改 1.2 措辞后 `shiftatmidnightwiki-o33s0bya4-zhaoq0103s-projects.vercel.app`；去 SVG 归属中 Kwalee 后最终 `shiftatmidnightwiki-74gvckklo-zhaoq0103s-projects.vercel.app`）；最终 HTTP 200；`logs/deploy-log.jsonl` 自动追加；dashboard 已注册 |
| seo-check（线上） | `node scripts/seo-check.mjs --site shiftatmidnightwiki --live --report logs/seo-fix-shiftatmidnightwiki.md` | ✅ exit 0，ERROR 0 / WARN 82；报告已写入 `logs/seo-fix-shiftatmidnightwiki.md` |
| 广告位（线上） | `node scripts/check-ad-slots.mjs shiftatmidnightwiki --live` | ✅ exit 0，参数 1 站，通过 1，失败 0 |
| 线上验证（新页） | `dig @1.1.1.1 +short shiftatmidnightwiki.vercel.app A` → 216.198.79.3；`curl --resolve` | ✅ HTTP 200（82,992 bytes，`text/html`）；`<title>Shift At Midnight Arachnophobia Mode: Turn Off Spiders · Shift At Midnight Wiki</title>`；description 154 字符命中；H1 计数 1；正文标记命中（「Spider Content?」×6、「Arachnophobia mode」×20、「Figure 1」×4、「Bottom Line」×4、「2 new monsters during assaults」×2、「arachnophobia-mode-guide-settings.svg」×2）；页面广告容器（`container-`）2 处 |
| SVG 资源 | `curl --resolve ... /images/arachnophobia-mode-guide-settings.svg` | ✅ HTTP 200，`image/svg+xml`，6,401 bytes；含 `SarahM [developer]`，不含 `Kwalee`；XML 可解析 |
| sitemap | `curl --resolve ... /sitemap.xml` | ✅ HTTP 200，91 条 `<loc>`（昨日 90 +1），含 `arachnophobia-mode-guide`；`/guides` HTTP 200 且包含该 slug |
| 站点可达性 | curl `/`、`/ads.txt`、`/sitemap.xml`、`/guides` | ✅ 全部 HTTP 200 |
| QA quick | 本记录 §6 | ✅ PASS |

## 6. QA 结论（quick 自检）

**QA 结果: ✅ PASS**（新增 1 篇；0 阻断，0 警告）

- **Residue**：`check-site-residue` exit 0；新 md/SVG 无 CJK 字符泄漏（正文与 SVG 全英文，仅保留 Steam 用户名 `† MøluscøtrøN †` 等原字符）、无 TODO/FIXME/lorem/TBD/placeholder、无他站游戏名残留。
- **编造检测**：11 条引文经脚本与 2026-12-20 抓取的 Steam 原始 HTML 逐条核对命中，包括「Spider Content?」Yorkerz 回复、「Arachnophobia & Musophobia」OP、「Arachnophobia mode is just stupid」OP 与 DEVICE_EMPLOYEE 回复、「please add arachnophobia mode」OP、「Rats」、「Motion Sickness」、「Third person view?」、「Barricade Glitch」OP 与 SarahM `[developer]` 回复；所有时间戳（发帖/回帖/徽章）与原始 HTML `title` 属性一致；「模式存在 / 位于 Settings」明确标 [Community]；「改了什么 / 联机共享 / 1.2 新怪是否覆盖」标 [Unconfirmed]；39 条 Steam News 与 appdetails 类别为当日实取；未虚构设置位置、模型替换效果、修复承诺或发布日期。
- **内部链接与 related**：related（6 个）与正文站内链接（6 个目标）全部存在；related 为块状数组（lint 已验）。
- **写作规格**：title 54 字符（40–60）；description 154 字符（140–160）；模板渲染线上 H1 = 1（正文按任务要求不写 `#` H1，lint 相应 1 条预期 WARN）；首段 48 词（40–60）；正文 1,408 split words / 1,248 lint 字母词（800–1,500 口径内，≥1,200）。
- **非文字元素**：原创 SVG 决策图（英文标注 + alt + Figure 1 图注，线上 200 `image/svg+xml`，XML 校验通过）+ 2 张数据表（8 行 4 列头、6 行 3 列头）；未用竞品截图或 AI 假游戏画面。
- **来源**：frontmatter `sources` 15 条 = Official 7 + Community 7 + Editorial 1，满足 ≥2 独立来源且 ≥1 官方；全部为 2026-12-20 当日可达 URL。
- **基建**：build exit 0；线上新页 200；H1=1；title/description 命中；SVG 200；sitemap 含新 slug（91 条）；`/guides` 列出新页；`seo-check --live` exit 0 ERROR 0 / WARN 82；`check-ad-slots --live` exit 0 通过 1/1。
- **一致性**：与 `accessibility-options-guide` 分工明确（官方公告口径的控制/重绑定/无障碍设置 vs 社区报告的 Arachnophobia mode 与 spider 内容）并互相链接；未提「官方确认模式存在」，与官方公告无冲突；未改其他攻略页。

## 7. 备注 / 需主 Agent 或人工处理

- **部署过程**：共部署 3 次（首次 `shiftatmidnightwiki-lo1ajkar6-zhaoq0103s-projects.vercel.app`；把 1.2 措辞改精确为「2 new monsters during assaults and 2 new forest monster types for Endless modes only」后二次部署 `shiftatmidnightwiki-o33s0bya4-zhaoq0103s-projects.vercel.app`；去掉 SVG 中「Kwalee」归属只保留 `[developer] SarahM` 后三次部署 `shiftatmidnightwiki-74gvckklo-zhaoq0103s-projects.vercel.app`）。每次均 exit 0；`vercel inspect` 3 次仍取不到生产别名（显示「未知」），已按内容级验证确认生产域为新页（title/description/H1=1/正文标记/更新后 SVG/91 条 sitemap 含新 slug）。`rootDirectory PATCH` 仍报失败，脚本按设计忽略。`logs/deploy-log.jsonl` 由部署脚本自动追加 3 行。
- **选题说明**：GSC 缺口报告「该写」0 条；同日 Steam 讨论区其余高频帖均被存量页覆盖（逐条复核见 §1 末段）。Arachnophobia mode 主题在 82 篇中零覆盖，且 2026-07-25 Kwalee `[developer]` 开发者回复了 Spider guy 报告，属可写的真实玩家问题。核心「模式存在、在 Settings」来自玩家报告，无官方公告；页面已把该限制写在首段与 Confirmed vs Unconfirmed 表，未越界声称官方确认。
- **lint WARN 说明**：本页按任务要求「不写 `#` 一级标题（模板渲染 H1）」未加 markdown H1，`lint-guides` 因此给 1 条 WARN（exit 0）；线上 H1 经渲染后验证为 1。另一条 WARN 为昨日 `save-not-syncing-steam-cloud-guide.md` 存量。
- **文件未触碰**：未改 `logs/expand-daily.json`、`lib/seo-config.ts`、`lib/adsterra-zones.ts`、广告代码、`keyword-results/*`、`CANDIDATE-POOL.md`、其他攻略页、其他站点；未做 git commit/push。
- **新增资源入库提示**：新页 `.md`、`shiftatmidnightwiki/public/images/arachnophobia-mode-guide-settings.svg` 与 `logs/expand-shiftatmidnightwiki-2026-12-20.md` 已 `git add`（SVG 用 `git add -f`）暂存、未 commit；`logs/seo-fix-shiftatmidnightwiki.md` 由 seo-check `--report` 写/更新（未按任务要求暂存）。
