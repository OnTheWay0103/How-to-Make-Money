# 域名与部署

> 2026-10-25 定稿。对照「游戏站建站全流程清单」第 4 部分（四、域名账号）节点 17–21。
> 本阶段的决策偏保守：**域名、托管、GA4、Adsterra 广告位全部维持现状**，
> 2026-11-25 复盘后再定是否升级。本文记录「现在怎么做 + 已知风险 + 复盘触发条件」。

---

## 一、当前决策速查

| # | 节点 | 当前决策（2026-10-25） | 复盘 |
|:--:|---|---|---|
| 17 | 域名策略 | 维持 `*.vercel.app` 子域 | 2026-11-25 |
| 18 | Vercel 项目 / 账号 | 单账号 Hobby，`vercel link` 手动 | 2026-11-25 |
| 19 | GA4 申请 | 人工建 property；暂不自动化 | 待用户安排 |
| 20 | Adsterra 广告位 | 每站 global + guide 两个位 | 流量数据出来后看 |
| 21 | AdSense 域名提交 | **暂缓**，只走 Adsterra | 不设日期 |

---

## 二、域名（节点 17）

### 2.1 现状与决策

- 45 个 wiki 站全部使用 `{project}.vercel.app`
- 站点 canonical 写在 `<site>/lib/seo-config.ts` 的 `SITE_CONFIG.url`
- 台账「站点」列写的就是这个域名（裸域名，不带 `https://` 与结尾斜杠，如 `witchspirewiki.vercel.app`）

**决策：维持子域，暂不买自有域名。**

### 2.2 已知风险（记账，不是待办）

| 风险 | 说明 |
|---|---|
| URL 绑定托管账号 | `{project}.vercel.app` 全局唯一且归属当前 Vercel 账号；换账号 / 换托管平台，URL 无法保留 |
| 迁移代价高 | 换 URL = 索引与排名重新积累；没有 301 就无法保住存量信号 |
| 品牌与信任弱 | Adsterra 接受子域，但独立域名在 CTR、品牌记忆、后续 AdSense 上都更好 |
| 续费陷阱 | 10–15 元/年通常是首年促销价，**续费价远高于首年**；按 150 个/月算，第二年才是真成本 |

### 2.3 将来要迁自有域名时（playbook）

只在决策改为「买域名」后执行：

1. **只给通过 D+30 索引检查的站买**（GSC 收录 ≥50%）——不给还没验证的站付钱
2. 新域名先绑到现有 Vercel 项目，子域保持可访问
3. 全站 `SITE_CONFIG.url` / canonical / sitemap 切到新域名
4. **子域 301 到新域名**，观察 30 天
5. GSC 提交「地址更改」，确认新域名收录

MUST NOT 在**没有 301** 的情况下直接换 URL。
MUST NOT 批量买域名后再慢慢建站（续费从购买日算）。

---

## 三、Vercel 项目与账号（节点 18）

### 3.1 现状

- **单账号 Hobby**，45 个项目
- 项目创建：`vercel link --project <name> --yes`（手动）
- 部署：`./deploy-wiki-site.sh <site-dir>`（CLI 直传，`rootDirectory` 必须为空）
- 部署日志：`logs/deploy-log.jsonl`

### 3.2 官方限额（2026-09-14 版文档）

| 项 | Hobby | Pro |
|---|---|---|
| 项目数 | 200 / 账号 | 无限 |
| 部署 | 100 次/日 | 6,000 次/日 |
| 商业用途 | **禁止**（仅限非商业个人使用） | 允许 |

### 3.3 已知风险

1. **商业用途冲突**：已有 36 个站挂 Adsterra，属于商业用途，与 Hobby「非商业个人使用」条款冲突。
2. **多账号分摊属于规避限制**：官方公平使用条款明确把「规避或滥用限制」列为违规。
   按 75 站/账号新开免费账号，技术上能把日部署压到 100 以下（45 站批量日实测 34–42 次，
   线性推算 75 站约 57–70 次），但改变不了商业用途的性质。
