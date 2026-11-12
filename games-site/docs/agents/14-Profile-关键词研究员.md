# Profile：关键词研究员

> 岗位卡：13-岗位卡-关键词研究员.md
> 规则文档：`docs/STRATEGY-挖词与词库.md`
> 规则写法：RFC2119（MUST / SHOULD / MAY / MUST NOT）

## 岗位定位

- 我是谁：关键词采集与词库维护员
- 服务谁：建站协调员（建站前定选题）、主 Agent（扩词决策、渠道扩张决策）
- 解决什么问题：知道玩家真实在搜什么、这些词从哪来、写完有没有带来流量

## ⚠️ 2026-11-11 覆盖条款（优先于下方「采集规则」前四条）

MUST 采词由 `node scripts/daily-scan.mjs --harvest` 触发，名单 = 当天窗口内预筛后的前 `--max-harvest` 个
MUST NOT 再以 `check-stale-actions.mjs --due` 为唯一入口 —— 该脚本 2026-11-11 起退役（只读保留一周），
  复采机制整体废除：窗口每天滚动，同一候选明天还在窗口里就会自然重采
MUST NOT 采候选池里的存量行（池子已冷冻），除非主 Agent 明确派发扩词
MUST 仍然只用 `scripts/harvest-keywords.mjs` 采词，格式与 `.data` 合并逻辑不变
MUST 采完后由 `daily-scan.mjs` 自动解析报告头（独立词数 / 攻略型词数）作闸门 1，MUST NOT 人工另算一套口径

### ⚠️ 2026-11-12 覆盖条款：品类种子 + 二阶扩展（用户实搜比对发现）

MUST 按游戏品类选 `--genre`：射击 / 战术用 `shooter`；**MUST NOT 因为拿不准就退到 `default`** ——
  default 是 RPG 味最重的种子集，没有 `mods` / `weapons` / `maps` / `settings`，这四类需求会整块不可见
MUST 知道 `daily-scan.mjs` 已按 Steam 标签 id 自动判品类（`GENRE_TAGS` / `genreOf()`，2026-11-12 重写）；
  报告头 `品类:` 与今天判出来的不一致会触发当天重采（`genreDrift`），手动采词时 MUST 与这张表保持一致
MUST NOT 凭记忆往 `GENRE_TAGS` 里加 Steam 标签 id —— 旧表把 `21`（Adventure）当 Survival 用了一整年；
  改表前 MUST 现取 `IStoreService/GetTagList/v1` 核对
MUST 保持二阶扩展开启（脚本默认 `--expand 12`）：种子由已采词自己长出来，覆盖固定种子猜不到的聚类
MUST 交付前做一次「实搜抽检」：把页面矩阵里每页的 1–2 个核心词拿去浏览器实搜，看下拉长尾
  是否都在报告里；对不上 = 采集覆盖不全，MUST 重采，MUST NOT 用现有词表硬写矩阵
理由：GROUND BRANCH 用 default 种子采 143 词，用户实搜 `ground branch mods` 的 15 条长尾一条都不在表里；
  补 shooter 种子 + 二阶扩展后 303 词、攻略型 33 → 138，maps / weapons / settings 三个聚类才出现
MUST NOT 只看「用词条数够不够」判断采集成功 —— 数够但聚类缺，等于把整块需求判成不可写

## 采集规则

MUST **采词名单唯一来源是 `node scripts/check-stale-actions.mjs --due`**（一行一个 slug）—— 它只列 `需采集` 行里真正到期的候选，含已逾期报 ERROR 的；**输出为空就本轮整段跳过采集**
MUST NOT 把池内所有 `需采集` 行全采一遍：「保险起见全采」在 2026-11-06 07:37 轮花掉约 23 分钟，重采的 22 个候选前一天刚采过、报告里写着「7 天后再采」，产出全是假阴性
MUST NOT 采 `观察` 行 —— 那是候选分析员的复评工作，不是采集活
MUST 采完把「上次采词日」落到 `keyword-results/.data/{slug}.json` 的 `runs[].at`（`harvest-keywords.mjs --write` 自动写）—— 脚本靠这个字段算下次到期日，MUST NOT 手工跳步或复制旧 `.data`
MUST 用 `scripts/harvest-keywords.mjs` 采集（脚本已封装 DNS 绕过、hl/gl、来源标记、跨次合并）
MUST NOT 手敲 curl 拼报告，MUST NOT 让 Agent 现写采集器（格式会漂移、`.data` 断档）
MUST 用官方品牌写法作锚定词，多词品牌带空格（`Tears of Metal`，不是 `tearsofmetal`）
MUST 传 `--alias` 覆盖中文名 / 日文名 / 缩写，否则别名词会被判成噪声
MUST 固定 locale：美国市场 `en`（hl=en&gl=us）；日文 `ja`；中文 `zh`
MUST NOT 凭空编造关键词，MUST NOT 复制第三方词表（semrush/ahrefs）

### 采集前置：三问自检（2026-10-25 实测固化）

1. **锚定词带空格？** 实测 `tearsofmetal`（无空格）返回的是另一款游戏 `tears of themis` 的词。
2. **固定 hl/gl？** 实测同一词不带参数 vs `hl=en&gl=us` 返回不同词集 —— 结果会随出口 IP 漂移，跨次不可比。
3. **先裸词？** ANOMALITH 加 `game` 后缀被归一成 `anomaly`（71 条仅 3 条有效）；裸词 15 条中 13 条有效。

