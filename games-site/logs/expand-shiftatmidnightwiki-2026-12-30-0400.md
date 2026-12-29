# 扩充记录 — shiftatmidnightwiki（2026-12-30 04:00 轮）

> 任务编号：EXPAND-2026-12-30-0400-shiftatmidnightwiki
> 站点：`shiftatmidnightwiki`（Shift At Midnight，合作恐怖/侦探）
> 结果：built（新增 1 页）

> 准入检查：`node scripts/expansion-targets.mjs --verify shiftatmidnightwiki` → exit 0（PV30=1452，状态=加码）。

## 1. 选题依据（两条路径都跑）

2026-12-30 抓取 Steam 讨论区 General / Bugs / Feedback 三个分版 fp1–fp5 列表（各 15 条/页，共 213 个去重主题），逐个解析 12 月活跃帖（26–29 日的新帖与相关旧帖）的正文与全部回复；Steam 讨论搜索（`/discussions/search/?q=`）本轮连续 429，未取到结果；Steam News API（39 条全量）重读；`store.steampowered.com` appdetails 本轮可达（104.83.198.104 等 IP 200），全游戏 app 3722330 与 demo app 4050060 都抓到；Steam 商店页（主游戏与 demo 页）可达；`help.steampowered.com` 经 `--resolve` 可达（Steam Support FAQ 2 篇）；`partner.steamgames.com/doc/store/application/demos` 可达；Steam 评测 API（`/appreviews/3722330`）返回 302 未取到，未用；本机 Reddit 未重试：