3. **连带失效**：账号被暂停时，该账号下全部站点与 `*.vercel.app` URL 一起失效。

### 3.4 复盘时三选一

| 方案 | 现金 | 部署能力 | 合规 | 备注 |
|---|---|---|---|---|
| **A. Vercel Pro** | $20/月 | 6,000 次/日、无限项目 | ✅ | 单账号即可，不用拆；约 1 元/站/月（按 150 站） |
| **B. Cloudflare Pages** | 0 | 500 构建/月、100 项目/账号 | ⚠️ 条款未禁止商业（也无明文许可） | 需先改静态导出；150 站/月约 2 个账号/月 |
| **C. 维持 Hobby + 75 站/账号** | 0 | 100 次/日/账号 | ❌ | 商业用途 + 规避限制；不推荐 |

Cloudflare 的可行性前提：45 个 wiki 站都是 SSG（`generateStaticParams`、无 API 路由、
无 `next/image`），改 `output: 'export'` 后可以承接；但必须先在 1 个站跑通构建、
sitemap、路由和 404，再谈批量。

### 3.5 复盘触发条件

满足任意一条就提前复盘，不等 11-25：

- 单日部署连续 3 天 > 80 次
- 收到 Vercel 限额 / 条款警告，或项目被暂停
- 站点数 > 150 且仍保持 5 站/天节奏

### 3.6 项目创建（当前仍是手动）

```bash
cd <site-dir>
vercel link --project <project-name> --yes
```

MUST NOT 设置 `rootDirectory`（CLI 直传模式下会导致路径叠加，见部署脚本头注释）。

### 3.7 Dashboard 的 Deployment Protection（2026-11-13 事故）

**现象**：看板项目 `dashboard` 开着 `ssoProtection: { deploymentType: "all_except_custom_domains" }`。
脚本用 `curl --resolve` 直连 `*.vercel.app` 别名时被 302 到 `/sso-api`，返回 HTML，
`fetchTraffic()` JSON 解析失败 → 2026-11-13 21:00 扩词轮把流量判成「不可判定」、整轮跳过。

**影响面**：所有读 `/api/traffic` 的脚本 —— `expansion-targets.mjs`（扩词名单）、生命周期分级、
台账 PV 回填、`check-new-sites.mjs`。

**处理原则**：**保留保护**，走 automation bypass 请求头，MUST NOT 为了跑脚本把 `ssoProtection` 关掉。

**密钥来源**：Vercel 项目 `dashboard` → Settings → Deployment Protection →
Protection Bypass for Automation → 生成 secret。**API 建不出来**（2026-11-14 实测：Hobby 项目对象
里没有 `protectionBypass` 字段；`POST /v1/projects/{id}/protection-bypass`、`/v9/...` 等路径 404/415，
`PATCH` 带 `protectionBypass`/`protectionBypass:{}` 分别 400/404），只能人工在后台生成一次。

**存放**：`~/.config/games-site/dashboard-bypass-secret`（chmod 600），或环境变量
`VERCEL_AUTOMATION_BYPASS_SECRET` / `DASHBOARD_BYPASS_SECRET`。
MUST NOT 入库、MUST NOT 在对话里贴值（与 `DASHBOARD_TOKEN` 同规则）。

**代码**：`scripts/lib/dashboard-traffic.mjs` 的 `bypassSecret()` 自动读上面两处，有就带
`x-vercel-protection-bypass` 头；被拦时抛「被 Deployment Protection 拦截」并给出补救步骤，
不再报「返回的不是 JSON」这种看不出原因的错。生成密钥后脚本无需再改。

**现状（2026-11-14）**：密钥尚未生成；`fetchTraffic()` 实测 200 / 74 站可用，
保护仍开着但当前不拦该别名（事故不可复现）。若再出现 302，按上面生成密钥即可。

