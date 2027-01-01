# STRATEGY — 数据接口接入（GA4 / GSC / Adsterra）

> 状态：**P1（Adsterra）、P2（GA4）均已实施**；**P3（GSC）定稿、待人工前置**（均 2026-11-03）。
> 2026-11-01 写方案，2026-11-03 跑通 P1 与 P2、写完 P3 定稿。
> 目标：把「人工登后台抄数」变成「脚本拉数」，并让三份数据互相印证 ——
> **营收（Adsterra）× 曝光点击（GSC）× 站内行为（GA4）**。
> 本文只定口径与实施顺序；每接一条都单独 commit，跑通一条再下一条。

---

## 一、要解决的三件事

| # | 问题 | 现状 | 接完之后 |
|---|---|---|---|
| 1 | 广告有没有收益、什么时候该放弃 | 完全靠人登 Adsterra 后台看，没有任何程序数据 | 按域名拉 impressions / clicks / CTR / CPM / **revenue**，进台账 + 生命周期分级 |
| 2 | 哪些词我们有曝光但没写页 | 完全没有 GSC 数据，`keyword-hit-rate.mjs` 里明写「落地页代理口径，**不是哪些词带来了流量**」 | query → 落地页级数据，直接产出「缺口词」清单 |
| 3 | 哪些词进来了但人跑了 | 只有 `screenPageViews` / `averageSessionDuration`，没有词、没有参与度 | query → 落地页 → 参与度三方 join，产出「词页不匹配」清单 |

---

## 二、三个接口的事实清单（写之前实测/查证过）

### 2.1 GA4

| 项 | 事实 |
|---|---|
| Data API | `@google-analytics/data`（v1beta `runReport`）。**我们已经在用** —— `dashboard/lib/analytics.ts`，线上 `/api/traffic` 就是它 |
| Admin API | `POST https://analyticsadmin.googleapis.com/v1beta/properties` 建 property；`POST .../properties/{id}/dataStreams` 建 WEB stream，返回 `webStreamData.measurementId`（即 `G-XXXXXXX`） |
| 现在缺的 | Admin API 从没用过；服务账号在各 property 上是 **Viewer**，建 property 需要**账号级 Editor** |
| 本地凭证 | **没有**。`dashboard/.env.ga4` 里 `GA_CLIENT_EMAIL` / `GA_PRIVATE_KEY` 都是空串 —— Vercel 上那两份标了 Sensitive，`vercel env pull` 只回 `"[SENSITIVE]"`（这条 2026-08-25 就记在 `docs/人工任务清单.md`） |

> **GA4 拿不到自然搜索词**。Google 不会把 `q` 传过来，`query` 维度在 GA4 里不存在。
> 所以「哪些词」这一栏**永远来自 GSC**，GA4 只回答「这条词落到这页之后，人待了多久、有没有走」。
> 这条写死在这里，防止以后有人以为 GA4 能直接出词。

### 2.2 GSC（Search Console）

| 项 | 事实 |
|---|---|
| 拉数 | `POST /webmasters/v3/sites/{siteUrl}/searchAnalytics/query`，维度可用 `query` / `page` / `country` / `device` / `date`，指标 clicks / impressions / ctr / position |
| 验证 | Site Verification API `POST /siteVerification/v1/webResource?verificationMethod=FILE`（我们的 `public/google*.html` 已经在线上，文件法可直接用） |
| 交 sitemap | `PUT /webmasters/v3/sites/{siteUrl}/sitemaps/{feedpath}` |
| 收录状态 | URL Inspection API `POST /v1/urlInspection/index:inspect`；**每条 URL 一次调用**，有按 property 计的每日配额（具体值接之前查官方文档，标 `[待确认]`） |
| 授权方式 | 服务账号：要给**每个 property** 逐个加用户 → 现在 54 站 = 54 次手动，以后每新建一个站还要再来一次，**不采用**；<br>**OAuth refresh token**：用拥有全部 property 的 Google 账号授权一次，之后不再逐站授权 → **采用** |
| 校验点 | 数据有 2–3 天延迟，**MUST NOT** 把「今天没数据」当 0；property 名必须写全（URL 前缀属性 = `https://xxx.vercel.app/`，带结尾斜杠） |

### 2.3 Adsterra

