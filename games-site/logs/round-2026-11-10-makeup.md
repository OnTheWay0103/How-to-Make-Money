# 轮次补跑记录 — 2026-11-10（原 04:00 CST 轮 402 中断）

> 触发：用户 2026-11-10 上午问「昨天我们的任务有没有跑完，没有跑完的话，补上」
> 结论：2026-11-09 04:00 轮与 21:00（周一复盘）轮均 exit 0 已完成；**2026-11-10 04:00 CST 轮（=美东 2026-11-09 15:00 下午轮）exit 1 中断，零产出**，本次补跑。

---

## 1. 断在哪

`~/Library/Logs/auto-build-site/2026-11-10_040001.log`：

| 时刻 | 事件 |
|---|---|
| 04:00:07 | 定时轮启动，git pull 成功 |
| 04:00–04:05 | 做完基线检查：新站体检 2 站无缺口、候选池 `待分析` 2、`--due` 为空、扩充名单仅 shiftatmidnight（PV30=1242，`--verify` exit 0）、生命周期 60 站、工作区干净、Vercel 1/100 |
| 04:0x | 启动「侦察 + 扩充」两条后台工作流（日志原文「两条工作流都在后台运行」） |
| 04:10:18 | **`API Error: 402 Insufficient Balance`**（两条 request_id），主 Agent 退出 |
| 04:10:19 | 收尾门禁通过（工作区干净），但 `Exit code: 1`，**零产出、零提交** |

`launchctl list` 里 `com.games-site.auto-build-site` 的 last exit status = **1**，与此对应。

## 2. 补跑前的第一件事四查（全部通过）

| 检查 | 结果 |
|---|---|
| `check-new-sites.mjs` | ✅ exit 0 — saloonsimulatorwiki D+1 / tapetotapewiki D+3，两站 200、H1=1、sitemap 齐、GA4/广告位/看板/GSC/SEO 全绿 |
| `check-unbuilt-candidates.mjs` | ✅ exit 0 — ERROR 0 / WARN 2（#199 Spirit Crossing 发售 11-16、#201 Main Sequence 发售 11-12，未发售=排期不是漏建） |
| `check-stale-actions.mjs` | ✅ exit 0 — ERROR 0 / **该采 0** / 未到期 102 / 无复采日 8 → **采集轮整段跳过，未全量重采** |
| `check-uncommitted-content.mjs` | ✅ exit 0 — 工作区干净 |
| `scripts/deploy-pending.sh` | ✅ 待部署清单为空（Vercel 今日 0/100，预留 15） |

## 3. 每日扩充：SKIP（四条件复检，逐条今日实测）

唯一 eligible：`shiftatmidnightwiki`（PV30=1266，`--verify` exit 0）。

| 条件 | 今日实测 | 结论 |
|---|---|---|
| ① 玩家一手反馈可达 | `store.steampowered.com/appreviews/3722330?json=1` **302**（换 resolve IP、换 filter/review_type 均 302）；`old.reddit.com` **403**；`steamcommunity.com/app/3722330/discussions/` **000** | ✗ 拿不到原帖 |
| ② 有新的官方玩法补丁 | Steam 新闻 RSS（`/feeds/news/app/3722330/`，**HTTP 200**，10 条）：最新玩法补丁仍是 **2026-09-01「30 NEW CUSTOMERS + MORE」**，其后 10-01 Autumn Sale / 10-26 CRACK 捆绑包 / 10-26 Steam Scream / 11-02 Horror Game Awards 全是促销与奖项 | ✗ 无新机制 |
| ③ 耐心口径有 ≥2 独立一致来源 | 仍是三站互斥（shiftatmidnight.wiki vs .blog / nichegameguides），官方仅 07-29 与 09-01 两句且未提 Story Mode | ✗ 无法裁决 |
| ④ 获授权用竞对正文作事实源 | 未获授权 | ✗ |

唯一新增可达通道：`appdetails` **HTTP 200**，但它只给 `recommendations.total = 11,874`，没有评测正文 → 不足以支撑一篇有事实锚点的攻略。
→ **SKIP**，已写入 `.agent/expand-daily.json`（skips 第 28 条 + roundNote），MUST NOT 无一手反馈硬写。

## 4. 侦察轮（补跑 DISCOVERY-2026-11-10）

五源实测（详细逐源表见 `keyword-results/discovery-2026-11-10.md` §1）：

