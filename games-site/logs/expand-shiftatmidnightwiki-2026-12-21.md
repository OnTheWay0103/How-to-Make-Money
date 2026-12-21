# 扩充记录 — shiftatmidnightwiki（2026-12-21）

> 任务编号：EXPAND-2026-12-21-shiftatmidnightwiki
> 站点：`shiftatmidnightwiki`（Shift At Midnight，合作恐怖/侦探）
> 结果：built（新增 1 页）

> 准入检查：`node scripts/expansion-targets.mjs --verify shiftatmidnightwiki` → exit 0（PV30=1334，状态=加码）。

## 1. 玩家反馈来源（URL + 抓取日期）

| 来源 | 层级 | URL | 抓取日期 | 关键内容 |
|------|------|-----|----------|----------|
| Steam News API（app 3722330，39 条） | Official | https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json | 2026-12-21 读取 | 39 条全量扫描：无任何一条提及 rejoin、join in progress、late join 或 reconnect（`invite` 的命中只是 Discord 邀请链接）。最新条目为 2026-12-17「STEAM AWARDS FINALIST」；最新玩法公告为 2026-12-15「MAJOR UPDATE 1.2」，列出 Relaxed/Hardcore Endless、新顾客、Laser Cannon、Pulse Scanner、Storage Room、2 New monsters during assaults、2 new forest monster types（ENDLESS MODES ONLY）、1 New Troublemaker、1 New Thief、`Many bug fixes and optimizations`，无重连功能。 |
| Steam 公告「CAN'T JOIN A LOBBY?」 | Official | https://store.steampowered.com/news/app/3722330/view/1839041357024925 | 2026-07-22 发布；2026-12-21 经 Steam News API 复核 | 给「加入大厅失败」的临时 beta 分支：右键游戏 → Properties → Game Versions & Betas → 输入 access code `networkissues` → 进入 `network-issues-patch`；`Everyone you play with must also follow these instructions`；`We are working towards creating a proper fix in the main version of the game, but for the time being, this should work!`。针对加入大厅，不是重连进行中的 shift。 |
| Steam 公告「6 PLAYER LOBBIES + FIXES」 | Official | https://store.steampowered.com/news/app/3722330/view/1839041357027013 | 2026-07-23 发布；2026-12-21 经 Steam News API 复核 | `When creating a lobby, you can now select a max player count of 6 players.`；`The game is designed and has always been marketed around a maximum of 3 players.`；`Fix for players unable to create joinable lobbies in Russia.`；`Next minor patch update will aim to address the issue of people who crash, and are then unable to interact with the cursor or any buttons in the game.`。无 rejoin / 中途加入条目。 |
| Steam 公告「SHIFT AT MIDNIGHT OUT NOW!!」 | Official | https://store.steampowered.com/news/app/3722330/view/1839041357024183 | 2026-07-22 发布；2026-12-21 经 Steam News API 复核 | `Play solo or with up to 2 extra friends!`；`Each shift is randomly generated, meaning no two shifts are the same.`；未提 rejoin。 |
| Steam 公告「MAJOR UPDATE 1.2」 | Official | https://store.steampowered.com/news/app/3722330/view/1851729137134092 | 2026-12-15 发布；2026-12-21 经 Steam News API 复核 | 开发者 Bun Muen；内容更新（53 新顾客等）+ `Many bug fixes and optimizations`；结尾请玩家到 Discord 报 bug；无 rejoin / join in progress / reconnect。 |
| Steam 公告「OFFICIAL RELEASE DATE!」 | Official | https://store.steampowered.com/news/app/3722330/view/1837955055356775 | 2026-07-10 发布；2026-12-21 经 Steam News API 复核 | `Xbox and PC Gamepass players will have crossplay. Steam players will only be able to play with other Steam players.`；`There will be a Steam-only public server browser either on-launch, or shortly after launch.`；无 rejoin 功能。 |
| Steam 讨论区「Able to rejoin」（含开发者 hermionekw `[developer]` 回复） | Official（开发者回复）+ Community | https://steamcommunity.com/app/3722330/discussions/2/581677784229866652/ | 2026-07-26 发帖；2026-07-27～31 回帖；开发者回复 2026-07-28 3:13:29 am PST；2026-12-21 抓取 | XelNigma（26 Jul 2026 1:41:42 pm PST）：`My friend keeps randomly d/cing... So being able to join back in would be wonderful.`；回复 `Same issue here`（27 Jul 1:38:52 pm PST）；hermionekw（Steam `[developer]` 徽章，`commentthread_author_developer`）28 Jul 3:13:29 am PST：`Thanks for the feedback!`；jellybeans（31 Jul 10:00:44 pm PST）：`It would be great if we could rejoin after a disconnect. It happens when we play with our friends and we have start the game over. No fun.`。全帖无 rejoin 步骤。 |
| Steam 置顶帖「PLEASE REPORT BUGS IN THE SUB FORUM」（开发者 hermionekw） | Official | https://steamcommunity.com/app/3722330/discussions/0/581677493394644971/ | 2026-07-22 发帖；2026-12-21 抓取 | `Please report bugs in this forum and read the guide: https://steamcommunity.com/app/3722330/discussions/1/ Please report feedback in this forum: https://steamcommunity.com/app/3722330/discussions/2/` |
| Steam Bugs 版置顶帖「Guide」 | Official | https://steamcommunity.com/app/3722330/discussions/1/579425059539619057/ | 2026-07-16 发帖；2026-12-21 抓取 | 报 bug 模板：`What platform you are playing on`、`If the issue is a crash or bug`、`Any images or videos to support`。 |
| Steam appdetails API（app 3722330） | Official | https://store.steampowered.com/api/appdetails?appids=3722330&l=english&cc=us | 2026-12-20 读取（2026-12-21 本机 store API 超时未响应） | success: true；developer Bun Muen / publisher Kwalee / release Jul 22, 2026；categories 含 Single-player、Multi-player、Co-op、Online Co-op、Steam Achievements、Adjustable Text Size、Custom Volume Controls、Stereo Sound、Steam Cloud、Family Sharing；无 rejoin / reconnect / join-in-progress 类目。 |
| Steam 讨论区「Join Midgame?」 | Community | https://steamcommunity.com/app/3722330/discussions/0/743820756921738967/ | 2026-12-20 发帖；2026-12-21 抓取 | Solastar（20 Dec 2026 8:08:34 pm PST）：`I was playing this with friends and the game got stuck in the escape menu. Is there not a way to join a match in prgoress?`；0 回复。 |
| Steam 讨论区「Join midgame/Rejoin option」 | Community | https://steamcommunity.com/app/3722330/discussions/2/567053171230312950/ | 2026-12-05 发帖；2026-12-21 抓取 | CCARKUS（5 Dec 2026 10:50:42 pm PST）：`...if his internet stutters for a single second it kicks me from the game and if I'm hosting it kicks him. If the game had a rejoin or join midgame feature this would completely fix our issues... sometimes we cant even get through one night without getting booted.`；0 回复。 |
| Steam 讨论区「Disconnected from Host AS HOST」 | Community | https://steamcommunity.com/app/3722330/discussions/0/743820756921622511/ | 2026-12-19 发帖；2026-12-21 抓取 | Nicklesmart（19 Dec 2026 2:53:02 pm PST）：正文 `title says it all`；0 回复。 |
| Steam 讨论区「Disconnect from server semi-frequently」 | Community | https://steamcommunity.com/app/3722330/discussions/1/581677493394891033/ | 2026-07-24 发帖；2026-12-21 抓取 | humphrey（24 Jul 2026 4:42:01 pm PST）：`every 3-4 nights someone (other than the host) would get disconnected randomly... we tried 4 times to finish the 9th night but ended up giving up... An option to rejoin a game would be nice in such cases.`；0 回复。 |
| Steam 讨论区「Never mind new content, the first priority should be connection improvement」 | Community | https://steamcommunity.com/app/3722330/discussions/1/582804934666400952/ | 2026-08-09 发帖；2026-12-21 抓取 | Ikrani（9 Aug 2026 10:46:57 pm PST）：`Another friend WAS able to connect to us, but then he got dropped and his game crashed every time he tried to rejoin, on the same night. It took a clean reinstall to fix it; reverifying the files wasn't enough.`；0 回复。 |
| Steam 讨论区「Drop In - Drop Out Public Matchmaking & Ban/Block List」 | Community | https://steamcommunity.com/app/3722330/discussions/0/418424310691226505/ | 2026-08-18 发帖；2026-12-21 抓取 | JustJackin'it（18 Aug 2026 12:13:07 pm PST）：`I'm pretty quick on kicking somebody who isn't being chill, but then the lobby is short that person midgame without being able to replace them.`；0 回复。 |
| Steam 讨论区「BUG report」 | Community | https://steamcommunity.com/app/3722330/discussions/0/591783706468035712/ | 2025-09-30 发帖；2025-10-08 回帖；2026-12-21 抓取 | SwampKing（30 Sep 2025 5:15:55 am PST）：`No way to rejoin, shift+TAB does not allow inviting / No way to bring up invite menu during running game`；回复（8 Oct 2025 5:51:06 am PST）：`Have passed this onto the team thank you!`（无开发者徽章）。发售前（2026-07-22）帖子。 |
| Thunderstore「Overtime」mod 页面（Vippy） | Community（第三方 mod） | https://thunderstore.io/c/shift-at-midnight/p/Vippy/Overtime/ | 2026-12-21 抓取 | 标题：`Late join a shift in progress, up to 7 players, 31 of the game's own bugs fixed...`；描述：`Friends can join a shift that's already going... The host decides, and a friend without the mod can still join and play along.`；页面显示 Latest version 1.1.4、2.3K downloads。第三方 mod，非官方功能。 |
| 编辑综合 | Editorial | https://shiftatmidnightwiki.vercel.app/guides/rejoin-midgame-guide | 2026-12-21 | 决策图（Figure 1）、两表、workaround 排序与 FAQ 综合，非开发者表述。 |

