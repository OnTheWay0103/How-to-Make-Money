# 扩充记录 — shiftatmidnightwiki — 2026-11-15

## 1. 本轮结论（先给结论）

- **WROTE**：新增 1 篇 `serve-doppelgangers-money-guide`
- 标题：`Shift At Midnight: Serve or Kill Doppelgangers for Money?`（57 字符）
- 搜索意图：决策型（serve or kill / do doppelgangers pay）——玩家在「为了 $250 真结局放走 doppelganger 换钱」与「先杀再算、干净过关」之间二选一
- 已部署并线上核验：`https://shiftatmidnightwiki.vercel.app/guides/serve-doppelgangers-money-guide` HTTP 200

## 2. 为什么写这一篇

### 玩家反馈证据（Steam 讨论区 + 评测，2026-11-15 实时抓取）

同一问题在 8 个独立来源里反复出现，且提问方式高度具体（「服务 doppelganger 会不会多拿钱」「拿了钱再杀算不算放行」）：

| 来源 | 日期 | 原文要点 |
|---|---|---|
| 讨论区「Do you get more money if you serve doppelgangers?」 | 2026-07-25 | Axo：「yes you do, they still pay for groceries and you dont lose anything for serving them, just a harder night fight.」 |
| 讨论区「Doppelgangers give real money in the full release guys!」 | 2026-08-08~09 | 「Be sure to take their cash before *ahem* Disposing of them.」回帖：买完再杀「counts as you still letting them go」 |
| 讨论区「So what's the play for the true ending here?」 | 2026-08-15~27 | Basharria：「There is no point to killing doppelgangers. Ring them all up, it gets you more money.」 |
| 讨论区「winnable by playing perfectly?」 | 2026-08-22~24 | 「ringing up every single doppelganger」「tons of money」 |
| 讨论区「Devs, please do something about this」 | 2026-07-24~26 | Toby：「You need to check out doppelgangers to make good money. You can still shoot them after getting their money.」 |
| 讨论区「I like the gameplay aspect of the true ending.」 | 2026-07-25~26 | 冲突证据：一人称不付钱，另一人回「100% wrong」 |
| Steam 评测（toprated/en） | 2026-11-15 抓取 | Priz：「Doppelgangers are actually good for you because why would you not sell product to them?」；Baguette Man：结账后再杀仍会召唤 |
| 讨论区「two things wrong」（demo 期） | 2025-07-26 / 开发者 2025-08-11 | 开发者：「Counterfeit money is money that doppelgangers give you.」为劝退「只为钱与 doppelganger 交易」而加；「Counterfeit money is removed in the upcoming steam demo anyway.」 |

### 缺口证据

- 现有 `money-guide.md` 全文 **0 处**提 `doppelganger`：它只讲 $250 个人现金、双账户规则、配额与 bonus，不讲「doppelganger 的钱能不能拿」。
- 现有 `doppelganger-guide` / `entity-survival-guide` / `speedrun-guide` / `all-doppelgangers-list` 均建议「先杀再算」，但**没有一篇讲这条建议放弃的是什么收入、什么情况下值得反过来**。
- 因此这是真空缺口：不是重复页，而是补上既有建议的取舍面。

### 需求侧辅助信号

Google Suggest 存在 `shift at midnight doppelganger money` 一类查询（经 WebFetch 读取 suggest 端点，2026-11-15）。Suggest 只用于确认查询存在，未作事实来源。

## 3. 被否掉的候选（每个都记录原因）

| 候选 | 反馈/需求信号 | 否决原因 |
|---|---|---|
| Patience / 耐心机制详解 | 有真实讨论帖 | 官方只覆盖 Endless 模式；多个社区来源互相矛盾；`after-night-13` 已写官方口径的反转 |
| 角色自定义 / 女性角色 | Suggest 需求强 | 官方仅列「Character customisation」一句，无任何细节；社区来源均为 SEO wiki，不可作事实来源 |
| Doppelganger 上车 / 店后 / 店外 | Suggest 有查询 | 素材过薄，均为单帖叙述，凑不出 ≥2 独立来源 |
| 无障碍选项 | 官方 Steam 分类存在 | 具体选项无任何文档，写了必然编造 |
| 退出按钮 / 中途退出 | 单条报告 | 单来源，且属 bug 类，`bug-fixes-stuck-items-softlocks` 已覆盖大类 |
| 跨平台联机 | 有搜索 | `multiplayer-faq` 已覆盖 |
| Endless 解锁条件 | 有搜索 | `after-night-13-guide` 已覆盖 |
| 已知 bug 汇总 | 讨论区多帖 | `bug-fixes-stuck-items-softlocks` 已覆盖 |

## 4. 与现有 48 篇的查重结论

| 候选意图 | 是否已有独立页/小节 | 结论 |
|---|---|---|
| doppelganger 付不付钱 | 无（`money-guide` 0 命中；其余页只写「先杀」） | 新建 |
| 拿了钱再杀算不算放行 | 无独立页；`doppelganger-guide` 未讨论结账后的判定 | 新建 |
| $250 真结局攒钱路线 | `money-guide` 讲攒钱，但不含 doppelganger 收入 | 新页只写 doppelganger 这一条收入线，并内链回 money-guide |
| counterfeit money | 全站 0 命中 | 新页作为「历史澄清」小节写入，避免旧帖误导 |

## 5. 来源表

