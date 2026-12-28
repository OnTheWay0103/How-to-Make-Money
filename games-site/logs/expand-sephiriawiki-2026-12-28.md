# 扩充记录 — sephiriawiki（2026-12-28）

> 任务编号：EXPAND-2026-12-28-sephiriawiki
> 站点：`sephiriawiki`（Sephiria，TEAM HORAY；host: sephiriawiki.vercel.app，Steam appid 2436940）
> 结果：built（新增 1 页 `coop-lag-ping-hit-timing-guide`）
> Gate：`node scripts/expansion-targets.mjs --verify sephiriawiki` → exit 0（`PV30=1109 状态=加码`）

## 1. 选题依据（complaint-driven 为主 + system-inventory 复核）

2026-12-28 抓取：Steam 讨论区 General 第 1–10 页（15 帖/页，页面显示 `total_count: 281`）+ Bug Reports 第 1 页（`total_count: 268`）、Steam 评测列表（English，Most Helpful 全部 + Negative Only 10 条）、Steam News API（100 条全量，appid 2436940）、Steam 商店页 appdetails、Steam 官方 RSS、Reddit（403 不可达，无 Reddit 来源）。

| 面 | 层级 | URL | 抓取日期 | 关键内容 |
|---|---|---|---|---|
| Steam 讨论 — `Ping or hitboxes?`（General，5 回复） | Community | https://steamcommunity.com/app/2436940/discussions/0/565919334592970533/ | 9-09 发帖，5 回复（同日 12:51pm PST 末帖）；12-28 抓取 | OP：`I don't know if it's because I'm usually playing in multiplayer, but I find myself often getting hit by attacks that I feel like shouldn't be connecting, or hit me way earlier than the visuals are indicating.`；`it's so frustrating, especially during particular attacks (like the lasers on the library boss, or the beam-spam attack on the underworld boss) feel almost impossible to dodge properly because of it.`；回复：`Ping is the cause in multiplayer`；`the game has no hitbox issues`；`Ping is the cause in multiplayer, and aside form a few Rotating Laser attacks...`；`Yeah. The ping is a little rough. It's the reason I always take a weapon that can block when I'm not the host. Trying to do 60s with friends without that is just pain.` |
| Steam 讨论 — `disconnect during multiplayer`（General，2 回复） | Community | https://steamcommunity.com/app/2436940/discussions/0/567049039351299984/ | 10-22 发帖，回复 10-29 / 11-14；12-28 抓取 | OP：`Why does a disconnect during multiplayer kick the entire party out of the session?`；`A disconnect should not automatically mean a failed run, especially after more than an hour of progress.`；回复：`unable to finish a single run wit a friend of mine`；`Same thing, we had to give up because i keep getting kicked out of the game` |
| Steam 讨论 — `The game was really laggy tonight.`（General，1 回复） | Community | https://steamcommunity.com/app/2436940/discussions/0/567049039351276124/ | 10-22 发帖 / 同日回帖；12-28 抓取 | `When I host a room, we both experience lag, but when he hosts, only I experience lag.` |
| Steam 负评测 #2（102 helpful，33.6h） | Community | https://steamcommunity.com/id/Dienosaur_/recommended/2436940/ | 8-11；12-28 negative 列表 | `3 times now, me and my friend were an hour or so into the run, and one of the two would have a 2-3 second lag spike, which would conclude the run for the one that wasn't hosting` |
| Steam 负评测 #4（8 helpful，11.5h） | Community | https://steamcommunity.com/id/dama624/recommended/2436940/ | 8-13；12-28 | `we're apparently still doing delay-based netcode in 2026`；`Inputs getting delayed in a game this reflex-heavy is insanely frustrating and unfun` |
| Steam 负评测 #5（7 helpful，46h） | Community | https://steamcommunity.com/id/Pinexy/recommended/2436940/ | 9-06；12-28 | `attacking/blocking and enemy attack hitboxes are all server-sided` |
| Steam 负评测 #8（3 helpful，42.7h） | Community | https://steamcommunity.com/id/ethereality_/recommended/2436940/ | 8-05；12-28 | `The multiplayer when you have >100 ping to the host is INFURIATING`；`In multiplayer with >100 ping, you have to dodge well before the attack would hit you, and even then it feels like luck if you're allowed to dodge the attack or not`；`It feels like i can do the game 80% hitless when i'm hosting, and i'm just in a casino when i'm not`；`If the devs designed the game to be client priority (for hit registration) instead of server priority this would not have been a problem` |
| Steam 负评测 #9（11 helpful，0.2h，已退款） | Community | https://steamcommunity.com/id/allhallows_eve/recommended/2436940/ | 9-28 2025；12-28 | `ping is terrible -- well over 1000 ping`；`when trying to play with friends over long distances, the game is unplayable` |
| Steam 负评测 #6（10 helpful）与 #7（2 helpful） | Community | https://steamcommunity.com/profiles/76561198348516149/recommended/2436940/ · https://steamcommunity.com/id/bananajesus/recommended/2436940/ | 10-07 2025 / 5-19（页面无年份即本年内） | #6：`disconnect resets the whole run which is stupid, make a save point atleast after killing the first boss`；#7：`Multiplayer still crashes in LAN, they can't rejoin`；`the multiplayer crashes ~4 out of 10 times because "the host disconnected" (even if we are connected to the same LAN)` |
| Steam 公告 — `Future Updates Preview`（Network Improvements） | Official | https://store.steampowered.com/news/app/2436940/view/1799088287950279 | 2025-05-12；12-28 News API 读取 | `Sephiria currently uses Steam's built-in multiplayer communication function, but this system has bandwidth limitations (we estimate around 5Mbps).`；`when there are many items communicating in the late game, the bandwidth exceeds this limit, causing communication failures and ping spikes up to 2000ms.`；`we are also considering changing the communication infrastructure to Epic Online Services (EOS) in future patches.`；`This is not yet confirmed` |
| Steam 公告 — `0.11.7 Update` | Official | https://store.steampowered.com/news/app/2436940/view/1830163047257153 | 2026-04-16；12-28 复核 | `To alleviate latency issues, prioritized P2P communication in multiplayer.`；`However, it's difficult to conclude that latency issues have been definitively resolved, and further adjustments may be necessary.`；`If you still experience latency issues post-update, please send your gaming environment details (OS, specifications, network speed, country, VPN usage, etc.) to our email for further investigation.` |
| Steam 公告 — `0.8.12 Update` | Official | https://store.steampowered.com/news/app/2436940/view/1810503566450829 | 2025-09-12；12-28 复核 | `The dagger's 'Parry' has been improved to have judgment bonus in high-latency network environments. (Previously, judgment bonus was only applied to dash invincibility and fury invincibility)` |
| Steam 公告 — `0.12.3 Update` | Official | https://store.steampowered.com/news/app/2436940/view/1836506165564233 | 2026-07-01；12-28 复核 | `we're developing a feature that lets players who disconnected mid-game reconnect if their existing session is still alive.`；`since much of the game's network code has changed, we're conducting QA testing with our partners.` |
| Steam 公告 — `Update 0.5.0` / `0.7.34 Update` / `0.12.0 Update` / `1.0.24 Update` / `1.1.0–1.1.5 Updates` | Official | https://store.steampowered.com/news/app/2436940/view/1791580426094550 · /1799088287983310 · /1832700592786134 · /1840310314344750 · 1.1.5 https://steamcommunity.com/games/2436940/announcements/detail/694279538276827980 | 2025-02-17 / 2025-05-13 / 2026-05-13 / 2026-08-07 / 2026-10-29→12-04 | 0.5.0：`Note: Gameplay may be unstable in high-latency situations, so we recommend playing with friends/players in nearby regions.`；0.7.34：`Mitigated an issue where dash could occasionally be used twice in high latency situations.`；0.12.0：`Fixed an issue where ping icons were not visible in certain locations during multiplayer.`；1.0.24：`Mitigated some network disconnection issues`；1.1.0–1.1.5：`latency`/`P2P`/`netcode` 0 命中；1.1.5 给出日志路径 `C: / Users / {Your_PC_Name} / AppData / LocalLow / TEAMHORAY / Sephiria` 与 `Player.log` |
| Steam 商店页 appdetails | Official | https://store.steampowered.com/api/appdetails?appids=2436940&l=english&cc=us | 12-28 访问 | categories 含 `Multi-player` / `Co-op` / `Online Co-op`（无 local co-op）；`Join forces: Team up with friends in online co-op for up to 4 players and explore the tower together.`；`Sephiria` / `TEAM HORAY` / release `Jul 31, 2026` |