> 备注：本机 `steamcommunity.com` / `store.steampowered.com` DNS 投毒需 `--resolve`；`www.reddit.com` / `old.reddit.com` 返回 Blocked、WebSearch 对 `site:reddit.com "Shift At Midnight" rejoin...` 返回 0 条，故本次来源全部为 Steam 讨论区 + Steam News API + Thunderstore mod 页（无 Reddit）。`store.steampowered.com` API 在 2026-12-21 多次超时（一次返回错误 appid 缓存），appdetails 数据沿用 2026-12-20 已核实记录并在来源里注明。
>
> 同日复核：GSC 缺口报告 `keyword-results/shiftatmidnight-gsc-gaps.md`（窗口 2026-11-22→12-19）「该写」0 条；当天 Steam 讨论区其它活跃帖均已被存量页覆盖（`game stutters like crazy on high end pc`→`frame-drops-slow-items-fps-guide` + `pc-performance-guide`；`Last part dificulty`→`final-chase-too-hard-guide`；`OPTION to Unlock in Settings`→`update-1-2-relaxed-hardcore-endless-guide`；`Thieves`→`thieves-shoplifters-guide`；`Give an option to disable Norbert`→`norbert-the-gnome-guide`；`Lost game data since last updates` / `Steam Cloud saves missing on GeForce NOW...`→`save-not-syncing-steam-cloud-guide`；`Disconnected from Host AS HOST` 只作为 rejoin 主题佐证；Arachnophobia 已被昨日 `arachnophobia-mode-guide` 覆盖）。