| 面 | 层级 | URL | 抓取日期 | 关键内容 |
|---|---|---|---|---|
| Steam 讨论 — `Confusion on payment`（General） | Community | https://steamcommunity.com/app/3722330/discussions/0/743821210434124971/ | 12-26 发帖；12-28 回复；12-30 抓取 | KodaBear8T（26 Dec 2026 7:42:31 pm PST）：`I had played this game a couple months back and when i look into playing it today it says i need to pay is that a new detail or is that something that i had already done`；Mursa 回复（28 Dec 2026 5:24:22 pm PST）：`It means you have either a) bought it on different account b) refunded it c) deleted game permanently from your collection d) played demo/playtest Check the Help > Support section for more information.`；无 developer 徽章、无开发者回复 |
| Steam 讨论 — `cant find game`（Bugs） | Community | https://steamcommunity.com/app/3722330/discussions/1/743821210434132239/ | 12-26 发帖；12-30 抓取 | 同一账号 KodaBear8T 约 2 小时后跨版再发：`I played this game a few months back and i go to play it today and it says i need to pay for it again`；0 回复 |
| Steam 商店页 — Shift At Midnight（app 3722330） | Official | https://store.steampowered.com/app/3722330/Shift_At_Midnight/ | 12-30 抓取 | `Buy Shift At Midnight` `SPECIAL PROMOTION! Offer ends 4 January -10%`；`Demo Available` `Download Demo`（`steam://install/4050060`）；`Recent Reviews: Very Positive (907) - 87% of the 907`；`English Reviews: Very Positive (6,619) - 94% of the 6,619`；`Release Date: 22 Jul, 2026`；`Developer: Bun Muen` `Publisher: Kwalee` |
| Steam appdetails — 主游戏（app 3722330） | Official | https://store.steampowered.com/api/appdetails?appids=3722330&l=en | 12-30 抓取 | `type: game`、`is_free: false`、`price_overview.discount_percent: 10`（RUB 465→418）、`demos: [{"appid":4050060}]`、`package_groups` 只有 1 个付费选项、categories 含 `Family Sharing` / `Steam Cloud` / `Stereo Sound` |
| Steam appdetails — demo（app 4050060） | Official | https://store.steampowered.com/api/appdetails?appids=4050060&l=en | 12-30 抓取 | `name: Shift At Midnight Multiplayer Demo`、`type: demo`、`is_free: true`、`release_date: 29 Sep, 2025`、`Game demo` 类别；详细描述：`This demo limits the gameplay to three pre-scripted shifts, while the full game will contain 13 randomly generated shifts.`、`a limited set of tools and weapons`；无 price_overview |
| Steam 商店页 — Multiplayer Demo（app 4050060） | Official | https://store.steampowered.com/app/4050060/Shift_At_Midnight_Multiplayer_Demo/ | 12-30 抓取 | 购买块 `Free Demo` `Play Shift At Midnight Multiplayer Demo`；`Released 29 Sep, 2025`；`Recent Reviews: Very Positive (28) - 89% of the 28`；`English Reviews: Overwhelmingly Positive (4,894) - 99% of the 4,894` |
| Steam Support — `Steam Is Asking Me To Purchase a Game I Already Paid For` | Official | https://help.steampowered.com/en/faqs/view/7769-7771-818A-AAD1 | 12-30 抓取 | `If you have not recently purchased a game please see the Games are Missing from the Library article for instructions.`；`Steam may allow you to play the game while it is in the process of authorizing your credit card.`；`In the event that your credit card purchase is declined, Steam will remove the games from the Library list. The next time you try to play the game, Steam will ask if you want to attempt the purchase again.`；`You must make a valid purchase in order to play if your payment was declined for any reason.` |
| Steam Support — `Games Are Missing from my Library` | Official | https://help.steampowered.com/en/faqs/view/78F3-4DEB-80B4-E346 | 12-30 抓取 | `you are most likely logged into the wrong Steam account.`；`the issue is most likely that your filter is set incorrectly.`；`View > Hidden Games`；`Right-click the game > select Manage > Remove from Hidden`；收据 / purchase history 指引 |
| Steamworks — Demos 文档 | Official | https://partner.steamgames.com/doc/store/application/demos | 12-30 抓取 | `Demos are a separate App ID that is associated with your full game's App ID.`；`Steam has the ability to provide free demos for your customers so that they can try before they buy.` |
| Steam 公告 `A New Update On Release` | Official | https://store.steampowered.com/news/app/3722330/view/1834602721200279 | 6-08 发布；12-30 经 News API 重读 | `we have locked in the price at $9.99 AND there will be a launch discount on top.`；`now targeting the second half of July` |
| Steam 公告 `SHIFT AT MIDNIGHT TOMORROW!!! 11:00 AM EDT` | Official | https://store.steampowered.com/news/app/3722330/view/1838407329268961 | 7-21 发布；12-30 经 News API 重读 | `How much will it cost? $9.99 USD with a Launch Discount.`；`STORY MODE: 13 Nights.` |
| Steam 公告 `STEAM AWARDS FINALIST` | Official | https://store.steampowered.com/news/app/3722330/view/1852363463731385 | 12-17 发布；12-30 经 News API 重读 | `the Steam Winter Sale is running until January 4th, 2027 so you can grab Shift At Midnight with a 10% discount!` |
| Steam 公告 `MULTIPLAYER DEMO OUT NOW!` / `UPDATED DEMO THIS STEAM NEXT FEST` | Official | https://store.steampowered.com/news/app/3722330/view/1811772772369596 · https://store.steampowered.com/news/app/3722330/view/1825093633195298 | 2025-09-29 / 2026-02-23 发布；12-30 经 News API 重读 | demo 上线（链接 4050060）；demo 2-23 大更新（Spin Wheel、九语本地化等） |
| Steam News API — 39 条全量 | Official | https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json | 12-30 读取 | 39 条；扫 `demo` / `playtest` / `free weekend` / `price` / `purchase` / `ownership`：无计费/所有权 bug 公告、无正式版免费周末；最新 `STEAM AWARDS FINALIST`（12-17）、最新玩法 `MAJOR UPDATE 1.2`（12-15） |
| GSC 查询（`logs/gsc-raw.json`，窗口 11-30→12-27） | 站内数据 | — | 12-30 读取 | `is shift at midnight free on steam`（3 曝光，位置 7.3）、`is shift at midnight free`（2 曝光）、`is shift at midnight free on xbox`（5 曝光）、`how long is shift at midnight demo`（4 曝光）、`shift at midnight demo vs full game`（1 曝光）、`shift at midnight price`（7 曝光，位置 9.0）——均无对应站内页 |
| 讨论区其它 12 月帖 & 本地抓取页 | Community | https://steamcommunity.com/app/3722330/discussions/0/ · /1/ · /2/ | 12-30 抓取 | 逐条核对后未选：`The side pistol ... sound is only at the right headphone`（12-28 1 条 0 回复，单条无官方，太薄）、`Endless mode resuming saves items disappear`（12-28，1 条 0 回复，`coop-items-disappearing-guide` 已写）、`Game doesnt Autosave`（12-28，1 条 0 回复，`save-not-syncing-steam-cloud-guide` 已写）、`Steam Cloud saves missing on GeForce NOW`（12-17，`save-not-syncing-steam-cloud-guide` 已写）、`suddenly cant interact with some items`（12-17，1 条 0 回复）、`Game Crashing while attempting to join friend lobby`（12-19 5 人，`multiplayer-faq-guide` 已写 6 人 lobby 风险）、`driver had a report card`（12-24，1 条回复解释 "She's talking about her kid" — 不是 bug，太薄）、`Difference between POST-STORY MODE and RELAXED ENDLESS.`（12-28，上一轮 `pulse-scanner-heartbeat-doppelganger-guide` 已写）、`Side pistol` / `game stutters` / `GPU crashes` / `mic` / `il2cpp` / `translation` 等均已有专页 |