**所选问题**：**「Sephiria 联机卡顿/延迟：为什么非 host 会被提前打到、闪避总是晚半拍——官方的联机传输与延迟处理史、以及能做什么」**。至少 7 条独立 Steam 负评测 + 3 个 Steam 讨论帖（≥3 独立来源）；题目具体；旧页无对应答案。

**system-inventory-driven（第二条路径，复核）**：官方商店页/公告列出的系统清单（Artifacts + Tablets 背包、6 武器、60+ 敌人/10+ Boss、6 章、4 人 online co-op、Hard Mode 60 级、Workshop、Run History、Salvage Station/Magic Fountain）对比站内 49 篇：co-op 相关的「ping/延迟」只有 `multiplayer-connection-fix-guide` 一段泛泛的「host 质量/有线」和 `coop-freeze-recovery-guide` 的一张「Freeze vs. Lag vs. Desync」表；官方 netcode 历史（0.5.0 / 0.8.12 / 0.11.7 / 0.12.3 / 0.12.0 / 0.7.34 / 1.0.24 / 1.1.x）**全站 0 命中**（`P2P` `EOS` `Epic Online` `high-latency` `5Mbps` `2000ms` `judgment bonus` 均为 0）；与 1.1.5 无新 netcode 修复的现状一致，具备可写素材。

