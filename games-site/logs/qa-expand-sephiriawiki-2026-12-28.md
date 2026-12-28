# QA (quick) — sephiriawiki — 2026-12-28

## 范围

- 本轮变更：新增 1 篇 `content/guides/coop-lag-ping-hit-timing-guide.md`；新增 1 个原创 SVG `public/images/coop-lag-ping-hit-timing-guide-lag-timeline.svg`；未改任何既有页
- 线上：https://sephiriawiki.vercel.app/guides/coop-lag-ping-hit-timing-guide
- 构建报告：`logs/expand-sephiriawiki-2026-12-28.md`

## 结果

**QA: ✅ PASS（1/1 页；0 🔴 阻断 / 0 🟡 警告）**

> 页面内容来自 Steam 官方公告（News API 原文）+ Steam 讨论帖 + Steam 负评测列表；引文全部逐字核对；非官方内容全部标 `[Community]` / `[Unconfirmed]`；未虚构机制/数值/开发者回复。

| 检查项 | 结果 | 证据 |
|---|---|---|
| Residue 扫描 | ✅ | `node scripts/check-site-residue.mjs sephiriawiki` → `✓ sephiriawiki 无模板残留`，exit 0；新 md / SVG 均 0 个 CJK 字符；无 `TODO/FIXME/lorem/TBD`、无 Hugo shortcode |
| 虚构检测（具名实体） | ✅ | 正文中的专名均有源：`Steam's built-in multiplayer communication function`、`Epic Online Services (EOS)`、`5Mbps`、`2000ms`、`P2P`、`judgment bonus`（0.8.12）、`Parry`、`Dashboard` 无；未编造 Boss/武器/数值；未点名玩家 ID（负评测仅以「negative review, 日期」标注，URL 在 sources 里） |
| 引文逐字核对 | ✅ | 正文 33 段带引号片段对 12-28 抓取原件（News API JSON / appdetails JSON / Steam 讨论 HTML html.unescape 后 / 负评测 HTML）归一化后逐条命中（**33/33**）；官方引文含弯引号 `it’s difficult to conclude...` 已按原文用 `’`；曾发现并修正 3 处：`"that hit me before it touched me"`（自述改非引号）、`"not definitively resolved"`（改原文 `"it’s difficult to conclude that latency issues have been definitively resolved"`）、`"uses Steam's built-in..."`（补 `Sephiria currently` 前缀） |
| 引文日期/回复数 | ✅ | `Ping or hitboxes?`：OP **9 Sep 2026 @ 2:23am PST**、5 条回复（末帖 9 Sep 12:51pm PST）；`disconnect during multiplayer`：OP **22 Oct 2026 @ 1:34pm PST**、2 回复（10-29 / 11-14）；`The game was really laggy tonight.`：OP **22 Oct 2026 @ 8:22am PST**、1 回复（10-22）；负评测日期为页面 `Posted:` 字段（8-11 / 8-13 / 9-06 / 8-05 / 9-28 2025 / 10-07 2025 / 5-19）；正文写的 `[Community — ..., 日期]` 与之一致 |
| 官方数据范围限定 | ✅ | News API（100 条全量，appid 2436940）中 0.5.0 / 0.8.12 / 0.11.7 / 0.12.3 / 0.7.34 / 0.12.0 / 1.0.24 原文逐条命中；1.1.0–1.1.5 的 `latency` / `p2p` / `netcode` 各 0 次（已核）；1.1.5 为最新构建（2026-12-04，RSS 生成于 12-27）；appdetails（12-28，cc=us）：categories `Multi-player` / `Co-op` / `Online Co-op`，无 local co-op |
| 官方「未提」的限定 | ✅ | 正文只说「no announcement through 1.1.5 says the timing is fixed」= 对已读公告的否定性事实；不扩大到「官方永远不会修」；「delay-based / server-sided 的内部机制」写 `[Community — Unconfirmed]`、「not documented by TEAM HORAY」 |
| 内部一致性 | ✅ | 与 `multiplayer-connection-fix-guide`（`1–4 player online co-op`、P2P）一致；与 `coop-freeze-recovery-guide`（reconnect 为 0.12.3 公告所说「开发中」）一致；与 `controls-settings-guide`（Co-op Performance 讲 FPS）不冲突；未与 `price-increase-and-worth-it-guide` 的 server-authoritative 一句冲突（同向） |
| 来源 | ✅ | 12 条 `sources` = Official 7（Future Updates Preview、0.11.7、0.8.12、0.12.3、0.5.0、1.0.24、Steam store appdetails）+ Community 4（3 个讨论帖 + 负评测列表）+ Editorial 1；全部有 URL + 日期（含 accessed 2026-12-28）+ 核实文本 |
| 写作规格 | ✅ | title 56 字符（40–60）；description 149 字符（140–160）；md H1 = 1（线上渲染 H1 = 1）；首段 52 词（40–60）；lint 改动 0 ERROR / 0 WARN；lint 词数 **1,497**（800–1,500 内）；H2 8 / H3 1，无跳级 |
| 非文字元素 | ✅ | 原创 SVG `public/images/coop-lag-ping-hit-timing-guide-lag-timeline.svg`（900×640，英文，`<title>`/`<desc>`，0 CJK，xmllint 通过，6,580 bytes；线上 200 `image/svg+xml` 6,580 bytes，与本地字节一致）；正文 2 张数据表（表 1「Official Netcode Timeline」表头 1 + 7 数据行；表 2「What Is Not Lag」表头 1 + 3 数据行；渲染 `<tr>` 12）；未用竞品截图或 AI 假游戏画面 |
| 批量痕迹 | ✅ | 单篇新稿，非模板复制 |
| 内部链接与 related | ✅ | related 6 个（`multiplayer-connection-fix-guide` / `coop-freeze-recovery-guide` / `coop-guide` / `sword-shield-build-guide` / `hard-mode-guide` / `faq-content`）均存在、块状数组；正文站内链接 7 个落点均存在（另 links `sword-shield-build-guide`、`controls-settings-guide`、`coop-guide`、`hard-mode-guide`、`faq-content`）；线上 `/guides` 列表与 sitemap 均含新页 |
| lint | ✅ | `node scripts/lint-guides.mjs sephiriawiki --changed` → exit 0，`全部通过 ✅`（1 篇）；`--json` → `{"files":1,"errors":[],"warns":[]}`；全站 `lint-guides.mjs sephiriawiki` → exit 0，0 ERROR / 13 WARN（均存量 `h1`，新页不在其中） |
| 广告位 | ✅ | `node scripts/check-ad-slots.mjs sephiriawiki --live` → exit 0，`共 1 站，通过 1，失败 0`；新页线上 `id="container-"` ×1 |
| SEO 检查（线上） | ✅ | `node scripts/seo-check.mjs --site sephiriawiki --live --report logs/seo-fix-sephiriawiki.md` → **exit 0**，ERROR 0 / WARN 107；WARN 分类：`P-DESC-LEN`×34、`P-TITLE-LEN`×25、`P-WORDS`×25、`P-LEAD-LEN`×10、`L-TITLE-LEN`×5、`L-CANONICAL`×4、`L-DESC-LEN`×2、`S-CANONICAL-STATIC`×1、`P-INTERNAL`×1 —— 全部存量，findings 中 `coop-lag-ping-hit-timing` 0 条；无结构层 ERROR |
| 线上验证 | ✅ | `dig +short @1.1.1.1 sephiriawiki.vercel.app` → `64.29.17.67`；`curl --resolve sephiriawiki.vercel.app:443:64.29.17.67 https://sephiriawiki.vercel.app/guides/coop-lag-ping-hit-timing-guide` → **HTTP 200**，81,048 bytes；`<h1` ×1；H2 8；`<tr>` 12；tables 2；SVG 引用 2；广告容器 1；`<title>` = `Sephiria Co-op Lag: Why You Get Hit Early and Dodge Late · Sephiria Wiki`；description 命中；`Host Timing, Client Delay` 命中 |
| sitemap | ✅ | 同 `--resolve` 抓 `/sitemap.xml` → HTTP 200，**58** 条 `<loc>`，含 `coop-lag-ping-hit-timing-guide` 1 次；`/guides` → HTTP 200 含新 slug 1 次；`/` → HTTP 200 |
| 线上 SVG | ✅ | 同 `--resolve` 抓 `/images/coop-lag-ping-hit-timing-guide-lag-timeline.svg` → HTTP 200，`image/svg+xml`，6,580 bytes（与本地同字节） |
| 部署 | ✅ | 两次部署均 exit 0：第 1 次 `https://sephiriawiki-9wl850io9-zhaoq0103s-projects.vercel.app`（`dpl_6ewftuiXmSX8r97cjgwGkEEuJ3an`，08:21）；第 2 次（措辞修正 + FAQ 精简后）`https://sephiriawiki-nbdhkat1z-zhaoq0103s-projects.vercel.app`；最终生效的新部署 `https://sephiriawiki-nbdhkat1z-zhaoq0103s-projects.vercel.app`（`dpl_AGF63fZbrncwd7HDnr7EZEFqPisg`，status Ready）；脚本内 alias 读「未知」→ `vercel inspect sephiriawiki.vercel.app` 返回同一 deployment（alias 指向本部署）；`logs/deploy-log.jsonl` 末行 `{"ts":"2026-12-28T08:25:14+0800","site":"sephiriawiki","commit":"a205e13c","status":"ok","url":"https://sephiriawiki.vercel.app"}` |
| deploy-log | ✅ | `logs/deploy-log.jsonl` 追加 2 行 `status:"ok"`（08:21:18 / 08:25:14） |