## 2. 所选问题

**「Shift At Midnight 能不能重连 / 中途加入进行中的 shift（rejoin / join mid-game）」**——现有 83 篇中没有任何一篇覆盖这个搜索意图（grep `rejoin\|midgame\|join.*progress\|late join` 只在 `disconnected-from-host-guide` 第 7 步出现 `Rejoin and verify the world state`，`private-lobby-guide` 出现一次 `rejoins`，无独立问题页；`multiplayer-faq-guide` / `coop-strategy-guide` / `save-system-and-cloud-guide` 均未覆盖）：

- **complaint-driven**：2025-09-30 至 2026-12-20 共 9 个相关 Steam 讨论帖（General / Bugs / Feedback），2026-07-24「Disconnect from server semi-frequently」、2026-07-26「Able to rejoin」（3 回复，含开发者 `hermionekw [developer]` 2026-07-28 回复 `Thanks for the feedback!`）、2026-08-09「Never mind new content...」、2026-08-18「Drop In - Drop Out...」、2026-12-05「Join midgame/Rejoin option」、2026-12-19「Disconnected from Host AS HOST」、2026-12-20「Join Midgame?」——跨 15 个月持续出现、有开发者徽章回应、现有页面零覆盖。
- **system-inventory-driven**：Steam News API 39 条全量检查无 rejoin/reconnect/join-in-progress 条目；appdetails categories 无相关类目；官方 `CAN'T JOIN A LOBBY?`（22 Jul）只覆盖「加入大厅失败」（`networkissues` beta）；`6 PLAYER LOBBIES + FIXES`（23 Jul）只加 6 人上限；`MAJOR UPDATE 1.2`（15 Dec）无重连功能。→ 结论「截至 2026-12-21 无内置 rejoin / join in progress」有官方与社区双面证据；社区 mod `Overtime`（late join，主机控制）标 `[Community]`，非官方。
- 诚实边界：Able to rejoin 帖的开发者回复只是 `Thanks for the feedback!`（不等于承诺/日期）；2025-09-30 帖中 `Have passed this onto the team thank you!` 的回复无开发者徽章、写作 Community；「是否在某些大厅状态下可重进同一 session」标 `[Unconfirmed]`；「appdetails categories」沿用 2026-12-20 读取并注明。