**同轮其它候选的取舍**（未写，留作后续轮）：
- `Destiny Progression 99%`（11-14，4 回复）与 `how do i get the last 2% of destiny inscription`（2025-05-06，8 回复）——线索指向 1.1.0 的 Run History 节点；但仅 2 帖，未达 ≥3 独立来源，留待更多证据。
- `dodge chance capped`（10-30，6 回复）——单帖，不足。
- `Controller doesn't work on Mac`（16 回复）—— 已被 12-24 页 `mac-controller-not-working-guide` 覆盖。
- `Stuck On the Table after the 3rd boss`（20 回复）—— 已被 `floor-3-boss-table-trap-guide` / `stuck-soft-lock-recovery-guide` 覆盖。
- `Grimoires and casts keep unbinding`（0 回复）、`Mouse Button 1 stops working intermittently`（4 回复）、`Flourish Staff: Solar Blade DPS nearly halves above ~150% attack speed`（11 回复）—— 单个 bug 帖或属性计算讨论，不足以成页。
- `Photosensitivity`（1 回复）| `Costumes and Stats need to be split`（16）| `Is Defense useless?`（2）| `Toughness Stat`（5）| `Yellow text on yellow background no good for OLED`（12）—— 话题 / 抱怨，无独立搜索意图或已被现有页覆盖（`photosensitivity-flashing-effects-guide`、`costume-stats-and-character-unlocks-guide`、`stats-explained-guide`）。
- `AI Disclosure`（21 回复，12-18）—— 争议讨论，非可写玩法题。

**查重**（站内 49 篇，全站 grep `ping` / `latency` / `lag` / `host` / `P2P` / `netcode` / `delay-based` / `server-side` / `hitbox` / `reconnect` / `EOS` / `0.11.7`）：
- `multiplayer-connection-fix-guide`（8-11）只讲「如何建房/加入 + 通用连接修复（有线、host 质量、防火墙、NAT、版本一致）」，无官方 netcode 历史、无 host/client 时序解释、无武器选择建议。
- `coop-freeze-recovery-guide`（9-12）讲「freeze bug（能动不能打）+ 没有 reconnect + 恢复流程」，只有一张「Freeze vs. Lag vs. Desync」的表把 ping 指向 connection guide，不解决「延迟时序」。
- `price-increase-and-worth-it-guide` 只用一段提到 server-authoritative 和 lag spike，是「值不值」语境，不是 how-to。
- `controls-settings-guide` 的 Co-op Performance 只讲 FPS。
- 全站 grep `netcode` / `delay-based` / `server-side` / `hitbox` 各 1 处（都在 `price-increase` 的叙述里）；`P2P` `high-latency` `EOS` `5Mbps` `2000ms` `judgment bonus` 0 命中。
- **结论：新页 `coop-lag-ping-hit-timing-guide`，与 `multiplayer-connection-fix-guide`（连接与修复总览）和 `coop-freeze-recovery-guide`（freeze + reconnect）分工（「高 ping 下的时序」），正文互链。**