**所选问题（满足具体/缺口/有搜索证据 + 官方硬事实）**：**「Shift At Midnight 让玩家再次付费（says I need to pay / pay again）：免费 demo 是独立免费 app 4050060，正式版是付费 app 3722330；demo 只有三段脚本班（three pre-scripted shifts），玩 demo ≠ 拥有正式版」**
- 玩家侧：KodaBear8T 12-26 在 General + Bugs 两个版跨发同题帖（`Confusion on payment` / `cant find game`），28 日得到 1 条指名 4 种原因的社区回复（different account / refunded / deleted permanently / played demo/playtest）；无开发者回复。
- 官方侧硬事实齐全：主游戏 appdetails `is_free:false` + demo appdetails `is_free:true, type:demo`；主商店页 `SPECIAL PROMOTION! Offer ends 4 January -10%` 与 `Demo Available` 按钮（4050060）；6-08 公告锁价 `$9.99`；12-17 公告冬促 10% 到 2027-01-04；Steam Support 2 篇 FAQ（已付费仍被要求购买 / 库中找不到游戏）+ Steamworks Demos 文档（demo = separate App ID）；39 条新闻全量无计费/所有权 bug 记录。
- 与站内既有 93 篇全部不重复：`grep -il "pay again|need to pay|Confusion on payment|playtest"` 0 命中；没有 demo vs full game 专页；`faq-content` 只在首段提一句 free demo、价格段只写 $9.99 + launch discount（未提冬促 10%、未提 demo 是独立 app、未提 demo 三步脚本）；`save-system-and-cloud-guide` 只提 demo 的 Proton prefix、未提 appid；`4050060` / `Multiplayer Demo` 站内 0 命中。
- 搜索侧证据：GSC `is shift at midnight free on steam`（3 曝光，位置 7.3）、`is shift at midnight free`（2）、`how long is shift at midnight demo`（4）、`shift at midnight demo vs full game`（1）、`shift at midnight price`（7 曝光，位置 9.0）——全部 0 点击，无专页承接。
- 另：`expansion-targets --verify` 通过（PV30=1452）；昨日 04:00 / 21:00 轮刚写 `translation-errors-wrong-clues-guide` / `pulse-scanner-heartbeat-doppelganger-guide`，本页与它们主题无重叠。

## 2. 新页规格

- 文件：`shiftatmidnightwiki/content/guides/pay-again-demo-vs-full-game-guide.md`
- title（51 字符）：`Shift At Midnight Says Pay Again? Demo vs Full Game`
- description（160 字符）：`Shift At Midnight says you need to pay again? The free demo is a separate app, the full game is paid. What the ownership records and Steam Support say to check.`
- 字数：lint 口径字母词 **1,498**（800–1,500 内，lint 0 length WARN）；首段 **51 词**（40–60）。
- H1：正文 1 个 markdown `#`；构建产物与线上渲染 H1 = 1；H2 11 / H3 5，无跳级。
- 非文字元素：原创 SVG `public/images/pay-again-demo-vs-full-game-guide-flow.svg`（900×860，英文，`<title>`/`<desc>`，0 CJK，XML 通过，10,669 bytes）+ 2 张数据表（5 行日期报告表 Date / Platform / Thread / Player / What was posted / Status；2 行 app 对照表 Steam entry / App ID / Type / Price / Content，带来源标记）；无竞品截图、无 AI 假游戏画面。
- related（块状数组，6 个均存在）：`faq-content` / `save-system-and-cloud-guide` / `save-not-syncing-steam-cloud-guide` / `beginner-guide` / `multiplayer-faq-guide` / `update-1-2-relaxed-hardcore-endless-guide`
- 正文站内链接 5 条（5 个不同 slug）：`faq-content`、`save-system-and-cloud-guide`、`save-not-syncing-steam-cloud-guide`、`beginner-guide`、`update-1-2-relaxed-hardcore-endless-guide`（均存在）
- 未改任何既有页（本轮无 related 回填）