## 3. 新页

- slug：`rejoin-midgame-guide`
- 文件：`shiftatmidnightwiki/content/guides/rejoin-midgame-guide.md`
- title（56 字符）：`Shift At Midnight Rejoin: Can You Join a Game Mid-Shift?`
- description（147 字符）：`Can you rejoin or join a Shift At Midnight game in progress? What players report, what the official lobby fixes cover, and what you can do instead.`
- 字数：lint 口径字母词 **1,315**（800–1,600 区间内、≥1,200）；split words **1,500**（去表格竖线 1,424；800–1,500 口径内）；首段 55 词（40–60）。
- H1：正文含且仅含 1 个 markdown `#` 一级标题（`# Shift At Midnight Rejoin: Can You Join a Game Mid-Shift?`）；模板渲染器丢弃首个 `#` 行、以 `frontmatter.title` 渲染页面唯一 `<h1>`（线上实测 H1 = 1）；lint `h1` 0 告警。H2 ×9、H3 ×5（无跳级）。
- 非文字元素（3 个）：
  1. 原创 SVG 决策图：`shiftatmidnightwiki/public/images/rejoin-midgame-guide-decision.svg`（900×640，英文标注，`<title>`/`<desc>`；XML 校验通过；正文 `![...](/images/rejoin-midgame-guide-decision.svg)` 嵌入 + Figure 1 图注）
  2. 数据表「Dated Player Reports」：8 行数据 × 5 列（Date / Thread / Player / What was said / Outcome）
  3. 数据表「Official Record on Rejoin」：6 行数据 × 3 列（Source / Date / What it says about rejoining）；均 ≥5 行、有列头、每行有来源标记