## 2. 新页规格

- 文件：`sephiriawiki/content/guides/coop-lag-ping-hit-timing-guide.md`
- title（56 字符）：`Sephiria Co-op Lag: Why You Get Hit Early and Dodge Late`
- description（149 字符）：`Sephiria co-op lag explained: why players who are not the host get hit early and dodge late, what TEAM HORAY says about P2P, and what actually helps.`
- 字数：lint 口径字母词 **1,497**（800–1,500 内，0 length WARN）；首段 **52 词**（40–60）。
- H1：正文 1 个 markdown `#`；线上渲染 H1 = 1；H2 8 / H3 1，无跳级。
- 非文字元素：原创 SVG `public/images/coop-lag-ping-hit-timing-guide-lag-timeline.svg`（900×640，英文，`<title>`/`<desc>`，0 CJK，xmllint OK，6,580 bytes）+ 2 张数据表（「Official Netcode Timeline」表头 1 行 + 7 个数据行；「What Is Not Lag」表头 1 行 + 3 个数据行；渲染 `<tr>` 合计 12 = 8 + 4）；无竞品截图、无 AI 假游戏画面。
- related（块状数组，6 个均存在）：`multiplayer-connection-fix-guide` / `coop-freeze-recovery-guide` / `coop-guide` / `sword-shield-build-guide` / `hard-mode-guide` / `faq-content`
- 正文站内链接：7 个落点（`coop-freeze-recovery-guide`、`multiplayer-connection-fix-guide`、`sword-shield-build-guide`、`controls-settings-guide`、`coop-guide`、`hard-mode-guide`、`faq-content`，均存在）
- 未改任何既有页（本轮无 related 回填）

## 3. 来源清单（frontmatter `sources` 12 条 = Official 7 + Community 4 + Editorial 1）

- **Official ×7**：`Future Updates Preview`（2025-05-12）、`0.11.7 Update`（2026-04-16）、`0.8.12 Update`（2025-09-12）、`0.12.3 Update`（2026-07-01）、`Update 0.5.0`（2025-02-17）、`1.0.24 Update`（2026-08-07）、Steam store appdetails（2026-12-28，cc=us）。
- **Community ×4**：`Ping or hitboxes?`（2026-09-09）讨论帖、`disconnect during multiplayer`（2026-10-22）讨论帖、`The game was really laggy tonight.`（2026-10-22）讨论帖、Steam 负评测列表（English，negative only）引文合集。
- **Editorial ×1**：时序示意图、建议清单综合。
- **引文核对**：正文 33 段带引号片段对 12-28 抓取原件（News API JSON / appdetails JSON / 讨论 HTML / 评测 HTML）归一化后逐条命中（33/33）；不点名玩家 ID（评测 URL 只作来源），未编造开发者回复；「delay-based / server-side 的内部机制」标 `[Community — Unconfirmed]`，全页 `[Unconfirmed]` 2 处。

## 4. 验证结果