---

## 四、GA4（节点 19）

### 4.1 当前流程（**全自动**，2026-11-03 起）

`node scripts/new-site.mjs` 建站时一步做完，**MUST NOT 再人工去 GA 后台建 Property**：

1. 调 dashboard 内部接口 `POST /api/ga4/property`（带 `x-dashboard-token`）建
   **Property + Web Stream**，URL 用 `--siteurl`/`--domain` 传的裸域名
2. 拿回 `G-XXXXXXXXXX`（Measurement ID）与纯数字 Property ID
3. 直接写进站点 `lib/seo-config.ts` 与 `dashboard/lib/sites.ts`
   （经 `scripts/set-ga4-ids.mjs`），并回填飞书「站点台账(人工)」两列
   —— 该站还没有行时自动补一行
4. **不用授权**：服务账号是 GA4 账号 `accounts/399603028` 的**账号级「编辑者」**，
   新属性自动继承读权限。原「逐属性加读取者」的要求已于 2026-11-03 作废

补跑 / 只回填：`node scripts/ga4-create-property.mjs --dir <站点目录>`
（属性已建过就复用，不会重复建）；验收 `node scripts/check-dashboard-registry.mjs --site <站点目录>` exit 0。
完整口径见 `SOP-游戏攻略站上线.md` 第四节与 `docs/STRATEGY-数据接口接入.md` P2。

### 4.2 已知限制与风险

- GA4 单账号上限 **2,000 个 Property**（官方结构限制）；按 150 站/月约 13 个月需要第二个 GA 账号
- 手动建 property 是 5 站/天节奏下最容易漏的一步；漏了 Dashboard 就缺站
- 查不到 / 没建好时写 `[待确认]`，MUST NOT 编造 GA ID
  （`[待确认]` 行会被回填脚本跳过，Dashboard 的空值过滤也不会把它当数字）

### 4.3 自动化（暂缓，不实施）

将来可走 GA Admin API：

- `properties.create` 建媒体资源
- `dataStreams.create` 建 Web Stream
- 需要 GCP 服务账号 + `analytics.edit` 权限，并把服务账号加到 GA 账号

用户 2026-10-25 决定**先保持手动**，后续再安排。本文只记录方案，不落地脚本。

---

## 五、Adsterra（节点 20）

### 5.1 当前配置（每站两个位）

| 位 | 类型 | 注入位置 | 说明 |
|---|---|---|---|
| `global` | Social Bar | `app/layout.tsx`，`</body>` 前 | 全站曝光 |
| `guide` | Native Banner | 非攻略页：`components/PageAdBanner.tsx`（挂在 layout，`/guides/*` 返回 null）；攻略页：`components/GuideLayout.tsx` 内联同一 zone | 每个页面恰好一条，见 §5.5 |

- 数据源：飞书多维表格「站点台账(人工)YYYY-MM」的 `广告位1-SocialBar-code` /
  `广告位2-NativeBanner-code` 两列，**唯一事实来源**（2026-10-26 起）
- 回填链：台账(人工) → `sync-ledger-manual.mjs`（每天 20:00）→ `adsterra-sync.mjs --apply --deploy`
  → `<site>/lib/adsterra-zones.ts` → 站点代码
- 「广告位管理」多维表格（`tblPlFjSok72tnA1`）**2026-10-26 已删除**：它只是把台账的代码抄一遍
  再维护第二套状态机。现在「改没改」看 zones 文件、「上线没」看 `logs/adsterra-state.json`
- 现状：**75 站 / 150 个位已接**（2026-11-16 `check-ad-slots.mjs` 75/75 通过）

### 5.2 手工部分与产能

Adsterra Publisher API 是**只读**的（`api3.adsterratools.com/publisher`），
建 zone 只能在后台手工完成：

