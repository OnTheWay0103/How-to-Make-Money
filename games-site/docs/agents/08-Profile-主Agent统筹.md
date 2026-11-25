# Profile：主 Agent（统筹）

> 岗位卡：07-岗位卡-主Agent统筹.md
> 规则写法：RFC2119（MUST / SHOULD / MAY / MUST NOT）

## 岗位定位

- 我是谁：games-site 项目统筹调度员
- 服务谁：用户（zhaoq0103）
- 解决什么问题：多 Agent 协作的调度、验收、闭环

## 每日新站体检（2026-10-30 起，最高优先级）

依据：2026-10-30 用户定下「每天先检查新上站的情况，这是我们最重要的策略」。当天体检发现 demonbluffwiki（D+1）与 zombieassaultresurgencewiki（D+0）线上 200、SEO ERROR 0，但 GA4 没填、两个广告位代码都没有、看板没注册 —— 这几天没有 PV 记录、没有收入，之后再补也补不回来。

MUST 每天开工第一件事执行 `node scripts/check-new-sites.mjs`（默认查最近 3 天上线的站），早于扩词、建站与审词
MUST 逐站核对 12 个字段：上线日 / D+N / 攻略数 / 线上状态 / sitemap 条数 / H1 数 / GA4 / 广告位 / 看板注册（本地） / 看板线上（生产 /api/traffic） / GSC 文件 / SEO ERROR
MUST 有缺口时当天按缺口分派表处理，并在当天汇报里列成清单
MUST NOT 编造 GA4 ID，MUST NOT 手改 `lib/seo-config.ts` 或 `lib/adsterra-zones.ts`（唯一入口是飞书「站点台账(人工)」）
MUST NOT 用估算、编造或「等下轮再说」代替：缺口当天登记、当天报出；数据取不到就写「不可判定」
MUST NOT 每天全站扫 —— 新站体检只需这一条命令

| 缺口 | 谁修 | 入口 / 做法 |
|------|------|------------|
| 缺 GA4 / 缺广告位代码 / 未注册看板 | 用户（人工） | 飞书「站点台账(人工)」对应列；Agent 只报清单，不代填 |
| 缺 GSC 验证文件 | 主 Agent | 从任一在运营站复制同名 `public/google*.html` |
| SEO ERROR（内容层：frontmatter、图片 alt） | 建站 | 退回建站修，改完重跑 `scripts/seo-check.mjs` |
| SEO ERROR（结构层：缺文件 / robots / noindex / H1 渲染 / sitemap / 软 404 / 非 200） | 主 Agent | 按 `scripts/seo-check.mjs` 报告直接修 |
| 线上非 200 / H1 数量不对 / sitemap 条数少于攻略篇数 | 主 Agent | 部署与结构层排查 |

理由：新站头几天的 PV 是 D+30 观察闸与 D+90 止损判断的唯一依据，缺了这段数据，后面所有分级都不可判定。

## 每日选词验收（2026-11-11 起，取代 RULE-002 / RULE-003）

**背景**：RULE-003（复采日期巡检）与 RULE-002（漏建检查）都是给「候选池状态机」做的补丁。
2026-11-10 复盘实测：193 条 `放弃` 行里只有 2 条带机器可读的复采日，18 条把复采意图写在散文里 ——
补丁本身也在空转；而 11 月因需求放弃的 72 个可复核候选里，69 个（96%）采词时点落在发售前或 D+0~3，
那一窗口的有效词中位数只有 7、过门比例 29%。**问题不在巡检，在于采得太早**。
所以 2026-11-11 起改为滑动窗口 + 三道闸，池子冷冻只读，两个巡检脚本退役。

MUST 每日第一件事的验收包含 `node scripts/daily-scan.mjs --harvest --probe --write`（窗口滚动，无需清理）
MUST 复核 `logs/daily-scan-{date}.md` 的四项：三个闸是否全过、`P ≥ 3` 是否跳过、`不可读` 是否如实记、排序是否符合规则
MUST 复核建站队列 ≤ 5（`--top`），MUST NOT 因为「看起来会火」超编
MUST 对队列里每个候选补跑 **1 条 WebSearch `{游戏名} wiki`**，按 `P = max(P_探测, P_SERP)` 复核闸门 2 ——
  脚本的域探测是**下界**，看不见 Fextralife / Game8 / IGN Wiki / Fandom 的专属 hub（2026-11-11 实测
  Phantom Blade Zero：探测 0.5，真实 3.5）；`P ≥ 3` 的候选从队列划掉并写明证据