- 未用竞品截图，未用 AI 生成的假游戏画面。
- related（块状数组，6 个均存在）：`disconnected-from-host-guide` / `multiplayer-faq-guide` / `private-lobby-guide` / `coop-strategy-guide` / `mods-guide` / `save-system-and-cloud-guide`
- 站内上下文链接：`multiplayer-faq-guide`、`disconnected-from-host-guide`、`save-system-and-cloud-guide`、`private-lobby-guide`、`mods-guide`（全部存在）
- 互链回填（仅向 3 篇既有相关页的 `related` 块状数组各追加 1 行 `- rejoin-midgame-guide`，未改其它字段）：`disconnected-from-host-guide.md`、`multiplayer-faq-guide.md`、`private-lobby-guide.md`

## 4. 来源清单（页面 frontmatter `sources`，共 19 条 = Official 10 + Community 8 + Editorial 1）

- **Official ×10**：Steam News API（39 条全量，2026-12-21 读取）；公告「CAN'T JOIN A LOBBY?」（07-22）；公告「6 PLAYER LOBBIES + FIXES」（07-23）；公告「SHIFT AT MIDNIGHT OUT NOW!!」（07-22）；公告「MAJOR UPDATE 1.2」（12-15）；公告「OFFICIAL RELEASE DATE!」（07-10）；讨论帖「Able to rejoin」中 hermionekw `[developer]` 回复（07-28 3:13:29 am PST）；置顶帖「PLEASE REPORT BUGS IN THE SUB FORUM」；Bugs 版置顶「Guide」；Steam appdetails API（2026-12-20 读取）。
- **Community ×8**：讨论帖「Join Midgame?」（12-20）；「Join midgame/Rejoin option」（12-05）；「Disconnected from Host AS HOST」（12-19）；「Disconnect from server semi-frequently」（07-24）；「Never mind new content...」（08-09）；「Drop In - Drop Out Public Matchmaking & Ban/Block List」（08-18）；「BUG report」（2025-09-30，回复 2025-10-08）；Thunderstore「Overtime」mod 页（2026-12-21 抓取）。
- **Editorial ×1**：决策图、两表、workaround 排序与 FAQ 综合。
- **引文核对**：正文引用的 14 条 Steam/Thunderstore 原句（含 `prgoress` 原文拼写）通过脚本对 2026-12-21 抓取的原始 HTML 去标签后逐条命中；作者、时间戳、`[developer]` 徽章（hermionekw 的 `commentthread_author_developer` + `[developer]`）与原始 HTML 一致；官方公告引文来自 2026-12-21 的 Steam News API 响应。

## 5. 验证结果