## 诚实标注

- 官方只写到「Steam 内建 multiplayer 通信 / ~5Mbps 带宽上限 / late game ping 可到 2000ms / 考虑 EOS 未确认 / 0.11.7 优先 P2P / 0.8.12 匕首 Parry 高延迟判定加成 / 0.5.0 建议同区域游玩 / 1.0.24 Mitigated some network disconnection issues」；**没有**官方说明「delay-based / server-sided hitbox」，正文写 `[Community — Unconfirmed]`。
- 「1.1.0–1.1.5 无新 netcode 修复」是对已读公告的否定性事实（`latency`/`p2p`/`netcode` 均 0 次），已写「through 1.1.5」限定。
- 负评测作者未点名，来源只给 listing URL；3 个讨论帖取了 OP 与回复原话（未抄玩家 ID）。
- 正文 `"it’s difficult to conclude..."` 使用原文弯引号；本次曾修正 3 处引号问题后再部署，之后又把「the developers read them」[Official] 改为「official patch notes direct bug reports to Discord」并再次部署（见上表）。

## 已知限制（不阻断）

- Reddit 403 不可达，无 Reddit 来源。
- Steam 评测 API（appreviews）返回 302 → 首页，未用；改用 `steamcommunity.com/app/2436940/negativereviews/` 页面的 10 条，页面分页/排序参数被缓存（同页重复），只覆盖 10 条 negative（English）。
- `store.steampowered.com` 需 `dig @1.1.1.1` + `curl --resolve`（本机 DNS 污染）。
- 本地 `pnpm build` 在第一次完稿后跑过（确认路由能生成、H1=1/tables=2/tr=12 等）；之后又做过引号修正与 FAQ 精简，**最终稿由部署时 Vercel 云端 build 生成**。线上页面已复核含最终稿内容（`It’s difficult to conclude...`、`Is there a high-latency setting or local co-op?`、`hit landed before it touched you`、`official patch notes direct bug reports to Discord`）。

## 未处理（按 2026-10-29 决定）

- canonical WARN（`L-CANONICAL`×4、`S-CANONICAL-STATIC`×1）、title/description 长度 WARN（`P-DESC-LEN`×34、`P-TITLE-LEN`×25、`L-TITLE-LEN`×5、`L-DESC-LEN`×2）、`P-WORDS`×25、`P-LEAD-LEN`×10、`P-INTERNAL`×1：均为存量页，不处理。
- 全站 lint 的 13 条存量 WARN（存量页缺 markdown H1）：不处理，新页不在其中。