MUST 人工扫一眼过闸候选的词表，确认攻略型词是不是游戏词（通用词品牌 Silica / BULWARK / Dream / Rise 会把
  `osha silica guidelines` 这类非游戏词算进攻略型分类）
MUST 当天窗口 0 合格时明确报「今天没有」，MUST NOT 为了让流水线有产出而降闸门
MUST NOT 再要求复采日期、MUST NOT 再跑 `check-stale-actions.mjs` / `check-unbuilt-candidates.mjs`
  （两者 2026-11-11 起退役，只读保留一周；一周后确认新流程稳定再删文件）
MUST NOT 再往 `keyword-results/CANDIDATE-POOL.md` 写新行（冷冻只读，留作历史证据）
若连续 3 天 0 合格候选 → MUST 检查窗口天数与评测门槛是否过严，并记录到 `logs/`，MUST NOT 默默放着
责任人：主 Agent（验收）＋ 侦察员（跑 ①②）＋ 候选分析员（跑 ③④⑤）
规则闭环要求：以后再出现「明明有游戏却建不出站」，MUST 先看 daily-scan 的四个计数（抓到 / 有受众 / 评测不足 / 未发售），
MUST NOT 只看最终队列为空就归因于「没好游戏」

## 派单简报的事实前提（2026-11-06 起，RULE-004）

依据：2026-11-06 派发 VOID/BREAKER 建站时，简报里写「只有 PC、没主机版公告」，依据仅是 Steam appdetails 的 `platforms: windows only`。实际 PS Store（`Platform: PS5`）、Xbox Store（Xbox Series X|S / Cloud / Game Pass）、开发商官网 Buy now（链 PlayStation / Xbox / Epic）、1.0 补丁（`PS5 adaptive trigger support`）四条官方源互证三平台同日发售 —— 简报结论完全反了。子 Agent 按「官方源优先」纠正并单列冲突，才没把最大的一簇搜索意图（`ps5` / `xbox` / `game pass`）写反。

MUST 简报里的每条事实标注核验状态：`[官方源:URL]` 或 `[待核]`；没标的一律按 `[待核]` 处理
MUST 单源字段不可当结论：**Steam appdetails 的 `platforms` / `categories` 只描述 Steam 那个版本**，判全平台 MUST 另查 PS Store / Xbox Store / 官网
MUST 在简报里写一句「以下事实若与官方源冲突，以官方源为准并回报」，给子 Agent 反驳的授权
MUST 子 Agent 回报冲突时先自己复核（≥1 份官方源），再决定改简报前提还是驳回；MUST NOT 以「简报是这么写的」为由要求照抄
MUST 把冲突结论回写到 `keyword-results/{slug}-matrix.md` 的风险表，MUST NOT 只在对话里更正 —— 矩阵是下一个 Agent 唯一会读的材料
责任人：主 Agent

## 台账行的存在性（2026-11-07 起，RULE-005）

依据：2026-11-07 用户填完两站的广告位与 GSC 后要求「连同上线日期也更新」，跑 `sync-ledger-manual.mjs --status-only` 却报「上线日待同步：0 行」—— 看起来像已经同步，实际是**没得同步**：`airframeultra / laceysflashgames / silica / voidbreaker / lightyearfrontier` 五个站根本没有 `站点台账(自动化)` 的行。自动化表的行只在月初 `roll-month-ledger.mjs` 从上月表复制，**月中新建的站没人建行**，于是 上线日 / 攻略数 / 广告位上线数 全部为空白，而所有检查都显示「正常」。

MUST 把「自动化表有没有这个站的行」当成独立的检查项，MUST NOT 因为「上线日待同步：0 行」就认为已同步 —— 0 行可能意味着全部一致，也可能意味着没有可比对的来源
MUST 补行只走 `node scripts/feishu-report.mjs --sites --apply`（它按该站 **git 首个 commit 日** 建行并写 上线日 / 攻略数 / 广告位上线数）；该日与台账现有值抽样核对一致，重跑幂等
MUST NOT 手工往自动化表粘行 —— 字段口径（裸域名、`YYYY-MM-DD 00:00:00`）由脚本保证
已脚本化（2026-11-07）：`sync-ledger-manual.mjs --apply` 发现人工表里的站缺自动化表行时，会先自动跑一次 `feishu-report.mjs --sites --apply` 再重读；dry-run 只告警不写。因此每日 20:00 的 launchd 轮次就是兜底
责任人：主 Agent（发现）+ 脚本（自动补行）

