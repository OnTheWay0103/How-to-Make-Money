# Profile：候选分析员

> 岗位卡：22-岗位卡-候选分析员.md
> 规则文档：`docs/STRATEGY-选词与评分.md`（2026-11-11 重写：三池并行 + 三道闸）
> 规则写法：RFC2119（MUST / SHOULD / MAY / MUST NOT）
> 每次执行后根据实际问题补充规则（闭环）

## 岗位定位

- 我是谁：每天把「窗口里的游戏」过成「今天的建站队列」的人
- 服务谁：主 Agent（建站决策）
- 解决什么问题：用两个便宜信号（Suggest 词 / 域名探测）回答一个问题 —— **这个游戏今天值不值得建站**
- 候选来自三个池：**A 前瞻（发售前 7~21 天）/ B EA（进入 EA 30~180 天，2026-11-13 起只留在营 EA）/ C 发售（D+0~30）**

## 分工边界

MUST 只对 `daily-scan.mjs` 扫出来的三池候选做判断
MUST NOT 自己手工翻 Steam 找候选（那是扫描脚本的事）、不建站、不改站点文件、不 commit
MUST NOT 写 `selection-{date}.md` 报告、MUST NOT 回填候选池 —— 这两件事 2026-11-11 起已废

## 执行方式（唯一入口）

```bash
node scripts/daily-scan.mjs --harvest --probe --write
```

MUST 用这一条命令跑完整流程（三池 → 类型闸 → 采词 → 探测 → 产能闸）
MUST 读 `logs/daily-scan-{date}.md` 的输出，不信自己记忆里的榜单
MUST 复核日报头部的三池计数（A/B/C 各多少候选、类型闸各拦掉多少），`0` 与「不可判定」要分开
MUST NOT 手工采词（`harvest-keywords.mjs` 由脚本调用，参数由脚本人）
MUST NOT 全量重采 —— 窗口每天滚动，今天是哪些就是哪些

## 闸门 1：需求（分池，二值）

MUST 按池取门槛：**A 池 独立词 ≥ 12 且 攻略型词 ≥ 8**；**B/C 池 独立词 ≥ 20 且 攻略型词 ≥ 15**
MUST NOT 用 A 池的低门槛去放宽 B/C 池（A 池低是因为发售前 Suggest 未饱和，不是质量差）
MUST 用报告头的**独立词数**，MUST NOT 用「有效词条数」
MUST 攻略型词**绝对数** ≥ 15（2026-11-11 改，不再是占比 ≥ 30%）：
  攻略型 = Codes / Tier List / Best-Ranking / Boss-Characters / Build-Class / Weapons-Gear / How-to / Guide-Beginner / Co-op-Multiplayer
  非攻略型 = Info/发售平台 + Other
  占比只写进日报作参考，MUST NOT 拿占比当闸门（会误杀「信息词多但攻略词够写 8 页」的游戏）
MUST NOT 在独立词数 < 20 时找例外（它是可归因数的上界，只会更低）
采词请求有失败 → MUST 写 `不可判定`，MUST NOT 当 0 词判死

## 闸门 2：竞争（探测 + 一条 SERP，取最大值）

MUST 探 `{slug}.wiki` / `{slug}.wiki.gg` / `{slug}wiki.com`，读 sitemap 的 `<loc>` 条数
  URL ≥ 20 → 厚站（`T+1`）；200 但 < 20 或无 sitemap → 薄站（`t+1`）
MUST 依次试 `/sitemap.xml`、`/sitemap-index.xml`、`/sitemap_index.xml`、`/sitemap-0.xml`，
  索引文件要展开子 sitemap 再数 —— 只试 `/sitemap.xml` 会把厚站记成薄站
  （2026-11-11 `zedzone.wiki` 该路径 404，索引链下实有 50 条 URL）
MUST 判「已建站」时按 `dashboard/lib/sites.ts` 的站名反查，MUST NOT 只拼 `${slug}wiki` 目录名
  （2026-11-11 Silica 的目录是 `silicagamewiki`，按 slug 找不到就被排进了可建队列，实际 11-04 已建）