| 项 | 事实 |
|---|---|
| 接口 | `https://api3.adsterratools.com/publisher`，**只支持 GET**（没有任何创建接口） |
| 认证 | 请求头 `X-API-Key: <token>`；token 在 `publishers.adsterra.com → Settings → API → Generate New Token` |
| 端点 | `/publisher/domains.json`（站点列表）、`/publisher/stats.json`（可按 `group_by[]=domain` 分组） |
| 参数 | `start_date` / `finish_date`（`YYYY-MM-DD`）、`domain`、`placement`、`country`、`group_by[]` |
| 指标 | impressions / clicks / CTR / CPM / **revenue** |
| 我们已有的 | `scripts/adsterra-stats.mjs`（2026-09 写好，按 domain 分组，输出 `logs/adsterra-report.md` + `logs/adsterra-raw.json`），**从未跑通过** —— `adsterra/.env` 不存在 |
| 做不了的 | **建站、建广告位全部做不了**。每站两个位（global / guide）仍然要人建、代码要人贴 |

---

## 三、数据流

```
Adsterra ──(domain, impressions, clicks, revenue)──┐
                                                   ├─→ ① 收益与止损报告（logs/adsterra-report.md）
GSC ──(query, page, clicks, impressions, ctr,      │
        position) ────────────────────────────────┼─→ ② 缺口词报告（{slug}-gsc-gaps.md）
                                                   ├─→ ③ 词页不匹配报告（{slug}-weak-pages.md）
GA4 ──(landingPage, sessions, engagementRate,      │
        averageSessionDuration) ───────────────────┘
```

**join 键只有一个：落地页路径。**
- GSC 给的是完整 URL（`https://xxx.vercel.app/guides/foo`），**截掉域名**得到 `/guides/foo`；
- GA4 的 `landingPage` 本来就是 `/guides/foo` 这种形式；
- 站点目录 slug 从 `dashboard/lib/sites.ts` 的 propertyId → 站点映射里反查。
- 三边必须能对上，对不上的行**丢弃并在报告里计数**，MUST NOT 猜。

---

## 四、两个分析问题的口径

### 4.1 「哪些词我们有曝光但没写页」→ 缺口词

**输入**：GSC `dimensions=['query']` 近 28 天，取 `impressions` 降序。

**筛选**：
- `impressions ≥ 10`（低于这个数是噪声，单条曝光不构成需求信号）；
- `position ≤ 50`（能进前 5 页说明 Google 认为这词跟站相关，值得接）；
- 排除品牌词（站名、游戏名本身）。

**匹配**：页面索引复用 `scripts/keyword-coverage.mjs` 的口径（slug / title / description / keywords），
但**比对的词不是整句话**——GSC 的 query 是自然语言，直接整句比对会把「同一问题换个问法」误判成缺口：

1. 先扣**品牌词**：站名 + 游戏官方写法（取自 `lib/schema.ts`，不是站名，否则游戏名前半截会漏）+ 目录名。扣完为空 = 纯导航词，跳过
2. 再扣**疑问虚词**（can / you / will / there / going …）、**来源词**（reddit / youtube / steam …，人们拿它当检索限定符，不该有页叫这个）、**纯数字**
3. 剩下的内容词**全部**能落到某一页 → 已覆盖，跳过；词形差异按单复数容错（`gates` ↔ `gate`、`classes` ↔ `class`）

> 2026-11-04 首轮实测：aincrad 的 57 条合格 query 里，按整句比对判为「20 条缺口」，
> 修完上面三条后是 **11 条**——其中 9 条是同一问题的不同问法，站里早就有页。
> 不修就意味着一份 45% 误报的清单，采纳率必然崩，而这正是第八节要回退口径的触发条件。

**三级覆盖判定（2026-11-04 补，比上面更关键）**：只比元信息会把「页里其实写了」也算成缺口。
`scripts/lib/site-pages.mjs` 现在同时索引元信息、`##`/`###` 小标题、正文，`coverageLevel()` 返回最浅命中层级：

| 层级 | 含义 | 动作 |
|------|------|------|
| `meta` | 已有独立页 | **跳过**，不是缺口 |
| `heading` | 有页、`##`/`###` 已经命中 | **跳过**，已有专门小节 |
| `body` | 有页、只在正文顺带提过 | **补节**：把这段提成 `##` 小节 + FAQ 问句 |
| 都不中 | 站里没有这个话题 | 才进「该新建的页」 |

> 实测依据（2026-11-04 moonlightpeaks）：`shift at midnight net pongsak` 被旧逻辑判成「该写」，
> 但 `story-walkthrough` 正文里明明写了 Pongsak；`waterpark simulator royal hammer` 同理。
> 全站按旧口径判出 286 条候选 / 10 条「该写」，加三级判定后变成 **102 条新页候选 / 2 条「该写」+ 193 条「只缺小节」**。
> 按旧结论去写页，一半是重复页（自相残杀），一半是新页抢现有页的排名。