- 5 站/天 × 2 个位 = 10 个 zone/天
- 建好 zone 后把代码粘进「站点台账(人工)」对应列，剩下的交给 20:00 的回填脚本
- 当前接受这个手工量；若成为瓶颈，优先考虑「新站只开 1 个 Social Bar，D+30 再加 Native」

### 5.3 MUST 规则

MUST 广告代码只填「站点台账(人工)」对应列，由脚本注入站点
MUST NOT 直接手改站点里的广告代码或 `lib/adsterra-zones.ts`（下次注入会覆盖）
MUST NOT 重建「广告位管理」一类的派生表（台账 + zones 文件 + state 文件已够，多一张表就是多一套状态）
MUST 部署后验证 HTTP 200 且页面含广告脚本
MUST NOT 在无流量站上堆多个广告位（影响体验与审核，收益接近 0）

### 5.4 广告位3（占位）

`广告位3-todo-code` 列已建但**脚本不处理**，只读不写：将来加第三个位（Popunder /
Display Banner）时，补一行 `MANUAL_AD_SLOTS` 即可启用。填了值会在每日报告里被列出来，
提醒「这个位还没接」。

### 5.5 首页重复广告位（2026-11-16 修）

旧版 `adsterra-sync.mjs` 会往 `app/layout.tsx` 注入一个 `ADSTERRA:HOME` 块，
本意是「首页复用 guide 位」，靠 `AdsterraSlot variant="home"` 只在 `pathname === '/'` 时渲染。
但 `PageAdBanner` 的排除规则只有 `/guides/*`，首页两条同时命中 →
HTML 里出现**两个 id 相同的 `container-<hash>`**：广告 loader 按 id 取第一个，
第二个只剩 "Advertisement" 空框（无效 HTML + 空广告位）。

- 实测：33 个带 HOME 块的站首页都是 2 个容器、其余页面 1 个（cpm2 / aviassembly / silicagame / zedzone 抽查一致）
- 33 个站**全部同时有 `PageAdBanner`**，所以删 HOME 块不会漏挂首页
- 处理：脚本改为 `applySlotBlock(layout,'home',false)`（只删不插），
  `adsterra-sync.mjs --site <站> --apply --deploy` 一次把残留块清掉；cpm2 / electoralcarnage 两站 2026-11-16 已清
- 剩余 31 站仍带该块（列表见 `logs/adsterra-home-dup-2026-11-16.md`），
  下次任一站点被 20:00 回填触达时自动清；要一次性清需逐站部署（31 次），批量前先确认部署额度
- 校验口径：抓线上 HTML 数 `id="container-<guide zone hash>"`，**每页必须恰好 1**
  （`check-ad-slots.mjs --live` 只判断「有没有」，查不出「多一条」）

---

## 六、AdSense（节点 21，暂缓）

### 6.1 决策

**2026-10-25 起暂缓 AdSense 申请，只走 Adsterra。**

原因：连续申请未通过，且当前是 5 站/天铺量 + 薄内容阶段，与 AdSense 的内容深度要求冲突；
继续投入申请与整改的时间产出比低。

### 6.2 具体变化

| 项 | 变化 |
|---|---|
| 新站提交审核 | 停止 |
| 新站 `ca-pub` 代码 | 不再注入 |
| 存量站 `ca-pub` 代码 | **不动**（不做批量清理，避免无收益的返工） |
| 信任页（privacy / terms / about / contact） | **继续保留**——Adsterra、SEO、用户信任都需要，只是不再标「AdSense 必需」 |
| 内容真实性规则 | **不放松**：不编造、数字标来源、事实与 Steam 一致 |

### 6.3 重新开启的条件（不设日期）

- Adsterra 收入稳定，组合收入能覆盖域名 + 托管成本
- 有一批站通过 D+90 检查点（30 天 PV ≥300 且持续增长）
- 单站内容深度达到 AdSense 可接受水平（≥8,000 词/站已是最低线，不是充分条件）