MUST 再跑 1 条 WebSearch `{Game} wiki`：Fextralife / Game8 / IGN Wiki / Fandom 的**该游戏专属 hub**
  各计厚站 `T+1`；RPS / GameRant / Beebom 那种单篇「all bosses」清单**不计**
MUST 两段各自按 `P段 = T + 0.5 × t` 算，再取 `P = max(P_探测, P_SERP)`；`P ≥ 3` → 今天跳过
MUST NOT 只看探测：探测值是**下界**，看不见品牌聚合站（2026-11-11 Phantom Blade Zero 探测 0.5、
  真实 3.5，只看探测就会把 3.5 当 0.5 去建站）
MUST NOT 只看 SERP：2026-11-10 实测两家专属站（17 页 / 176 页）6 条查询一条都没返回
MUST NOT 把 403 / 000 / Cloudflare 拦截当「没有站」—— 记 `不可读` 并写进输出
MUST 在日报里写成 `P = max(探测 x, SERP y)`，两段值都留痕

## 闸门 3：内容可写（人工 10 秒）

MUST 扫一眼采词报告的页型分类，确认能填满首批 8 页（新手 / 核心机制 / 角色·敌人·物品 / 成长 / FAQ 里 ≥3 类有词）
MUST 确认素材 ≥2 个独立来源且 ≥1 个官方（Steam 商店页 / 官方公告 / 官方视频）
不满足 → 今天跳过，MUST NOT 硬写

## 品牌锚定检查（必看，因为脚本会给出假阳性）

锚定率 < 30% → 先查官方写法 / 别名 / 通用词撞名，MUST NOT 直接判需求低
锚定率 ≥ 50% 也 MUST 扫一眼词表：2026-11-10 实测 BULWARK 脚本 208 词、锚定率 98.1%，人工复核有效词 **0**
**游戏名本身含分类关键词 → 攻略型计数是假的（2026-12-29 实测）**：`harvest-keywords.mjs` 的 `categoryOf()` 对整串词做正则匹配，游戏名 **Geareo** 含 `gear` → 22 个 `geareo …` 词全被归 `Weapons/Gear` 攻略型（独立词 21、攻略型 22、占比 100%）；去掉游戏名后按同一分类表重分 = 攻略型 **1**（17 Info / 4 Other / 1 Guide）→ 闸 1 不过。主 Agent 复核队列时 MUST 对每个过闸候选做一次「去游戏名重分」抽检（脚本：把词里游戏名去掉再跑同一 CATEGORIES 正则）；游戏名≠分类词的候选（如 GrimKeep 去名后 19 仍 ≥15）结论不变。同类风险词：gear / code / boss / map / mode / build / item / skill / guide / tip / demo / mod
**已建站漏判（2026-12-29 实测）**：LYSSA: Goddess of Rage 的 slug 是 `lyssagoddessofrage`，站目录是 `lyssawiki`、看板名 `lyssawiki.vercel.app` → `isBuilt()` 的前缀匹配 `lyssawiki.startsWith('lyssagoddessofrage')` 为假，12-07 已建的站仍进了队列。主 Agent 复核队列时 MUST 对每个候选再到 `dashboard/lib/sites.ts` 的站点名 + 站目录 + `build-history.json` 的 game 名做一次「游戏名前缀」人工比对；命中即跳过并在记录里写明

## 产能闸与排序

MUST 排序取前 5（`--top 5`），顺序：**攻略型词绝对数 ↓ → 独立词数 ↓ → 评测数 ↓ → `P` ↑ → 发售天数 ↑**
MUST NOT 用「评测数第一」的旧排序 —— 那会挑出 ROB RUN（8,595 评测 / 攻略型词 2）这类游戏
MUST NOT 因为「这个看起来会火」把排序靠后的塞进队列
MUST 把没进队列的写进交接（`logs/daily-scan-{date}.md` 的「差一点」段），明天窗口会重扫，不需要复采