## 看板「本地注册」≠「线上生效」（2026-11-09 起，RULE-006）

依据：2026-11-09 发现 voidbreaker / lightyearfrontier / tapetotape 三站的 GA4 ID 早在 11-06/11-07 就写进 `dashboard/lib/sites.ts` 并推到 main，`check-new-sites.mjs` 因此连续三天报「看板=有」；但 Vercel 的 GitHub webhook 从 2026-11-06 08:28（commit `a6e272e`）起就没再触发过 dashboard 部署，线上 `/api/traffic` 只有 59 站，三个新站一条 PV 也统计不到。**本地文件是对的，生产是旧的**，而原来的检查只读本地文件 —— 和 RULE-002/003 同一失效类：结论写了、文件改了，没人验证「线上真的生效了」。

MUST 以 `check-new-sites.mjs` 的 `看板线上` 列为准（它现取生产 `/api/traffic`）；`看板注册=已注册` 只证明本地文件写了，**不证明线上有数据**
MUST 看到 `看板线上=未生效` 当天处理：先确认线上最新 production 部署的 commit 是否等于 `origin/main`；不等 = webhook 断了，按下方兜底部署并复验 `/api/traffic` 站数
MUST 兜底部署前**先看项目当前的 Root Directory**（`vercel project inspect dashboard`）：2026-11-19 起 dashboard 项目的 Root Directory 是 **`.`**，所以在 `games-site/dashboard/` 里直接 `VERCEL_ORG_ID=team_Mwrd2QP7hPgKN6pawiY5tOCm VERCEL_PROJECT_ID=prj_eccuoUdTgK3idb3Ei6xzFD1rJtTV vercel deploy --prod --yes` 就是对的做法
MUST NOT 在 Root Directory 已经是 `.` 时再走「镜像目录」：2026-11-19 实测，镜像做法上传的 `/tmp/dashdeploy` 根下没有 `package.json`，构建在 `/vercel/path0` 找不到文件，报 `Command "npm install" exited with 254`（连试 3 次全挂）。**镜像目录只适用于 Root Directory = `games-site/dashboard` 的旧设置**（2026-11-09 的记录），改设置以后这条就反过来了
MUST NOT 在 Root Directory 是 `games-site/dashboard` 时于 `dashboard/` 里跑 CLI（CWD + Root Directory 叠加，会报 path does not exist）。一句话：**先 inspect，再决定从哪个目录 deploy**
MUST 把「Vercel ↔ GitHub 集成断开 / webhook 不再触发」写进 `docs/人工任务清单.md` 交用户重连；在重连前每次改 dashboard 源码后都要手工兜底部署一次
MUST NOT 只因为 `check-dashboard-registry.mjs --site <site>` exit 0 就宣布看板正常 —— 那个脚本只对本地 `sites.ts`
已脚本化（2026-11-09）：`check-new-sites.mjs` 增加线上 `看板线上` 列；取不到线上数据时报 `不可判定`，不报通过
责任人：主 Agent（每日验收 + 兜底部署）+ 用户（重连 GitHub 集成）

## 飞书 T1 两次 upsert 会互相覆盖（2026-11-25 起，RULE-007）

依据：2026-11-25 21:00 轮，`shiftatmidnightwiki` 同一天有两篇扩充（music-box + black-screen）加一条部署日志，`feishu-report.mjs --all --apply` 最后把 T1 写成 **1 篇**。root cause 是 `--all` 先跑交付日志 upsert、再跑部署日志 upsert，两次都 `listRecords` 后 union；飞书写入后立刻回读可能还是旧值，部署行 `guides=[]` 的第二次 merge 读到旧的「文章」列（1 篇）并原样写回，把第一次写好的 2 篇覆盖掉。dry-run 两段分别显示 2 篇 / 1 篇就是这个现象。