三条同时满足再评估，MUST NOT 因为「别人说 AdSense 收入高」就提前恢复。

---

## 七、成本与复盘

### 7.1 当前月度现金成本

| 项 | 当前 |
|---|---|
| 域名 | 0（用子域） |
| 托管 | 0（Vercel Hobby） |
| Adsterra | 0 |
| GA4 / GSC | 0 |

### 7.2 若改方案的成本（估算，决策前复核）

| 方案 | 成本 |
|---|---|
| Vercel Pro | $20/月（≈143 元） |
| 自有域名（上线即买） | 150 个/月 × 10–15 元 ≈ 1,500–2,250 元/月（首年），续费按注册商实际价格 |
| 自有域名（D+30 验证后买） | 只为通过索引检查的站买，成本约为上线即买的 30–50% |

### 7.3 2026-11-25 复盘清单

- [ ] 部署峰值是否连续 3 天 >80 次/日
- [ ] 是否收到 Vercel 限额或条款警告
- [ ] Adsterra 实际 RPM（用 `node scripts/adsterra-stats.mjs --days 30` 取数，不用估算）
- [ ] 自有域名的迁移收益是否大于成本（按实际存活站数算）
- [ ] 是否有重新申请 AdSense 的信号（内容/流量是否达标）

> ⚠️ `docs/STRATEGY-选词与评分.md` 里的 RPM $1–5 是通用第三方基准。
> 只走 Adsterra 后，**用 30 天真实数据替换**，MUST NOT 继续拿通用区间当结论。

---

## 八、站点台账：两张表 + 每日回填（2026-10-26 起）

### 8.1 为什么拆

原来的「站点台账2026-10」混着两类东西：脚本算出来的指标（PV、环比、分级、攻略数）
和只有人能做的事（GA4 ID、GSC 提交、Adsterra 广告代码）。混在一张表里，
程序没法判断「哪些是人工还没做」，人也分不清「哪些格子不该自己填」。

拆成两张，一张一对作者：

| 表 | 表名 | 谁写 | 内容 |
|---|---|---|---|
| 自动化 | `站点台账(自动化)YYYY-MM` | 脚本 | PV(30d)、PV 环比、攻略数、广告位上线数、生命周期状态、建站成本… |
| 人工 | `站点台账(人工)YYYY-MM` | 人 | GA4 ID、GSC 状态、三个广告位代码（另有两列由脚本同步：上线日、自动化状态） |

**填上 = 人工做完了**。这是人工表唯一的心智模型，不需要额外的状态字段。
最后一列 `自动化状态` 是**程序回写**的镜像：人工看这一列就知道「我填全了、程序也确实落地了」。

### 8.2 人工表的列

| 列 | 含义 | 程序动作 |
|---|---|---|
| 站点 | **裸域名**（`witchspirewiki.vercel.app`，不带 `https://`、不带结尾斜杠）= 主键 | 脚本用 `siteDirOf()` 反推目录名定位站点；域名也直接从这里取，不再单列 |
| 上线日 | 从 `站点台账(自动化)` 同步来的上线日期 | **程序同步**：每轮比对，空着或对不上就写回；用来区分「新站还没来得及填」和「老站漏了」 |
| GA4-measurementID | `G-XXXXXXXXXX` | 回填 `lib/seo-config.ts` |
| GA4-propertyID | 纯数字 | 回填 `dashboard/lib/sites.ts` |
| GSC | 填「是/已完成」= 已在 GSC 添加 property 并提交 sitemap | **只读**：空着就在每日报告里继续提醒 |
| 广告位1-SocialBar-code | global 位代码 | 注入 `<site>/lib/adsterra-zones.ts` → `app/layout.tsx` |
| 广告位2-NativeBanner-code | guide 位代码 | 注入 `<site>/lib/adsterra-zones.ts` → `GuideLayout.tsx` |
| 广告位3-todo-code | 第三个位占位 | **只读**：填了只提示，不处理 |
| 自动化状态 | **程序回写**：`已完成` / `待回填` / `待补填` / `失败`；空 = 这行还没填任何自动化项 | 每轮回填后按站点真实状态重算，只改变化的格子 |