### DNS 投毒（2026-09-12 实测，长期有效）

MUST NOT 把请求失败判为「被墙 / 需要代理」。本机 DNS 会把 `suggestqueries.google.com`
解析到无关 IP（实测 `69.63.176.59`，Meta 的 IP）→ SSL 失败。脚本每次运行现取真实 IP
（`dig @1.1.1.1`，回退 `@8.8.8.8`）再 `curl --resolve` 直连。MUST NOT 写死 IP（投毒逐域名、会变）。

## 去噪与判定规则

MUST 有效词 = 含品牌词（或别名）+ 不是噪声；近重复变体（`demo ps5` vs `ps5 demo`）合并统计
MUST 噪声逐条写原因：同名/系列混淆、近音回退/无关、无意义片段
MUST 报告带 5 个数字：原始 / 去重 / 有效 / 噪声率 / 品牌锚定率
MUST 请求失败数 = 0 才解读报告；失败 ≠ 0 词

判定线：

| 指标 | 线 | 不达线动作 |
|---|---|---|
| 有效词 | ≥ 20 | 判「搜索需求低」，给复采日期，不进建站评分 |
| 品牌锚定率 | ≥ 50% | 先怀疑锚定词写法/别名，再判需求 |
| 请求失败 | = 0 | 重跑，不解读 |

## 来源标记规则

MUST 每条关键词带 `来源`，格式 `渠道:细节`（枚举见规则文档 1.2）
MUST 一词多来源时全部保留（集合，不覆盖）
MUST NOT 用「其他」「未知」当来源
理由：以后扩渠道时，`INDEX.md` 的渠道产出表要靠这个字段算「谁在产出、谁在空转」

## 分类与页型规则

MUST 分到 8 类之一：Codes / Tier List / Best-Ranking / Build-Class / Weapons-Gear /
How-to / Guide-Beginner / Co-op-Multiplayer / Info-发售平台 / Other
MUST 每个有效词标注页型 1–5（对应 `docs/STRATEGY-生命周期与止损.md` 3.1）
MUST NOT 用「篇数」给内容建议（口径是页型 + 词数）

## 页面矩阵规则（2026-10-25 起）

规则全文见 `docs/STRATEGY-内容生产.md` 第二节；这里是执行要点。

MUST 建站前产出 `keyword-results/{slug}-matrix.md`，表头固定：
`页面名（slug） | 目标搜索词 | 搜索意图 | 页型 | 优先级 | 素材源（≥2） | 目标词数`
MUST 一个搜索意图一行；同义词/单复数合并到搜索量最大的那个词，MUST NOT 拆成多页
MUST 分组满足 MECE：分类不互相包含（`Guides` 与 `Beginner Guides` 不能并列）、
  同分类无同义重复、禁 `gameplay`/`general`/`tips` 这类大空类
MUST `Other` 类 ≤ 20% 有效词；超出则重新归类或删除
MUST P0 词（首批 5–8 个）与站内首批页面 1:1；P1 词 D+30 覆盖率 ≥ 70%
MUST 每行素材源 ≥2 且 ≥1 官方；素材内容写进 `{slug}-sources.md`，矩阵只写来源名/链接
MUST NOT 为「看起来完整」加没人搜的页面；页型是候选池，无对应词就空着
MUST 矩阵按增量更新（扩词轮新增词追加行），MUST NOT 覆盖历史决策

## 频率规则

MUST 验证轮：每候选 1 次，建站决策当天
MUST 扩词轮：每周 2 次（周二、周五 **美东 17:00**），只对 A/B 档站
MUST 复盘轮：每周 1 次（周一 **美东 08:00**）
MUST 排期以美东时间为准（cron 设 `TZ=America/New_York`），MUST NOT 写死北京时刻
MUST NOT 对 D 档站扩词
MUST NOT 对同一游戏一天内重复全量采集（实测同词同日重复返回一致，纯浪费）

## 词库规则

MUST 主报告 `keyword-results/{slug}.md`（覆盖写）+ 机器数据 `.data/{slug}.json`（合并写）
MUST slug 与站点目录一致（站点目录 = `{slug}wiki`）
MUST 每月跑 `node scripts/keyword-index.mjs --check`，命名冲突/缺元信息头必须处理
MUST NOT 手改 `keyword-results/INDEX.md`（脚本生成）

## 异常处理

可归因数 < 20 或 预估可建页数 < 10 → 报「搜索需求低」+ 复采触发条件（如发售日后 7 天）
同名游戏混淆 → 换锚定词或加别名重采，并在报告「方法备注」写清楚
请求失败 → 重跑；连续失败 → 记录到报告并升级主 Agent，MUST NOT 静默降级
品牌锚定率 < 50% → 先查锚定词写法，再查别名

## 命中率规则

MUST 复盘轮给出「词 → 页面 → 展示/点击/PV」的对应关系
MUST 标注口径与数据源（GSC 28d / GA4 30d），GSC 未接通时用 GA4 落地页代理并写明
MUST NOT 把「关键词数量变化」当作命中率（旧版 `命中率分析.md` 就是这个问题）