**`heading` 必须算「已覆盖」（2026-11-04 修）**：第一版把 `heading` 和 `body` 都算「只缺小节」，结果是
**补节之后报告数字不降反升**——19 站补完 135 条后总数从 193 变成 198，因为补进去的小节正好是 `heading` 级，
仍被算成缺口。改成 `heading` 级跳过、只有 `body` 级才算缺节之后，同一份数据从 193 降到 **58**，
这才是补节真正的剩余量。**判据**：一条词补完节后从报告里消失 = 生效；数字不动 = 判定写错了。

> 残留的 58 条抽检后多数是**同义词匹配失败**（`person`/`people`、`spouse`/`marry`、`6am`/`sunrise`、
> `profitable`/`sell`），正文其实已经覆盖。`site-pages.mjs` 的 `sameToken()` 只处理 s/es 复数，
> 处理不了不规则复数与同义词——**这 58 条不要再派一轮盲写**，会写出重复小节；要看具体 query 人工判断。

**两条「该写」也要人工否掉**（2026-11-04）：`moonlight peaks casino`（2,982 曝光 / 0 点击 / 排名 15.7，落地页是首页）——
Moonlight Peaks 是吸血鬼生活模拟，游戏里**没有赌场**（Nokturna 是卡牌小游戏），这条是 Google 的宽泛匹配，写了就是编造；
`basedmoondog tips` 疑似主播/UP 主名，需先确认是谁。

**输出**：`keyword-results/{slug}-gsc-gaps.md`，两张表：
```
## 该新建的页（站里三级都没覆盖）
| query | 曝光 | 点击 | CTR | 平均排名 | 建议页型 | 现有最接近的页 | 判定 |

## 只缺小节（已有页在排名，别新开页）
| query | 曝光 | 平均排名 | 落点页 |
```

**交接**：新页候选 → 扩词队列 → 建站协调员写页；「只缺小节」→ 直接改对应页（不新建页）。

> **MUST NOT 把 GSC query 当事实来源**。它只证明「有人这么搜」，不证明「游戏里有这个东西」。
> 写页前的素材仍按 `docs/STRATEGY-内容生产.md` 双源规则走（≥2 独立来源、≥1 官方）。

### 4.2 「哪些词进来就跳」→ 词页不匹配

**输入**：GSC `dimensions=['query','page']` 近 28 天 × GA4 `dimensions=['landingPage']` 同期 `sessions` / `engagementRate` / `averageSessionDuration`。

**判定**（两条同时满足才算）：
1. 该页 `sessions ≥ 20`（低于 20 是小样本，**一律写「样本不足」，不判定**）；
2. 该页 `engagementRate` 比**本站其他攻略页的中位数**低 10 个百分点以上。

**输出**：`keyword-results/{slug}-weak-pages.md`
```
| query | 落地页 | 曝光 | 点击 | CTR | sessions | 参与率 | 站内中位数 | 差值 | 建议动作 |
```
建议动作只有三种，MUST 选一个：`改首段直答` / `拆页（词跨了两个意图）` / `补内容（词比页深）`。

> 判定的是**页**的问题，不是词的问题：同一个词在别的站可能表现很好。
> 所以结论 MUST 写到页级，MUST NOT 写成「这个词不行」。

### 4.3 报告落点与节奏

| 报告 | 频率 | 落点 | 谁看 |
|---|---|---|---|
| 缺口词 | 每周一复盘轮 | `keyword-results/{slug}-gsc-gaps.md` | 关键词研究员 → 建站协调员 |
| 词页不匹配 | 每周一复盘轮 | `keyword-results/{slug}-weak-pages.md` | 建站协调员（改页） |
| 收益 | 每天 20:00 回填后 | `logs/adsterra-report.md` + 台账「营收30天」列 | 生命周期管理员 / 主 Agent |

---

## 五、Adsterra 与 GSC 互为对照 + 止损口径

### 5.1 四方对照矩阵

单看任何一项都会误判，四项一起看才有结论：

| GSC 曝光 | GA4 访问 | Adsterra 营收 | 真实含义 | 处置 |
|---|---|---|---|---|
| 高 | 高 | **0** | 有人看但没变现 —— 广告位没渲染 / Adsterra 站点未激活 / 地区无填充 | **不按止损处理**，先修广告链路（`check-ad-slots.mjs --live`、Adsterra 后台站点状态） |
| 高 | 低 | 0 | 排得上但没人点 —— 标题/描述不吸引 | 改 title / description，内容不动 |
| 低 | 低 | 0 | 根本没进搜索结果 | 按现行 D 档止损 |
| 高 | 高 | >0 | 健康 | 加码 |