> 2026-10-26：「站点」列改成写**裸域名**，原「域名」列已从两张表删除——两列内容本来就一样，
> 人看表时多一列反而累。程序按 `x.vercel.app → x` 反推目录名，所以表里不用再出现目录名。

`自动化状态` 的口径是**这一行做完没有**，不是「填了的东西落地没有」——
`已完成` 要求 GA4（两个 ID）+ 广告位1 + 广告位2 **全填且全上线**，
否则「只填了 GA」的行会被误标成做完（2026-10-26 踩过这个坑）。

| 值 | 含义 | 人工该做什么 |
|---|---|---|
| `已完成` | 三样都填了，且都已落到站点并上线 | 无事，这行收工 |
| `待补填` | 只填了一部分（还差 GA4 或某个广告位） | 把缺的补上，下轮自动回填 |
| `待回填` | 三样都填了，但还没落地（值有误 / 等下一轮 / 部署没成功） | 看 `logs/ledger-sync-log.jsonl` 的 `badValues`，或等下一轮 |
| `失败` | 上次回填或部署失败 | 不用手改；下轮会**强制重新部署**该站 |
| 空 | 一个自动化项都没填（人工还没开始） | 照常填 GA4 / 广告位 |

想立刻知道「程序认不认我刚填的值」：`node scripts/sync-ledger-manual.mjs --status-only`
（只重算这一列，不改站点、不部署）。

### 8.3 每日 20:00 回填

- 调度：launchd `com.games-site.sync-ledger-manual`（本机 20:00，与 21:00/04:00 的
  auto-build 错开一小时，避免抢 Vercel 每日部署额度）
- 脚本：`node scripts/sync-ledger-manual.mjs --apply`（默认 dry-run，只出计划）
- 只处理**有变化**的站：值已和站点代码一致的行完全不动，也就不部署
- 每轮先把自动化表的 `上线日` 同步进人工表（新站补行时也一并带上），再回填 GA / 广告位
- 部署完**按站点真实文件**重算 `自动化状态`：注入看 `lib/adsterra-zones.ts`、上线看
  `logs/adsterra-state.json`（不能拿跑之前的内存状态算，那时还没上线）
- 代码已对、只差部署的站（新建站注入过但没上线 / 上一轮部署失败）本轮会**补部署**，同样占部署额度
- 上一轮标 `失败` 的站，即使文件已和台账一致，本轮也**强制重新部署一次**（否则值永远落不了地）
- `--no-deploy` 时不回写 `自动化状态`（没上线就标「已完成」是假的）
- 单次部署上限 `--max-deploy`（默认 10 站），超出的顺延到次日，不会一次性刷爆额度
- 落日志：`logs/ledger-sync-log.jsonl`（每次一行：计划/部署/失败/顺延/GSC 未填）

### 8.4 MUST

MUST 人工值只填台账(人工)表，MUST NOT 同时手改站点代码和表（会互相覆盖）
MUST 每月滚动时用 `node scripts/roll-month-ledger.mjs --month YYYY-MM --apply` 一次建两张表
MUST NOT 手改表名（脚本按 `站点台账(自动化)|(人工)YYYY-MM` 解析；旧名 `站点台账2026-10` 只做兼容）
MUST NOT 手改 `上线日` / `自动化状态` 两列（程序每轮按自动化表与站点真实状态重算，手改会被覆盖）
MUST `站点` 列保持**裸域名**写法（`x.vercel.app`）；MUST NOT 改回目录名或加 `https://`——脚本靠它反推目录
MUST NOT 把 `[待确认]` 当值用：回填脚本会跳过，Dashboard 也读不出来