| 项 | 命令 | 结果 |
|----|------|------|
| lint（改动页） | `node scripts/lint-guides.mjs sephiriawiki --changed` | ✅ exit 0，`全部通过 ✅`（1 篇，0 ERROR / 0 WARN） |
| 模板残留 | `node scripts/check-site-residue.mjs sephiriawiki` | ✅ `✓ sephiriawiki 无模板残留`，exit 0 |
| seo-check（本地） | `node scripts/seo-check.mjs --site sephiriawiki` | ✅ exit 0，ERROR 0 / WARN 96（均存量，新页无条目） |
| 构建 | `cd sephiriawiki && pnpm build` | ✅ exit 0（63/63 static pages，`/guides/coop-lag-ping-hit-timing-guide` 已生成；产物 H1=1、H2=8、tables=2、tr=12、SVG 引用 2、广告容器 1） |
| 部署 | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh deploy-wiki-site.sh sephiriawiki` | ✅ exit 0 ×2（第 1 次 `sephiriawiki-9wl850io9-...` 08:21；第 2 次措辞修正后 `sephiriawiki-nbdhkat1z-...` 08:25，最终生效）；最终新部署 `https://sephiriawiki-nbdhkat1z-zhaoq0103s-projects.vercel.app`，`dpl_AGF63fZbrncwd7HDnr7EZEFqPisg`；脚本内 `vercel inspect` 取不到 alias「未知」→ 改用 `vercel inspect sephiriawiki.vercel.app` 确认 alias 指向本部署，status Ready，并按内容级验证补证）；`logs/deploy-log.jsonl` 追加 2 行 `status:"ok"`（08:21:18 与 08:25:14） |
| seo-check（线上） | `node scripts/seo-check.mjs --site sephiriawiki --live --report logs/seo-fix-sephiriawiki.md` | ✅ exit 0，ERROR 0 / WARN 107（均存量；报告中 `coop-lag-ping-hit-timing` 0 条）；无结构层 ERROR |
| 广告位（线上） | `node scripts/check-ad-slots.mjs sephiriawiki --live` | ✅ exit 0，`共 1 站，通过 1，失败 0` |
| 线上验证（新页） | `dig +short @1.1.1.1 sephiriawiki.vercel.app`（64.29.17.67）+ `curl --resolve ... /guides/coop-lag-ping-hit-timing-guide` | ✅ HTTP 200（81,048 bytes）；`<title>` = `Sephiria Co-op Lag: Why You Get Hit Early and Dodge Late · Sephiria Wiki`；description 命中；H1=1；H2=8；tables=2；`<tr>`=12；SVG 引用 2；广告容器 1；`Host Timing, Client Delay` 命中 |
| 线上验证（SVG） | `curl --resolve ... /images/coop-lag-ping-hit-timing-guide-lag-timeline.svg` | ✅ HTTP 200，`image/svg+xml`，6,580 bytes（与本地字节一致） |
| sitemap | 生产域 `/sitemap.xml` | ✅ HTTP 200，58 条 `<loc>`（= 50 篇 + 静态页），含 `/guides/coop-lag-ping-hit-timing-guide` 1 次 |
| `/guides` 列表 | 生产域 `/guides` | ✅ HTTP 200，含 `coop-lag-ping-hit-timing-guide` 1 次 |
| 首页 | 生产域 `/` | ✅ HTTP 200 |

## 5. 备注 / 需主 Agent 或人工处理

- **待主 Agent 提交**（本轮未 git add / commit / push）：`sephiriawiki/content/guides/coop-lag-ping-hit-timing-guide.md`（新）、`sephiriawiki/public/images/coop-lag-ping-hit-timing-guide-lag-timeline.svg`（新，建议 `git add -f`，public/ 规则）、`logs/expand-sephiriawiki-2026-12-28.md`、`logs/qa-expand-sephiriawiki-2026-12-28.md`、`logs/seo-fix-sephiriawiki.md`（脚本 `--report` 覆盖生成，12-26 的旧版被本次 12-28 报告覆盖）、`logs/deploy-log.jsonl`（部署脚本自动追加 1 行）。
- **未发现结构层 ERROR**；`logs/seo-fix-sephiriawiki.md` 头部日期为脚本输出的 2026-12-28，ERROR 0 / WARN 107。
- **网络限制**：Reddit 403 不可达，无 Reddit 来源；Steam 评测 API（appreviews）302 → 首页，未取到；改用 steamcommunity.com 的 `reviews/`（Most Helpful）与 `negativereviews/`（Negative Only）页面抓取 10 条负评测，页面分页/排序参数似乎被缓存，只拿到同一页 10 条；`store.steampowered.com` 的 appdetails 需用 `dig @1.1.1.1` 拿到 IP 后 `--resolve` 访问（本机 DNS 污染，裸 curl 超时）。
- **数据口径提示**：官方对延迟只到「Steam 内建传输 ~5Mbps 带宽上限、late game ping 可到 2000ms、考虑 EOS 未确认、0.11.7 优先 P2P、0.8.12 匕首 Parry 高延迟判定加成、0.5.0 建议同区域游玩」这一层，**没有**官方说明「delay-based / server-sided hitbox」；这些写为 `[Community — Unconfirmed]`。1.1.5（12-04）为最新构建，官方公告无新 netcode 修复。
- **未触碰**：其他站点、`lib/`、广告组件、`keyword-results/*`、`CANDIDATE-POOL.md`、`logs/expand-daily.json`、`STATS-游戏站点统计.md`、`build-history.json`、`logs/qa-report.md`、`logs/pending-deploys.md`；未改任何既有攻略页；未 git add / commit / push。