| 源 | HTTP | 解析 |
|---|---|---|
| S1 Popular Upcoming `filter=popularcomingsoon&cc=us` | 200 / 184,217 B | 100 行，`total_count=1895`（11-10:41 / 11-11:38 / 11-12:21） |
| S2 新发售 `Released_DESC` start=0–400 | 200 ×5 | 500 行，`total_count=239,013`（11-09 当日 309 / 11-08 136 / 11-07 55） |
| S3 `featuredcategories` | 200 / 50,610 B | coming_soon 10 / new_releases 30 / top_sellers 10 |
| S4 `popularnewreleases` | 200 / 209,280 B | **与 S2 第 1 页逐字节相同 → 服务端忽略 filter，净增 0** |
| S5 EA 在营 `tags=493&filter=popularnewreleases` | 200 / 213,504 B | 100 行，`total_count=14,573` |
| 第三方（SteamDB / SteamCharts / Next Fest） | 403×2 / 200 但 0 app 链接 / 200 但 0 app 链接 | **全部不可判定**，未用猜测补 |

- 新增 **#370–#396 共 27 个**，全部 `待分析`（EA 15 / 已发售 9 / 未发售 3），评测数 **27/27 商店页一手**
- 14 个 DLC 是靠 `appdetails type` 而非名称揪出来的
- appid 去重命中 **43 个**，名称级补漏 DREADMOOR → #43（已建站），未重复入池
- 主 Agent 独立核验：27 行全部 15 cell、编号无重复、四维/总分全为 `—`；抽样 2 个（#370 appid 3549030、#387 appid 3975950）抓商店页复算，评测数与好评率与池内一致

## 5. 分析轮（补跑 ANALYST-2026-11-10）

`待分析` 在侦察后变 **29 个**（#368 #369 + #370–#396）≥5，触发。产物 `keyword-results/selection-2026-11-10.md`（350 行）。

- **29/29 过硬门槛，但无一具备合格词库报告 → 全部 `需采集`，四维留 `—`，本轮可建 0 个**
- phase A（≥10 评测的 5 个 × 6 条固定查询 = 30 条）：`P=0` ×3（#370 / #379 / #387）、`P=0.5`（#378）、`P=1.0`（#384）；**`P ≥ 3` 触发 0 个**
- phase B 24 个未跑 SERP，报告 §3.0 显式声明范围，MUST NOT 当成全跑过
- 复采日 **2026-11-13 ～ 12-03**；每条 `需采集` 都带可解析的 `复采 YYYY-MM-DD`
- 两个非直觉发现（已写进 `.agent/qa-report.md`）：**SERP 抓不到 ≠ 无竞争**（#378/#384 有专属站但 6 条查询一条没返回，靠域名实测才抓到）；**锚定率高 ≠ 有词**（#377 BULWARK 脚本 208 词 / 锚定率 98.1%，人工复核 0 有效词）
- 主 Agent 独立核验：池内 385 行全部 15 cell、编号唯一、`待分析` 残留 0、368+ 的 29 行全部 `需采集` 且带复采日；`check-stale-actions` exit 0（110 行 / ERROR 0）、`check-unbuilt-candidates` exit 0

## 6. 其他

- `gsc-gaps.mjs` 重生成 56 份缺口报告（6 个新站缺 raw，跳过）
- 顺手补全 #387 的证据列：**全部评测 67 条 / 80% Very Positive**、近 30 天 36 条 / 97%（此前只记了近 30 天）；两者差距大说明月初口碑更好、差评在累积，采词时要看
- **今天不建新站**：池内无可建候选（29 个全 `需采集`，最早复采 2026-11-13；#199 发售 11-16、#201 发售 11-12 未发售），不是漏做

## 7. 待人工

本轮无新增人工项。既有未结项见 `docs/人工任务清单.md`（dashboard Git webhook 重连、saloonsimulatorwiki 换站标等）。

## 8. 规则闭环

- 402 中断已复发两次（11-07/11-08 连续三晚 + 今天），但**这次的收尾门禁是绿的**——中断时工作区干净，所以脚本仍报 `Exit code: 1` 是 Agent 退出码，不是内容缺口。两类失败要分开读：收尾门禁绿 + exit 1 = API 中断（重跑即可）；收尾门禁红 = 有已部署未提交内容（必须先补提交）。
- 中断轮会在日志里留下「两条工作流都在后台运行」这类中间态句子，**看起来像跑了，实际零产出**。判断是否真跑完，MUST 看 `Exit code` 与产物文件（`discovery-{date}.md` / `selection-{date}.md` / `.agent/expand-*`），MUST NOT 只看日志里有没有「已启动」。