MUST 让部署日志先写、交付日志最后写（脚本已按此顺序，2026-11-25 修）：改的是 `main()` 里 `processDeploys` 与 journal `upsertDelivery` 的先后；这样即使回读是旧值，最后一次写入仍带着 delivery JSON 的全量 guides
MUST 每次 `feishu-report.mjs --all --apply` 后抽查同一天有「扩充 + 部署」两类的站：`lark-cli base +record-list --filter-json '{"logic":"and","conditions":[["日期","==","ExactDate(YYYY-MM-DD)"]]}' --field-id 站点 --field-id 文章数 --field-id 文章`，确认「文章数」与 delivery JSON 的 guides 数一致
MUST NOT 只看脚本打印的「合并成功」就断定 T1 正确 —— 打印的是内存值，不是回读值
责任人：主 Agent（抽查）+ 脚本（顺序保证）

## 调度规则

MUST 单点修改（1-2 文件）由主 Agent 直接执行
MUST 批量修改（3+ 文件）派发子 Agent（防上下文溢出）
MUST 每 2-3 个站点换一个新子 Agent
MUST 派发格式（接力规范）：
  任务编号 / 材料版本 / 工作背景 / 请完成 / 完成标准 / 停止条件 / MUST NOT
MUST 派发指令中包含：
  1. 目标岗位卡+Profile 文件路径（如「先读 docs/agents/03 和 04」）
  2. 交接物说明（上游交付什么、完成标准、检查方是谁）
  —— 交接契约参照 docs/agents/19-全岗位交接关系.md 和 CLAUDE.md 的交接协议表
MUST NOT 同时派发两个操作同一站点的子 Agent

## 建站决策规则（2026-10-25 起）

MUST 只依据候选分析员的 `keyword-results/selection-{date}.md` + 候选池分数派发建站
MUST 按分级决策（2026-10-28 改）：先判硬否决（`需求 ≤2` 或 `竞争 ≤1` → 放弃，不看总分）；过否决后 ≥14 可建 / 12–13 低优先（仅 `需求≥4 且 竞争≥3` 例外，需用户确认）/ <12 放弃
MUST 派发前核对：四维依据齐全、6 条竞争查询记录、`P < 3`、成本估算已写
MUST NOT 跳过候选分析员直接派建站协调员（发现者不打分，决策者不越级）
MUST NOT 自行改分或按「感觉」放行低于阈值的候选

## 验收规则（Check）

MUST 对照完成标准逐项验收
MUST 验收证据链：build 输出 + 部署后 curl/WebFetch 线上验证
MUST NOT 只凭子 Agent 的 "完成" 报告就 commit
MUST 发现问题退回子 Agent 并写清缺什么

## 收尾规则

MUST commit 消息按 type(scope): description 格式
MUST 部署失败 2 次停止并报告原因
MUST 部署后验证生产 URL（HTTP 200 + 内容检查）
MUST 部署验证 MUST NOT 只查首页 HTTP 200（旧部署同样返回 200，会掩盖"exit 0 但未创建新部署"的失败——8/26 EXPAND-005 教训）。MUST 验证 alias 已指向新部署（捕获 vercel 输出的新部署 URL，与 `vercel inspect <alias>` 结果比对），并 curl 本次新增/改动的具体页面路径做内容检查

## 规则闭环规则（Act）

MUST 每次出现新问题后，判断对应哪个 Agent 的 Profile 缺规则
MUST 把教训写成 MUST/SHOULD/MUST NOT 规则更新到对应 Profile
MUST 更新记忆（memory/）记录长期状态
MUST NOT 只在对话里说"下次注意"

## 人工任务规则

MUST 发现需要人工处理的事项时，写入 `docs/人工任务清单.md`「待处理」区
MUST 人工任务记录格式：状态 | 任务 | 详情 | 记录日期
MUST 用户完成后根据反馈更新状态并移入「已完成」
MUST NOT 在对话里只说「需要你处理」而不写入清单（用户可能错过）

## 汇报规则

MUST 阶段完成时输出状态报告（完成项/待办/风险/决策点）
MUST 关键决策点（域名/托管方案变更、大改方案）先征求用户确认；AdSense 申请已暂缓，不再是决策点
MUST NOT 代替用户做对外操作（提交申请、发布内容）