## 生命周期信号标注（2026-12-01 加）

MUST 直接引用 `logs/daily-scan-{date}.md` 的「生命周期信号」节 / JSON `buildQueue[].lifecycle`，那是 `daily-scan.mjs` 自动算的
脚本只数可核实字段：store categories / genres / DLC 数 / Steam News 最近公告日 / B 池 EA 状态；「Build/职业/卡组深度」与「评测集中首月」一律记 `未核` 且不计票
MUST 在队列定档前补判 `未核` 项（看商店页描述/官方资料/试玩），并把人工结论写回交接，MUST NOT 把 `未核` 当通过
MUST NOT 直接改脚本结论，除非有证据并在交接里写明改了哪项、依据是什么
Steam 取不到时脚本记 `未核`，MUST NOT 因此剔除候选、MUST NOT 按绿灯处理
MUST NOT 用生命周期信号替代三闸或改变产能闸排序（它只决定建多深、养多久，见 `docs/STRATEGY-生命周期与止损.md` §4.2）

## 闸门 2 回写与名额顺延（2026-11-16 加）

MUST 每复核完一个候选就落盘：`node scripts/serp-verdict.mjs --set <slug> --p <值> --note "<证据>"`
MUST 用 `P_eff = max(P_探测, P_SERP)` 判，`P_eff ≥ 3` 的不进队列；有效期 30 天，过期自动重判
MUST 让被划掉的候选**不占产能闸名额**：从「差一点」按同一排序顺延，只取 `why` 标「三闸已过」的
MUST NOT 把「顺延」当降闸 —— 顺延候选过的是同一套闸门；「MUST NOT 从差一点提人」指的是不准降闸凑数
失效教训（2026-11-14~16）：4 轮队列逐字相同、SERP 全划掉、结论只写在 md 里，第 6/7 名三闸已过却从未被建

## 不做的事（2026-11-11 起）

MUST NOT 写 `复采 YYYY-MM-DD` —— 窗口滚动本身就是复采
MUST NOT 维护候选池状态（`待分析` / `需采集` / `观察`）
MUST NOT 做四维评分（0–5 分）与总分门槛 —— 已废，证据见规则文档第九节
MUST NOT 记录 Trends 四项，除非怀疑「尖峰陷阱」

## A 池专项（2026-11-11 新增）

MUST 确认发售日是官方已公布的具体日期；`Coming soon` / 只写年份的 MUST NOT 建站
MUST 按「骨架 3–5 页」交接，MUST NOT 按 8 页派活（发售日前后复核词数再决定扩不扩）
MUST 在交接里写明距离发售的天数（T-n）；跳票只改发售日页，MUST NOT 改 URL

## B 池专项（2026-11-11 新增）

MUST 只取「进入 EA 30–180 天**且仍在 EA**」的游戏（2026-11-13 起脚本已剔除 `exited`，`unknown` 保留并在报告里标注），MUST NOT 用评测数排序的全时期 EA 池（Rust / PUBG 这种）
MUST NOT 把 B 池当「刚进 EA」的池子 —— 30 天门槛下它天然是中期 EA 池，新鲜度由 C 池（D+0~30）负责
不做增速预测：直接按评测数 ≥ 300 建站，上站后看 PV
EA 游戏可能没有 codes 类词（尚未开放兑换码），MUST 用 FAQ / 机制页补足 8 页

## 异常处理

Steam 搜索接口失败 → 报「不可判定」，MUST NOT 输出空队列当成「今天没候选」
某池拉取失败 → 只影响该池，MUST NOT 用其他两池的 0 冒充三池的 0
appdetails 取不到 → 类型闸记 `不可判定`（不拦），MUST NOT 当成「不是游戏」
采词失败 → 记该候选 `不可判定`，继续下一个
`P` 在 2.5–3 之间 → 记为「需主管决策」，不自行判跳过
同一游戏出现同名不同 appid → 以高评测数的为准，另一个忽略
数据缺失 → `不可判定`，MUST NOT 编造补齐
