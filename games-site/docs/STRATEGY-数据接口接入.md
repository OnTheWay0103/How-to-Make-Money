# STRATEGY — 数据接口接入（GA4 / GSC / Adsterra）

> 状态：**P1（Adsterra）、P2（GA4）均已实施**（2026-11-03）；P3（GSC）待人工前置。
> 2026-11-01 写方案，2026-11-03 跑通 P1 与 P2。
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
| 我们已有的 | `scripts/adsterra-stats.mjs`（2026-09 写好，按 domain 分组，输出 `.agent/adsterra-report.md` + `.agent/adsterra-raw.json`），**从未跑通过** —— `adsterra/.env` 不存在 |
| 做不了的 | **建站、建广告位全部做不了**。每站两个位（global / guide）仍然要人建、代码要人贴 |

---

## 三、数据流

```
Adsterra ──(domain, impressions, clicks, revenue)──┐
                                                   ├─→ ① 收益与止损报告（.agent/adsterra-report.md）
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

**匹配**：复用 `scripts/keyword-coverage.mjs` 的匹配逻辑（query 实词是否落在已建页的 slug / title / description / keywords 里），落在任何页 → 已覆盖，跳过。

**输出**：`keyword-results/{slug}-gsc-gaps.md`
```
| query | 曝光 | 点击 | CTR | 平均排名 | 建议页型 | 现有最接近的页 | 判定 |
```

**交接**：进扩词队列 → 关键词研究员采词 / 建站协调员写页。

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
| 收益 | 每天 20:00 回填后 | `.agent/adsterra-report.md` + 台账「营收30天」列 | 生命周期管理员 / 主 Agent |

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
所以计时用 `.agent/adsterra-state.json` 的 `deployedAt`（该站第一个广告位上线时间）。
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
  - `scripts/adsterra-stats.mjs` — 改用该库，输出 `.agent/adsterra-report.md`、`adsterra-raw.json`、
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
  - 端到端：`new-site.mjs --slug smokega4test …` 一次跑通「建属性 → 写 `seo-config.ts` → 注册 `dashboard/lib/sites.ts` → 飞书补行并回填两列」，`check-dashboard-registry.mjs --site smokega4testwiki` exit 0；重复跑 `--dir` 走复用不重复建属性，飞书回「两列已是同一组值」；`--name` 重复建被拦下。测试站、测试属性、测试行全部删净（属性数 56、`.agent/ga4-ids.json` 11 条）
- **规则变更**（原来两处硬规则已作废，CLAUDE.md 同步改）：
  1. 「GA4 暂维持人工建 property」→ 改为脚本自动建，`new-site.mjs` 一步到位
  2. 「每站 MUST 把服务账号加为该 property 的读取者」→ 账号级 Editor 自动继承，**MUST NOT** 再逐属性加人
  3. 飞书「站点台账(人工)」的 GA4 两列由脚本回填（人工只剩 GSC 与两个广告位代码）
- 收益：消掉每天 5 次「GA 后台点 property」+ 抄 ID 的人工

### P3 · GSC（前置最重，最后做）

- 前置（人工）：用拥有全部 property 的 Google 账号做一次 OAuth 授权，拿 refresh token → 存 `~/.config/google/gsc-oauth.json`（600）
- 交付：
  1. `scripts/gsc-verify.mjs`：对新站调 Site Verification API 验证 + `sites.add` + `sitemaps.submit`
  2. `scripts/gsc-pull.mjs`：拉 query / page 数据 → `.agent/gsc-*.json`
  3. `scripts/gsc-gaps.mjs` 与 `scripts/gsc-weak-pages.mjs`：出两份分析报告
  4. 改造 `scripts/keyword-hit-rate.mjs`：把「落地页代理口径」换成真实 query 数据（旧口径保留在 `--legacy`）
- 验收：任取一站，报告里的 query 在 GSC 后台能查到同数；`keyword-hit-rate.mjs` 输出里不再出现「落地页代理」字样

---

## 七、凭证与安全（MUST）

- 凭证只放两处：`~/.config/`（`chmod 600`）或不入库的 `.env`；
- **MUST NOT** 提交任何 key/token，**MUST NOT** 在对话里贴完整值；核对时只报 `sha256 前 8 位 + 长度 + 前 6 后 4`；
- 权限最小化：Adsterra 只读；GSC 用 `webmasters.readonly`（只有交 sitemap 的那一步用读写）；GA4 Admin 只在建站时调用；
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
| 2 | GSC 走 OAuth refresh token 是否可以接受 | 用户 | 待定（P3 前置） |
| 3 | URL Inspection API 的每日配额（用于 D+30 收录率盘点） | 接之前查官方文档 | 待定 |

> 2026-11-30 复盘时用真实数据复核两个数字：**60 天**够不够（届时最早一批广告位已挂 65 天，
> 能看到条件 B 第一次触发的实际情况）、**累计营收 = 0** 是否要改成「累计营收 < 回本线」。