| 项 | 命令 | 结果 |
|----|------|------|
| 准入 | `node scripts/expansion-targets.mjs --verify shiftatmidnightwiki` | ✅ exit 0（PV30=1334 状态=加码） |
| lint（改动页） | `node scripts/lint-guides.mjs shiftatmidnightwiki --changed` | ✅ exit 0，0 ERROR / 0 WARN（4 篇本次改动：新页 + 3 篇 related 回填） |
| 模板残留 | `node scripts/check-site-residue.mjs shiftatmidnightwiki` | ✅ exit 0（`✓ shiftatmidnightwiki 无模板残留`） |
| seo-check（本地） | `node scripts/seo-check.mjs --site shiftatmidnightwiki`（部署脚本 0d 步） | ✅ exit 0，ERROR 0 / WARN 72（均存量） |
| 广告位（render） | 部署脚本 0/0b/0d 步（未单独跑 render 模式；线上 --live 已通过） | ✅ 部署脚本 0b/0d 通过 |
| 构建 | `cd shiftatmidnightwiki && pnpm install && pnpm build` | ✅ exit 0，`Already up to date`；`✓ Compiled successfully in 886ms`，97/97 static pages，`/guides/rejoin-midgame-guide` 已生成；本地产物 H1=1、SVG 引用 2、H2 9、ad container 2 |
| 部署 | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh ./deploy-wiki-site.sh shiftatmidnightwiki` | ✅ exit 0；新部署 `https://shiftatmidnightwiki-k633wgkr5-zhaoq0103s-projects.vercel.app`；`vercel inspect` 3 次取不到生产别名（显示「未知」，与昨日情况一致），按内容级验证确认生产域为新页；`logs/deploy-log.jsonl` 自动追加 1 行（ts 2026-12-21T21:17:35+0800, status ok）；dashboard 已注册 |
| seo-check（线上） | `node scripts/seo-check.mjs --site shiftatmidnightwiki --live --report .agent/seo-fix-shiftatmidnightwiki.md` | ✅ exit 0，ERROR 0 / WARN 82（均存量项；新页无 ERROR/WARN）；报告写入 `.agent/seo-fix-shiftatmidnightwiki.md` |
| 广告位（线上） | `node scripts/check-ad-slots.mjs shiftatmidnightwiki --live` | ✅ exit 0，`共 1 站，通过 1，失败 0` |
| 线上验证（新页） | `dig +short @1.1.1.1 shiftatmidnightwiki.vercel.app A` → 216.198.79.3；`curl --resolve` | ✅ HTTP 200（86,293 bytes，`text/html`）；`<title>Shift At Midnight Rejoin: Can You Join a Game Mid-Shift? · Shift At Midnight Wiki</title>`；meta description 147 字符命中；H1 计数 1；H2 9；2 张表（16 个 `<tr>`）；`ld+json` 6 处；GA `G-` 命中；正文标记命中（`Join Midgame?` ×4、`Join midgame/Rejoin option` ×4、`Able to rejoin` ×8、`Thanks for the feedback!` ×8、`rejoin-midgame-guide-decision.svg` ×2、`Figure 1` ×4、`Bottom Line` ×4）；页面广告容器（`container-`）2 处 |
| SVG 资源 | `curl --resolve ... /images/rejoin-midgame-guide-decision.svg` | ✅ HTTP 200，`image/svg+xml`，6,409 bytes；XML 可解析、英文标注 |
| sitemap | `curl --resolve ... /sitemap.xml` | ✅ HTTP 200，92 条 `<loc>`（昨日 91 +1），含 `rejoin-midgame-guide`；`/guides` HTTP 200 且包含该 slug（5 处） |
| 相关回填 | `curl --resolve ... /guides/disconnected-from-host-guide` | ✅ HTTP 200，含 `rejoin-midgame-guide` 链接（3 处） |
| 站点可达性 | curl `/`、`/ads.txt` | ✅ 均 HTTP 200 |
| QA quick | 本记录 §6 | ✅ PASS |

## 6. QA 结论（quick 自检）

**QA 结果: ✅ PASS**（新增 1 篇；0 阻断，0 警告）