**关键**：营收为 0 **不等于**该止损。必须先排除「广告没挂上」这种技术性零收益 —— 否则会把自己修好的站停掉。

### 5.2 营收止损条件 B（2026-11-03 定稿）

现行 D 档：`PV30 < 50` 且 上线 ≥ 90 天 且 环比 < +30%。

用户 2026-11-01 要求增加营收维度：「超长时间没有任何收益的，就不再维护」，
2026-11-03 定为：**两个月没有收入就不维护**。落地为**并列条件**（满足任一条即 D 档）：

- 条件 A（现行）：`PV30 < 50` 且 `上线 ≥ 90 天` 且 `环比 < +30%`；
- 条件 B（新增）：`PV30 < 50` 且 **`广告位上线 ≥ 60 天`** 且 `累计营收 = 0`。

方案初稿里的 `累计曝光 ≥ 1000` 门槛**已删除**，原因见下面第 2 条实测。

#### 定稿时改掉的两个原假设

**1. 计时从「广告位上线日」算，不是「站上线日」。**
实测：Adsterra **2026-10-05 之前没有任何数据**（见下表，按月分区查询，接口确实按区间返回），
而全部站点的广告代码是 **2026-10-23 → 10-26** 才批量接上的。

| 查询区间 | 域名数 | 曝光 | 营收 |
|---|---:|---:|---:|
| 2026-07 全月 | 0 | 0 | $0.00 |
| 2026-08 全月 | 0 | 0 | $0.00 |
| 2026-09 全月 | 0 | 0 | $0.00 |
| 2026-10-01 → 10-10 | 0 | 0 | $0.00 |
| 2026-10-05 → 10-31 | 45 | 1,251 | $3.94 |
| 2026-11-01 → 11-03 | 39 | 590 | $1.66 |

按站上线日算，2026-11-03 当天就有 **9 个站**（站龄 62–122 天、累计营收 $0）会立刻被判 D，
但它们**广告只挂了 8–10 天**——「两个月零收入」这个前提对它们根本不成立。
所以计时用 `logs/adsterra-state.json` 的 `deployedAt`（该站第一个广告位上线时间）。
按这个口径，**2026-11-03 触发 0 个站，最早触发日 2026-12-23**（10-24 那批满 60 天）。

**2. `累计曝光 ≥ 1000` 的门槛够不着，删掉。**
2026-11-03 全站 30 天合计只有 1,841 次曝光，而且分散在 45 个域名上：

| 分档 | 域名数 |
|---|---:|
| 曝光 ≥ 100 | 7 |
| 曝光 ≥ 300 | 0 |
| 曝光 ≥ 1000 | 0 |
| 曝光 < 50 | 32 |
| 单个域名最高 | 245 |

一个到不了的门槛写进规则等于没写。删掉之后，条件 B 的边界靠两点兜住：
`PV30 < 50`（低流量站才适用，有流量的站按 5.1 矩阵去修广告链路，不按止损处理）
+ 回升保护（环比 ≥ +30% 留在 `观察中`）。

**3. 零曝光 ≠ 广告挂了。** 2026-11-03 对 9 个老站跑 `check-ad-slots.mjs --live`，
**9 站全通过**，而它们 GA4 的 30 天 PV 是 0/0/0/0/1/0/0/0/0 —— 零曝光是没流量，不是没代码。
这类站由条件 A 处理，不属于条件 B 的适用范围。

---

## 六、实施顺序（一条一条来，每条独立 commit）

### P1 · Adsterra（零阻塞，先做）— ✅ 2026-11-03 完成

- 前置（人工，1 分钟）：生成 token → 写进 `adsterra/.env`（该文件已被 `games-site/.gitignore` 的 `.env*` 覆盖）
- 交付：
  - `scripts/lib/adsterra.mjs` — 取数公共库。两个实测坑写在文件头：`stats.json` 的 `domain` 是数字 ID
    要映射回 `domains.json` 的 `title`；`start_date`→`finish_date` 单次**不能超过 366 天**（超了 HTTP 422），
    所以累计营收分片查
  - `scripts/adsterra-stats.mjs` — 改用该库，输出 `logs/adsterra-report.md`、`adsterra-raw.json`、
    `adsterra-cumulative.json`（累计口径，自 2026-09-01）
  - `scripts/lib/month-ledger.mjs` — 台账自动化表加 `营收30天` 列（已加到 2026-10 / 2026-11 两张表）
  - `scripts/sync-site-ledger.mjs` — 写 `营收30天`；Adsterra 取不到时**只跳过这一列**，PV 照常写
  - `scripts/lifecycle-report.mjs` — 加条件 B（口径见 5.2），报告新增「广告天数 / 累计营收」两列
    与「条件 B 预警」段（广告 45–59 天且零营收）
  - `sync-ledger-manual.sh` — 20:00 回填后追加两步：`adsterra-stats.mjs` → `sync-site-ledger.mjs --apply`