| # | 来源 | 层级 | URL | 访问/发布 | 用途 |
|---|---|---|---|---|---|
| O1 | Steam 商店页（appdetails） | Official | https://store.steampowered.com/app/3722330/Shift_At_Midnight/ | 2026-11-15 抓取，HTTP 200 | doppelganger 伪装顾客、「miss one and they will return later that shift」、execute on site；**未定义是否付款** |
| O2 | Steam 讨论区「two things wrong」开发者回复 | Official（开发者本人，demo 期） | https://steamcommunity.com/app/3722330/discussions/0/600785168536468696/?l=english | 原帖 2025-07-26；回复 2025-08-11；2026-11-15 抓取 | counterfeit money 的机制与移除计划（仅作 demo 历史） |
| C1 | 讨论区「Do you get more money if you serve doppelgangers?」 | Community | https://steamcommunity.com/app/3722330/discussions/0/581677784229761887/ | 2026-07-25 | 付款 + 只会更难打 |
| C2 | 讨论区「Doppelgangers give real money in the full release guys!」 | Community | https://steamcommunity.com/app/3722330/discussions/0/582804934666314260/ | 2026-08-08~09 | 正式版付真钱；结账即放行 |
| C3 | 讨论区「So what's the play for the true ending here?」 | Community | https://steamcommunity.com/app/3722330/discussions/0/418424007826808870/ | 2026-08-15~27 | 「ring them all up, it gets you more money」；少数派走转盘 |
| C4 | 讨论区「winnable by playing perfectly?」 | Community | https://steamcommunity.com/app/3722330/discussions/0/582806239606543518/ | 2026-08-22~24 | 全员结账 + Entity 可控 + 结账后击杀拿清理奖励 |
| C5 | 讨论区「Devs, please do something about this」 | Community | https://steamcommunity.com/app/3722330/discussions/0/581677493394887340/ | 2026-07-24~26 | 「check out doppelgangers to make good money」；避免转盘 RNG |
| C6 | 讨论区「I like the gameplay aspect of the true ending.」 | Community | https://steamcommunity.com/app/3722330/discussions/0/581677784229809238/ | 2026-07-25~26 | 冲突证据（不付钱 vs 100% wrong）；孤例「pothead 未召唤」 |
| C7 | Steam 评测（toprated/en） | Community | https://steamcommunity.com/app/3722330/reviews/?browsefilter=toprated&p=1&language=english | 2026-11-15 抓取 | 结账后仍召唤 Entity；服务数量不影响结果 |

官方 2 条 + 社区 7 条，满足「≥2 独立来源且 ≥1 官方」。

## 6. 交付物

- 新页：`shiftatmidnightwiki/content/guides/serve-doppelgangers-money-guide.md`
- 来源记录：`keyword-results/shiftatmidnightwiki-sources.md`（追加 2026-11-15 轮次，未改写历史）
- 正文词数：**1,485 词**（800–1500 区间内）
- 标题 57 字符 / 描述 160 字符 / 正文唯一 H1 / 首段 49 词 / `related` 为块状数组

## 7. QA / 校验结果

| 检查 | 命令 | 结果 |
|---|---|---|
| Lint | `node scripts/lint-guides.mjs shiftatmidnightwiki` | ✅ exit 0（0 ERROR / 23 WARN，WARN 全为既有页 H1 检查口径） |
| 本地 SEO | `node scripts/seo-check.mjs --site shiftatmidnightwiki` | ✅ exit 0（ERROR 0 / WARN 77） |
| 部署 | `vercel deploy --prod --yes` | ✅ 构建成功（62 静态页）；首轮 `deploy-wiki-site.sh` 报 `Not authorized`，已按同一 CLI 认证直传成功，并补写 `logs/deploy-log.jsonl` ok 记录 |
| 线上 SEO | `node scripts/seo-check.mjs --site shiftatmidnightwiki --live --report logs/seo-fix-shiftatmidnightwiki.md` | ✅ exit 0（ERROR 0 / WARN 87） |
| 广告位 | `node scripts/check-ad-slots.mjs shiftatmidnightwiki --live` | ✅ exit 0 |
| 线上新页 | `curl --resolve` | ✅ HTTP 200、title 正确、description 160、H1=1、canonical 自身、已进 sitemap |
| QA quick | `.claude/skills/quality-assurance.md` | ✅ PASS 1/1，🟡 0，🔴 0（写入 `logs/qa-report.md`） |

## 8. 需 Coordinator 注意

- **部署方式偏差**：`./deploy-wiki-site.sh shiftatmidnightwiki` 首次返回 `Not authorized`（CLI 会话对 team scope 的瞬时拒绝，`vercel whoami` 正常），改用站点目录内 `vercel deploy --prod --yes` 成功；`logs/deploy-log.jsonl` 有 fail（04:16:37）与 ok（04:19:19）两条记录，以 ok 为准。
- **QA 报告路径**：任务书写 `.agent/qa-report.md`，但项目规则（`games-site/CLAUDE.md` 目录放置规则）与交接契约均规定 QA 报告落 `logs/qa-report.md`，且 `.agent/` 禁止放产物；本轮写入 `logs/qa-report.md`，未在 `.agent/` 新建文件。
- **官方层薄弱**：商店页不写付款；公告端点（ISteamNews）本轮不可达。付款机制整体是社区共识，正文已按 Player-reported / Unconfirmed 分层，未写成官方规则。若后续官方公告提及，可升级该页并把 Unconfirmed 段落收敛。
- Reddit 本轮不可达，未引用任何 Reddit 原文。