## 3. 来源清单（frontmatter `sources` 16 条 = Official 13 + Community 2 + Editorial 1）

- **Official ×13**：Steam 商店页 3722330、appdetails 3722330、appdetails 4050060、Steam 商店页 4050060、Steam Support FAQ 7769-7771-818A-AAD1、Steam Support FAQ 78F3-4DEB-80B4-E346、Steamworks Demos 文档、公告 `SHIFT AT MIDNIGHT TOMORROW!!!`（7-21）、`A New Update On Release`（6-08）、`STEAM AWARDS FINALIST`（12-17）、`MULTIPLAYER DEMO OUT NOW!`（2025-09-29）、`UPDATED DEMO THIS STEAM NEXT FEST`（2026-02-23）、Steam News API 39 条全量扫描（12-30）。
- **Community ×2**：Steam 讨论 `Confusion on payment`（12-26 OP + 12-28 回复）、`cant find game`（12-26 OP，0 回复）。
- **Editorial ×1**：检查顺序、app 对照表、`do not rebuy before checking` 规则、FAQ 综合。
- **引文核对**：正文带引号片段（≥3 字符）对 12-30 抓取的 2 个线程 HTML / Steam 商店页 / demo 商店页 / appdetails JSON / 2 篇 Steam Support FAQ（JSON 转义解码后）/ Steamworks 文档 / News API JSON 逐条比对，**全部命中**（"Games Are Missing from my Library" 官方标题原文、`it says i need to pay is that a new detail...`、`i go to play it today and it says i need to pay for it again`、Mursa 四点回复、`Demos are a separate App ID...`、`This demo limits the gameplay to three pre-scripted shifts...`、`we have locked in the price at $9.99 AND there will be a launch discount on top.`、`$9.99 USD with a Launch Discount.`、`the Steam Winter Sale is running until January 4th, 2027 so you can grab Shift At Midnight with a 10% discount!`、`SPECIAL PROMOTION! Offer ends 4 January -10%`、Steam Support 各句、`View > Hidden Games`、`Right-click the game > select Manage > Remove from Hidden` 等）；原帖拼写（`cant find game`、小写 `i`、`goed` 未引）按原文保留。

## 4. 验证结果

| 项 | 命令 | 结果 |
|----|------|------|
| 静态检查（inline） | 内联 node | ✅ title 51 / desc 160 / H1 1 / related 块状 6 个均存在 / 首段 51 词 / 词数 1,498 / H2 11 H3 5 无跳级 / 表格 2 张（第二张 2 数据行，第一张 5 数据行）/ 内链 5 个 slug 均存在 / sources 16 = Official 13 + Community 2 + Editorial 1 / 正文 0 CJK |
| lint（改动页） | `node scripts/lint-guides.mjs shiftatmidnightwiki --changed` | ✅ exit 0，`8 篇（本次改动）`，`0 ERROR / 2 WARN`（2 WARN 均为存量页 faq-content / final-chase-too-hard-guide 的 [h1]；新页 0 条） |
| 模板残留 | `node scripts/check-site-residue.mjs shiftatmidnightwiki` | ✅ exit 0（`✓ shiftatmidnightwiki 无模板残留`）；新 md / SVG 均 0 个 CJK 字符；无 `TODO/FIXME/lorem/TBD`、无 Hugo shortcode |
| 构建 | `cd shiftatmidnightwiki && pnpm build` | ✅ exit 0（107/107 static pages，`.next/server/app/guides/pay-again-demo-vs-full-game-guide.html` 已生成；本地渲染 H1=1、H2=11、H3=7、table=2、tr=9、SVG 引用×2、`container-`×2） |
| 部署 | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh ./deploy-wiki-site.sh shiftatmidnightwiki` | ✅ exit 0（新部署 `https://shiftatmidnightwiki-12g6spe1t-zhaoq0103s-projects.vercel.app` → 生产 `shiftatmidnightwiki.vercel.app`）；script 第 0d 步本地 SEO 通过（ERROR 0 / WARN 70）；alias 读取「未知」，按内容级验证确认；`logs/deploy-log.jsonl` 追加 1 行 `status:"ok"`（04:10:29） |
| seo-check（线上） | `node scripts/seo-check.mjs --site shiftatmidnightwiki --live --report logs/seo-fix-shiftatmidnightwiki.md` | ✅ exit 0，`ERROR 0 / WARN 80`（均存量，新页 0 条）；`logs/seo-fix-shiftatmidnightwiki.md` 内容与 HEAD 一致（git 无 diff） |
| 广告位（线上） | `node scripts/check-ad-slots.mjs shiftatmidnightwiki --live` | ✅ exit 0；`共 1 站，通过 1，失败 0` |
| 线上验证（新页） | `dig @1.1.1.1 shiftatmidnightwiki.vercel.app` → 64.29.17.131；`curl --resolve` | ✅ HTTP 200（85,075 bytes）；title = `Shift At Midnight Says Pay Again? Demo vs Full Game · Shift At Midnight Wiki`；description meta = 160 字符命中；H1=1；H2=11；H3=7；tables=2；tr=9；SVG 引用 2；广告容器 2（含 `container-`）；`the Steam Winter Sale is running until January 4th, 2027` / `It means you have either a) bought it on different account` / `SPECIAL PROMOTION! Offer ends 4 January -10%` / `Demos are a separate App ID` / `Figure 1` / `Bottom Line` 命中；canonical 指向自身 |
| SVG 资源 | `curl --resolve ... /images/pay-again-demo-vs-full-game-guide-flow.svg` | ✅ HTTP 200 `image/svg+xml` 10,669 bytes，与本地文件 `diff` 一致，XML 可解析 |
| sitemap / `/guides` | curl | ✅ `sitemap.xml` 102 条 `<loc>` 含新 slug；`/guides` 列出新页（HTTP 200） |