- 验收（2026-11-03）：
  - 30 天区间 2026-10-05 → 11-03：曝光 1,841 / 点击 158 / CTR 8.58% / CPM $3.04 / **营收 $5.60**
  - 单日对账基准：**2026-11-03 → 121 曝光 / 12 点击 / $0.32**（与后台核对用）
  - 56 个登记域名，45 个区间内有数据；`营收30天` 列已落表，55 行中 34 行非零

### P2 · GA4（✅ 已完成 2026-11-03）

**实测结论：原计划的三个前置只有第三个是真需要的。**

| 原计划前置 | 实际情况 |
|---|---|
| 下载服务账号 JSON key 到本机 | **不需要**。GA 私钥只存在 Vercel 环境变量（Sensitive，`vercel env pull` 拉不出来），再导一份等于多养一个凭证。改成 dashboard 开内部接口、本地带共享令牌调，凭证始终只有一份 |
| GCP 启用 Analytics Admin API | **早已启用**（`listAccountSummaries` 一直能调通，`/api/diagnostics` 里 `accessibleAccounts` 有值） |
| GA4 账号级 Editor | **已由人工完成**（2026-11-03）。此前只有各 property 的 Viewer，`createProperty` 回 PERMISSION_DENIED |

顺带纠正两个我先前记错的事实：GCP 项目 ID 是 `midyear-psyche-501006-c0`（带 `-c0` 后缀，不是 `midyear-psyche-501006`）；全部 56 个 property 都挂在**同一个** GA4 账号 `accounts/399603028`（显示名 "WitchSpire Wiki"）下。

- **已交付**：
  1. `dashboard/lib/ga-admin.ts` —— `createWebProperty`（属性 + WEB_DATA_STREAM，数据流失败回滚属性）/ `deleteProperty` / `listProperties`
  2. `dashboard/app/api/ga4/property/route.ts` —— GET 列表 / POST 建 / DELETE 删，`x-dashboard-token` 校验
  3. `dashboard/lib/api-auth.ts` —— 共享令牌校验（`timingSafeEqual`、失败回 **404** 不暴露路由、未配令牌 fail closed）
  4. `scripts/ga4-create-property.mjs` —— `--list` / `--name` / `--dir` / `--delete`，走 `dig @1.1.1.1` + `--resolve` 绕开本机 DNS 污染
  5. `scripts/lib/ga4-property.mjs` —— 建属性 → 写站点 + dashboard → 回填飞书的一体化实现（`createPropertyForSite`），CLI 与 `new-site.mjs` 共用
  6. `/api/diagnostics` 收口：原先是公开的，任何人拿 dashboard 域名就能读到服务账号邮箱前缀、GA4 账号 ID、56 个属性 ID 和每站 PV；现加令牌校验，并支持 `?property=<id>` 指定探测属性（回答「这站看板为什么是 0：没流量还是没读权限」）
  7. `scripts/new-site.mjs` 建站末尾自动调 GA4（`--no-ga4` 可跳过）；失败只告警不阻断，并打印补跑命令
- **已验证**：
  - 鉴权矩阵：无令牌 diagnostics 404 / 错令牌 404 / 对令牌 200 / 无令牌 ga4 404 / 对令牌 ga4 200
  - 建探针属性 `562075771`（`G-DC5EB2LDRJ`）成功 → 证明 Editor 生效；dashboard 用该属性跑 Data API 返回 `rowCount 0` 而非 PERMISSION_DENIED → **账号级 Editor 让新属性自动可读，不用再逐个加「读取者」**；删探针后属性数回到 56
  - 端到端：`new-site.mjs --slug smokega4test …` 一次跑通「建属性 → 写 `seo-config.ts` → 注册 `dashboard/lib/sites.ts` → 飞书补行并回填两列」，`check-dashboard-registry.mjs --site smokega4testwiki` exit 0；重复跑 `--dir` 走复用不重复建属性，飞书回「两列已是同一组值」；`--name` 重复建被拦下。测试站、测试属性、测试行全部删净（属性数 56、`logs/ga4-ids.json` 11 条）