- **Residue**：`check-site-residue` exit 0；新 md 与 SVG 无 CJK 泄漏（0 个 CJK 字符）、无 TODO/FIXME/lorem/TBD、无他站游戏名/域名残留。
- **编造检测**：正文 14 条引文经脚本与 2026-12-21 抓取的 Steam 讨论帖原始 HTML 去标签后逐条核对命中（含 `prgoress` 原文拼写）；作者、时间戳与原始 HTML `title` 属性一致；`Able to rejoin` 的回复者 hermionekw 确认带 `commentthread_author_developer` 与 `[developer]` 徽章；`BUG report` 的回复者无开发者徽章、页面写作 Community；39 条 Steam News 全量扫描与 6 条官方公告引文为当日实取；Thunderstore Overtime 页文案为当日实取并标 [Community]（第三方 mod）；未虚构修复承诺、发布日期或重连功能；「截至 2026-12-21 无内置 rejoin」同时有官方记录与社区报告支撑。
- **内部链接与 related**：新页 related 6 个、正文站内链接 5 个全部存在；related 块状数组（lint 已验）；3 篇既有页回填 `rejoin-midgame-guide` 后 lint exit 0。
- **写作规格**：title 56 字符（40–60）；description 147 字符（140–160）；md H1 = 1（渲染器去重后线上 H1 = 1）；首段 55 词（40–60）；lint 词数 1,315（≥1,200、800–1,600 区间内）；split 词数 1,500（≤1,500）；H2 9 / H3 5 无跳级。
- **非文字元素**：原创 SVG 决策图（英文标注 + alt + Figure 1 图注，线上 200 `image/svg+xml`，XML 校验通过）+ 2 张数据表（8 行 5 列、6 行 3 列，均 ≥5 行有列头带来源）；未用竞品截图或 AI 假游戏画面。
- **来源**：frontmatter `sources` 19 条 = Official 10 + Community 8 + Editorial 1，满足 ≥2 独立来源且 ≥1 官方；全部为 2026-12-20/21 可达 URL（appdetails 在来源里注明 2026-12-20 读取且当日 API 超时）。
- **基建**：build exit 0（97 static pages）；deploy exit 0；线上新页 200；H1=1；title/meta description 命中；SVG 200；sitemap 含新 slug（92 条）；`/guides` 列出新页；`seo-check --live` exit 0 ERROR 0 / WARN 82；`check-ad-slots --live` exit 0 通过 1/1；GA id 存在、GSC 验证文件在位、dashboard 已注册。
- **一致性**：与 `disconnected-from-host-guide` 分工明确（断线报错与修复 vs 重连/中途加入缺失与替代方案），互链；与 `multiplayer-faq-guide` / `private-lobby-guide` / `mods-guide` 无冲突，未声称官方已确认或承诺 rejoin；未改其它攻略正文（仅 3 篇 related 数组追加 slug）。

## 7. 备注 / 需主 Agent 或人工处理

- **部署**：首次部署即成功（新部署 `shiftatmidnightwiki-k633wgkr5-zhaoq0103s-projects.vercel.app`，exit 0）；`vercel inspect` 3 次仍取不到生产别名（显示「未知」），已按内容级验证确认生产域为新页（title / description / H1=1 / 正文标记 / SVG / 92 条 sitemap 含新 slug / related 回填线上生效）；`rootDirectory PATCH` 失败按脚本设计忽略；`logs/deploy-log.jsonl` 由部署脚本自动追加 1 行。
- **网络限制**：Reddit 在本机返回 Blocked、WebSearch 无 Reddit 结果，本次无 Reddit 来源（与昨日一致，来源为 Steam 讨论区 + Steam News API + Thunderstore）；`store.steampowered.com` API 在 2026-12-21 多次超时，appdetails 沿用 2026-12-20 已核实数据并在 `sources[].date` 明确标注。
- **lint/字数说明**：为同时满足 lint（800–1,600 字母词）与任务 800–1,500 词口径，最终 lint 词数 1,315、split 词数 1,500（去竖线 1,424）；lint 0 WARN。
- **文件未触碰**：未改 `logs/expand-daily.json`、`keyword-results/CANDIDATE-POOL.md`、`keyword-results/*`、`lib/seo-config.ts`、`lib/adsterra-zones.ts`、广告代码、其他攻略正文、其他站点；未做 git add / commit / push（按任务要求由 coordinator 提交）。
- **新增/改动文件（待 coordinator 提交）**：`shiftatmidnightwiki/content/guides/rejoin-midgame-guide.md`（新）、`shiftatmidnightwiki/public/images/rejoin-midgame-guide-decision.svg`（新，注意 `git add -f` 以避开 `public/` 全局忽略）、`shiftatmidnightwiki/content/guides/disconnected-from-host-guide.md`（related +1）、`shiftatmidnightwiki/content/guides/multiplayer-faq-guide.md`（related +1）、`shiftatmidnightwiki/content/guides/private-lobby-guide.md`（related +1）、`logs/expand-shiftatmidnightwiki-2026-12-21.md`（本文件）、`.agent/seo-fix-shiftatmidnightwiki.md`（seo-check `--report` 按任务要求生成；若按 CLAUDE.md 目录规则需挪入 `logs/`，请主 Agent 定夺）。