## 5. 备注 / 需主 Agent 或人工处理

- **本轮已提交**：`shiftatmidnightwiki/content/guides/pay-again-demo-vs-full-game-guide.md`（新）、`shiftatmidnightwiki/public/images/pay-again-demo-vs-full-game-guide-flow.svg`（新，需 `git add -f`，若被 gitignore 静默排除请复核）、`logs/expand-shiftatmidnightwiki-2026-12-30-0400.md`、`logs/qa-report-shiftatmidnightwiki-0400.md`。
- **未提交的共享文件**：`logs/deploy-log.jsonl` 本轮由部署脚本追加了 `shiftatmidnightwiki ... status:"ok"` 1 行，但该文件同时被并行 agent 追加了 `sephiriawiki` 行（本轮开始前已是 modified 状态），按任务要求**未 git add**，由主 Agent 处理。`logs/seo-fix-shiftatmidnightwiki.md` 由脚本 `--report` 重新生成但内容与 HEAD 一致（git 无 diff）。
- **网络限制**：Steam 讨论列表/线程经 `--resolve steamcommunity.com:443:23.41.37.9` 可达；讨论搜索页连续 429 未取到；Steam 评测 API（`/appreviews/3722330`）返回 302 未取到（未用）；`help.steampowered.com` 经 `--resolve 118.215.84.174` 可达；`partner.steamgames.com` 经 `--resolve` 可达；`store.steampowered.com` appdetails/商店页/demo 页本轮 104.83.198.104 可达；Reddit 未重试。
- **官方/事实标注**：`hermionekw` / `Bun Muen` 为公告作者名照引；Mursa 回复无 developer 徽章 → 标 `[Community]`，未当官方；"It's not in my library" 恢复路径在 12-30 只找到 Steam 社区讨论描述、未找到独立 Valve FAQ 文章 → 正文明确写 `documented in Steam community threads, not a Valve FAQ article we could fetch on 30 December 2026`，标 `[Community]`；商店页与 appdetails 读到的价格是本地货币（¥ 38.00→34.20 / RUB 465→418），正文只写 `$9.99 USD`（官方公告原文）与 `10%`、`Offer ends 4 January`（页面原文），不写本地币价；"13 randomly generated shifts" 出自 demo appdetails 的详细描述句，正文按引文处理。
- **清理**：本轮抓取原件在 `/tmp/shift-20261230/`（仓库外临时抓取文件，未删）。
- **未触碰**：其他站点、`lib/`、广告组件、`keyword-results/*`、`CANDIDATE-POOL.md`、`logs/expand-daily.json`（主 Agent 处理）、`STATS-游戏站点统计.md`、`build-history.json`、`logs/qa-report.md`、`logs/pending-deploys.md`；未改任何既有攻略页；未 push。