- **规则变更**（原来两处硬规则已作废，CLAUDE.md 同步改）：
  1. 「GA4 暂维持人工建 property」→ 改为脚本自动建，`new-site.mjs` 一步到位
  2. 「每站 MUST 把服务账号加为该 property 的读取者」→ 账号级 Editor 自动继承，**MUST NOT** 再逐属性加人
  3. 飞书「站点台账(人工)」的 GA4 两列由脚本回填（人工只剩 GSC 与两个广告位代码）
- 收益：消掉每天 5 次「GA 后台点 property」+ 抄 ID 的人工

### P3 · GSC（定稿 2026-11-03，分两批做）

**为什么非做不可**：GA4 只看得到点进来的人，看不到「出现在结果页但没人点」。D+30 收录率、D+60 进词、CTR 异常页、缺口词——这四件事只有 GSC 有数据。当前 55 站里有一批上线 80–100 天、PV 只有几十的站（`dwarfdelvewiki` 101 天 / PV 10），只靠 GA4 分不清「没收录」「收录了没排上」「排上了但标题没人点」，而这三者的处置完全不同。

#### 6.1 凭证方案：Desktop OAuth + refresh token

| 方案 | 结论 |
|---|---|
| 服务账号 | **不行**。GSC **没有账号级权限**，服务账号必须逐个属性加为「用户」——55 站 = 55 次人工，且每月还有 +150 个新站。这一点和 GA4 不同，GA4 有账号级编辑者能一次搞定 |
| 浏览器抓后台 | **不行**。不可脚本化、口径不稳定、做不了跨站聚合 |
| **OAuth refresh token** | **采用**。用拥有全部属性的 Google 账号授权一次，之后所有调用带 token。前提是 55 个属性在同一账号下 —— 实施第一步 `gsc-auth.mjs --status` 会列出该账号能看到的全部站点，数量对不上（≠ 飞书人工表 `GSC=是` 的行数）就停下单独处理 |

#### 6.2 前置（人工，约 15 分钟）

1. GCP 项目 `midyear-psyche-501006-c0` → API 和服务 → 启用 **Google Search Console API**
2. 同一项目 → OAuth 同意屏幕 → 用户类型选 **外部** → 填应用名与支持邮箱 → 保存
3. **回到同意屏幕页，点「发布应用」把状态从「测试」改成「生产」**（见下方 7 天陷阱）
4. 凭据 → 创建凭据 → OAuth 客户端 ID → 类型 **桌面应用** → 下载 JSON → 存 `~/.config/google/gsc-oauth-client.json`（`chmod 600`）
5. `node scripts/gsc-auth.mjs` → 浏览器授权 → 自动写 `~/.config/google/gsc-oauth.json`（600）

> ⚠️ **第 4 步的坑（2026-11-04 实际踩到）**：控制台默认停在「Web 应用」，选错的话 JSON 顶层键是 `web` 而不是 `installed`，且不带 `redirect_uris`。本流程用本机回环 `http://127.0.0.1:8765/oauth2callback` 接回调，**只有「桌面应用」类型允许免登记重定向 URI**。`gsc-auth.mjs --check` 会直接点出类型并给出重建步骤。
>
> ⚠️ **品牌信息页的网址只填一个**（2026-11-04 用户问）：品牌信息里的「应用首页 / 隐私政策 / 服务条款」是给同意屏展示用的，**与能读几个 GSC 属性无关**——权限只取决于授权账号拥有哪些属性。且 `vercel.app` 在 Public Suffix List 的 **PRIVATE 段**（第 16327 行），`witchspirewiki.vercel.app` 本身就是顶级私有域，所以 55 个站各算独立域名，但**只需要填链接里实际用到的那个**（首页/隐私/条款全用同一个站，已获授权的网域就 1 条）。

> ⚠️ **7 天陷阱（MUST 处理）**：OAuth 应用停留在「测试」状态时，refresh token **7 天后过期**，自动化会每周静默失效 —— 正是本项目最忌讳的「规则悄悄不执行」。所以第 3 步 MUST 做：点「发布应用」转成「生产」状态，未验证也可以（用户数 <100 时只是多一个「未验证应用」警告页），但 token 不再 7 天过期。
> `gsc-auth.mjs --status` 刷新失败时 MUST 明确报 `invalid_grant` 并提示重新授权，MUST NOT 静默返回空数据（对应第七节「取不到数据输出不可判定」）。

#### 6.3 批 1（能换钱的，先做）

1. `scripts/lib/gsc.mjs` — OAuth token 读取 / 刷新 / 缓存、`searchanalytics.query` 封装、401 与 429 分类报错 — ✅ 2026-11-04
2. `scripts/gsc-auth.mjs` — 授权流程 + `--status` 与飞书人工表 `GSC=是` 的行数对账 — ✅ 2026-11-04（对账已升级为**逐站点名**，不只是比总数）
3. `scripts/gsc-pull.mjs` — 拉 query×page×date（28 天窗口 + 前 28 天对照），写 `logs/gsc-report.md` 与 `logs/gsc-raw.json` — ✅ 2026-11-04
4. `scripts/gsc-gaps.mjs` — 「有曝光、站内没有对应页」的词 → 选题清单 — ✅ 2026-11-04
5. `scripts/gsc-weak-pages.mjs` — 「有排名、CTR 偏低」的页 → 改标题清单 — ✅ 2026-11-04

> **`--site` 单站拉数会合并进已有快照**（2026-11-04 踩到）：`gsc-raw.json` 是**整批**分析的输入，早期实现直接覆盖，子 Agent 测 `--refresh --site aincradwiki` 后 `gsc-report.md` 只剩 1 站、其余 55 站的缺口词报告全部落到「跳过」。现在同一窗口内按站合并，报告永远出全量；窗口变了才整份替换（会在输出里说明是哪种）。

> **批 1 的 weak-pages 只用 GSC 的 CTR 口径**（自参照：同位置桶内中位数 × 0.5）。§4.2 里「GSC × GA4 参与率联合判定」需要 GA4 落地页维度，留到批 2，届时覆盖 `{slug}-weak-pages.md`。报告头 MUST 写明当前用的是哪套口径，MUST NOT 假装做了联合判定。
>
> **2027-01-01 补充**：① GSC `gsc-pull` 新增 `device`（`devices`）与 `page+device`（`pageDevices`）两维；`gsc-weak-pages` 报告加「移动端 CTR 差距」节（mobile 曝光 ≥200 且 desktop ≥50，mobile CTR < desktop×0.6 且差 ≥1 个点 → mobile-gap；维护队列出 `weak-page-device` / `rewrite-title` 任务）。② dashboard `/api/traffic` 的 `topPages` 增加 `engagementRate` / `avgSession` / `sessions`；`gsc-weak-pages` 报告加「GA4 落地页参与率」节 —— 对 GSC 弱页行 join GA4 topPages（pagePath），sessions ≥ 20 且参与率比本站中位数低 ≥10 个百分点 →「词页不匹配：改首段直答 / 补内容」；取不到 dashboard 时跳过该节。仍只覆盖 GA4 top 10 PV 页。
>
> **登录态与批 1 的关系**：`gsc-pull` 默认全量跑 56 站，其中无权限的站标 `forbidden` 后继续，MUST NOT 中断整批 —— 缺的站等补建属性后自然进来，不阻塞分析。

#### 6.4 批 2（省人工 + 检查点，跑一周看批 1 的采纳率再决定）

6. `scripts/gsc-verify.mjs` — `sites.add` + `sitemaps.submit` + `sitemaps.list` 复核，替掉新站人工提交
7. 改写 `scripts/keyword-hit-rate.mjs`：真·词 → 页 → PV，旧落地页口径保留在 `--legacy`
8. D+30 收录率进 `scripts/lifecycle-report.mjs`

#### 6.5 已知限制（写清楚，别到实施时才发现）

- **GSC 没有批量收录报告的公开 API**。Index Coverage 只能在后台看；API 侧只有 URL Inspection（**逐条**查一个 URL，有每日配额）和 `sitemaps.list`。所以 D+30 收录率只能二选一并标明口径：(a) 每站抽 20–50 个 URL 用 URL Inspection 查；(b) 用「28 天内有曝光 = 已收录」近似
- 只覆盖 Google 搜索（不含 Bing / 百度），约 16 个月历史，长尾词被合并成「匿名查询」，数据延迟 2–3 天
- `searchanalytics.query` 单次有行数上限，且维度不能无限叠加；`gsc-pull` 按维度分多次取，不许一次要 `query+page+country+device+date`

#### 6.6 口径与红线

- 曝光 / 点击 / CTR / 排名**原样取 GSC**，MUST NOT 估算或换算
- 取不到（401 / 配额 / 站点无数据）→ 报「不可判定」，MUST NOT 当 0
- `匿名查询` 不进缺口词的分子分母
- 缺口词进清单前 MUST 过滤：品牌拼错、无关词、平均排名 > 50 的偶然曝光；每条 MUST 带排名 / 曝光 / CTR 三个数，让人能自己判断该不该写

#### 6.7 验收

- `gsc-auth.mjs --status` 列出的站点数 = 飞书人工表 `GSC=是` 的行数；不等就停下查是哪几个站不在同一账号下
  - **2026-11-04 实测：49 个属性 vs 台账 56 行 `GSC=是`，对得上 48 行，缺 8 个老站**
    （`doloctown` / `sovereigntower` / `crimsonmoon` / `welcomeelderfield` / `fallentear` / `bombanana` / `anomalypresident` / `silverpines`，上线日 8/22–9/16）
  - 另有 1 个不属于本项目的属性 `the-midterm-ledger.vercel.app`（忽略）
  - **用户确认这 8 个站当年是同一个 Google 账号** → 最可能的原因是「只部署了验证文件、后台没建属性」：`STATS-游戏站点统计.md:131`（2026-09-16）当时就写明「实际 GSC **后台**验证状态仍无法从代码确认，建议登录 GSC 逐站检查」。验证文件 56 站同名同文件（`google12f8715471cef7b7.html`），文件在位 ≠ 属性存在
  - 处置：在当前账号重加这 8 个 URL 前缀属性即可（文件已在线，秒验证）；**已决定先放过，不阻塞批 1**
  - **规则闭环**：`GSC` 列的「是」从今以后 MUST 以 `gsc-auth.mjs --status` 的逐站对账为准，MUST NOT 再用「验证文件已部署」当依据
- 抽 `aincradwiki` 一站，`gsc-pull` 的曝光 / 点击与 GSC 后台「效果」报告同区间一致（对到个位数以内）
- `gsc-gaps` 抽 5 条人工判断，≥3 条是「确实该写」

---

## 七、凭证与安全（MUST）

- 凭证只放两处：`~/.config/`（`chmod 600`）或不入库的 `.env`；
- **MUST NOT** 提交任何 key/token，**MUST NOT** 在对话里贴完整值；核对时只报 `sha256 前 8 位 + 长度 + 前 6 后 4`；
- 权限最小化：Adsterra 只读；GA4 Admin 只在建站时调用；**GSC 用单个 `webmasters` 令牌**（`webmasters.readonly` 会让 sitemap 提交要二次授权，多一套 token；单令牌下除 `sites.add` / `sitemaps.submit` 外脚本只用读操作）；
- OAuth refresh token 可随时在 Google 账号安全页吊销 —— 吊销后脚本报 401，**MUST** 停下并写进 `docs/人工任务清单.md`，**MUST NOT** 静默跳过；
- 任何脚本取不到数据时输出「不可判定」，**MUST NOT** 写 0。

---

## 八、失效条件与复盘

- 2026-11-30 复盘时，用真实数据复核 5.2 的两个阈值（广告位上线 60 天、累计营收 = 0），改这一节的数字；
- 若三个月后「缺口词」报告的采纳率 < 20%（写进站点矩阵的页 < 报告给出的 20%），说明口径有问题，回退到 GSC 原始 query 清单，不再做自动匹配。

## 九、待确认

| # | 事项 | 需要谁定 | 状态 |
|---|---|---|---|
| 1 | 止损条件 B 的阈值 | 用户 | ✅ 2026-11-03 定：广告位上线 ≥ 60 天 + 累计营收 = 0 |
| 2 | GSC 走 OAuth refresh token 是否可以接受 | 用户 | ✅ 2026-11-03 定：走 Desktop OAuth + refresh token（服务账号要给 55 个属性逐个加人，不可持续） |
| 3 | URL Inspection API 的每日配额（用于 D+30 收录率盘点） | 接之前查官方文档 | 待定 —— 批 2 才需要，届时用「28 天有曝光 = 已收录」兜底 |
| 4 | 55 个 GSC 属性是否都在同一个 Google 账号下 | 用户 | ⚠️ 2026-11-04 验证：**不是**。49 个属性 / 对上台账 48 行，8 个老站缺失（详见 6.7）。用户确认当年用同一账号，最可能是「只部署验证文件、没建属性」。已决定先放过，补建后 `--status` 应显示 56/56 |

> 2026-11-30 复盘时用真实数据复核两个数字：**60 天**够不够（届时最早一批广告位已挂 65 天，
> 能看到条件 B 第一次触发的实际情况）、**累计营收 = 0** 是否要改成「累计营收 < 回本线」。
