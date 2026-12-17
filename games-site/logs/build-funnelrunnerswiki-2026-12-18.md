# 建站记录 — funnelrunnerswiki（BUILD-2026-12-18-funnelrunnerswiki）

- 任务编号：BUILD-2026-12-18-funnelrunnerswiki
- 材料版本：2026-12-18 daily-scan 队列 #2（appid 3712080，B 池 EA / in-ea，2026-07-16 EA 发售，D+154，扫描时 2,719 评测，独立词 141 / 攻略型词 34，P_probe=1，主 Agent SERP 复核 P=1，P<3 可建）
- 词库报告：`keyword-results/funnelrunners.md`（只读，未改、未重采）
- 站点目录：`funnelrunnerswiki/`
- 域名：`https://funnelrunnerswiki.vercel.app`
- 形态：`--no-codes`（Steam 买断制，无游戏内兑换码；不建 codes 页）
- 生命周期判断：脚本判 **长期候选**（绿灯 3：多人/合作/在线 Co-op、在营 EA 有路线图、Simulation / storm sandbox；红灯 0）。本轮按官方源复核：Steam categories 确有 Online Co-op 等；EA 商店页有路线图（约 1 年 EA、3–4 个新 biome：High Sierras / The Desert 等）；genres 含 Simulation，EA 问答自称 "storm sandbox" ✅。两项脚本未核项：**Build/progression depth**——官方材料显示为制服皮肤（The First Ember / Field Operative / Sheriff / Life Line / The Electrical / The Gearhead）、Locker 统计、Vending Machine 解锁与 Apex Tokens，未见技能树/装备深度，"deeper progression" 仅为 EA 计划表述 → 部分支持、不算强绿灯；**评测是否集中首月**——官方无历史曲线，仅见当前 English Reviews 2,719（81%）/ Recent 320（92%），无法确认 → 仍未核。综合：三个绿灯成立 → 维持长期候选，两项未核已在上文记录。

## 前置（本轮执行）

- `node scripts/new-site.mjs --slug funnelrunners --name "Funnel Runners" --developer "Supernova Studios LLC" --publisher "Supernova Studios LLC" --release-date 2026-07-16 --steam-id 3712080 --domain funnelrunnerswiki.vercel.app --no-codes --description "Unofficial Funnel Runners wiki and guide hub — beginner tips, van repair steps, all maps, multiplayer co-op, all 53 achievements and patch notes."` exit 0，生成 `funnelrunnerswiki/`（description 145 字符）
- GA4 自动建属性成功：measurementId **`G-P9F4DP7NJ8`** / propertyId **`570827383`**；`lib/seo-config.ts` 已写入；`dashboard/lib/sites.ts` 新增 Funnel Runners Wiki；`.agent/ga4-ids.json` 更新；飞书「站点台账(人工)2026-12」已补 `funnelrunnerswiki` 行（站点 + GA4 两列）
- `node scripts/check-dashboard-registry.mjs --site funnelrunnerswiki` → exit 0（✓ 已在 dashboard 注册）
- `--no-codes` 警告 `lib/metadata.ts` 未找到 codes 文案 → 手工核查并删除 `"Funnel Runners codes"` 关键词；手工修复 `app/terms/page.tsx` 自研自发重复文案 "Supernova Studios LLC or Supernova Studios LLC"；未手改 `lib/seo-config.ts` / `lib/adsterra-zones.ts`

## 核验发现：简报前提与官方源

- 简报「Funnel Runners，appid 3712080，2026-07-16 EA，D+154，2,719 评测，独立词 141 / 攻略型 34，P=1」——核心字段全部与 Steam 官方一致 ✅。两处口径提醒：
  1. **攻略型占比**：简报写 28%，`keyword-results/funnelrunners.md` 与 `logs/daily-scan-2026-12-18.md` 表内均写 23%（34 ÷ 有效词条 148 = 23%，34 ÷ 独立词 141 = 24%）；按词库原值记录为 34 个、23%（口径差异，不影响过闸）。
  2. **评测数**：2,719 是 Steam 商店页英文界面下的 **English Reviews** 口径（Very Positive，81% of 2,719）；Recent Reviews 为 320 条 92%（Very Positive）；appdetails `recommendations.total` 为 **3,689**（另一口径），正文分列不混算。
- 补充发现 1：开发商=发行商 **Supernova Studios LLC**（自研自发）；Steam 仅 **Windows**（Windows 10/11 x64）；macOS/Linux false；无 PS5/Xbox/Game Pass/Switch/手机版。
- 补充发现 2：原价 **$14.99 USD**，2026-12-18 抓取时 **-40% $8.99**，商店页 "Offer ends January 4"；`is_free:false`；EA 期间承诺无付费 DLC、1.0 涨价。
- 补充发现 3：**53 个 Steam 成就**（6 条隐藏：The Imposter、Employee of the Month、Hazard Duty、Turtle Ninja、We Got Cows!、The Witch is Dead!）；Patch #014（Great Plains，2026-10-26）新增 15 个。
- 补充发现 4：**Steam Deck 兼容报告为 Unsupported**（`resolved_category:1`，`UnsupportedGraphicsPerformance`）；SteamOS/Machine 测试为 2。
- 补充发现 5：**54 条官方 Steam 公告**（2026-03-02 → 2026-12-03），含 Devlog #000–#011 与 PATCH NOTES #008–#020；最新 **PATCH NOTES #020 - Acid Rework & Glowsticks（2026-12-03）**；首发版本 0.34.16。
- 补充发现 6：**2 个 live biomes × 3 map variations**——American Suburbs（首发）与 The Great Plains（#014 上线 2 个，#016 第 3 个）；下一批 High Sierras / The Desert 无日期；地图大小无官方数字 [Unconfirmed]。
- 补充发现 7：**12 种语言**（#017 本地化）；Full controller support；Steam categories 含 Single-player / Multi-player / Co-op / Online Co-op / Achievements / Cloud / Stats / Family Sharing，**无本地合作/分屏、无 Workshop**。
- 补充发现 8：官方无 Demo（appdetails 无 demos 字段、商店页无 Demo 入口）[Unconfirmed 是否曾有]；无 DLC 字段、无 OST 列表、无角色创建器、无官方 mod 支持、无游戏引擎名 → 全部按 [Unconfirmed] / 官方无记录处理；官方 Discord 链接仅出现在 Steam 页面/公告，无可复制固定 URL。
- 补充发现 9：社区源 funnelrunners.co 是 SERP 唯一专属 hub（P=1），但其页内版本号停在 0.34.16 / 2026-07-18，正文只作社区背景引用，事实一律以 Steam 官方源为准。
- 撞名/噪声：词表已剔 funnel / funnel cake / funnel chart 等非游戏词；`console / ps5 / xbox / gamepass / local co op / crossplay / mods` 等按官方记录回答「无」或将未公布项标 [Unconfirmed]，未编造。

## 本轮产出

### 1. 页面矩阵与素材

| 文件 | 说明 |
|---|---|
| `keyword-results/funnelrunners-matrix.md` | 8 个 MECE 分组（发售与配置 / 入门与通关 / 车辆维修与核心机制 / 地图与生态区 / 联机与多人 / 成就 / 道具与制服 / 更新与补丁）、8 篇 P0、模板路由 `/tier-list`（天气与灾害威胁分级）+ `/faq` 填实方案、未建页型记录（codes / 角色 / mods / 独立 tier-list / demo / console / OST-DLC / player count / engine / Discord）、逐页词条依据 |
| `keyword-results/funnelrunners-sources.md` | 官方源 O1–O7（Steam 商店页/appdetails/HTML、Steam News API 54 条、Steam 成就页 53 条、全局成就百分比 API、Steam Deck API、官方站、EA 问答）/ 社区源 B1–B4（funnelrunners.co、ninewiki、Steam 评测摘要、Steam 讨论区入口），逐条 URL + 抓取日期 2026-12-18 + 原文要点；分页素材 8 节 + `/tier-list` + `/faq`；[Unconfirmed] 缺口清单 18 条 |

### 2. 8 篇攻略（`funnelrunnerswiki/content/guides/`）

字数按项目 lint 口径（正文英文词，去 URL/代码块）统计；每篇 1 个 markdown H1、title 40–60 字符、description 140–160 字符、首段 40–60 词、related 块状数组、sources 块状数组（含 tier/title/url/date/text，≥3 条 Official + 1 条 Community）。

| # | slug | 页型 | 词数 | 首段词数 | 非文字元素 | title 字符 | desc 字符 |
|---|---|---|---:|---:|---|---:|---:|
| 1 | release-date-platforms | faq | 1,558 | 46 | 4 表 / 33 数据行（Quick Facts、价格、平台、配置） | 58 | 155 |
| 2 | beginner-guide | beginner | 1,561 | 50 | 3 表 / 18 数据行（对局阶段、Moodlets、错误对照） | 56 | 149 |
| 3 | van-repair-guide | boss-or-mechanic | 1,496 | 57 | 4 表 / 32 数据行（10 故障全表、6 小游戏、11 车系统、优先级） | 58 | 150 |
| 4 | maps-and-biomes | boss-or-mechanic | 1,359 | 49 | 原创 SVG 图 `/images/maps-biomes-timeline.svg`（英文标注、alt + 图注）+ 3 表 / 13 数据行 | 56 | 153 |
| 5 | multiplayer-coop | faq | 1,504 | 50 | 5 表 / 34 数据行（速查、人数缩放、分类、加入方式、语音、排查） | 59 | 152 |
| 6 | achievements-guide | boss-or-mechanic | 1,465 | 42 | 1 表 / 53 数据行（全部 53 成就官方描述 + 全局解锁率 + hidden 标记） | 60 | 151 |
| 7 | items-and-uniforms | boss-or-mechanic | 1,346 | 57 | 5 表 / 41 数据行（四类物品、工具、gadget、消耗品、制服） | 48 | 152 |
| 8 | updates-patch-notes | faq | 1,532 | 44 | 3 表 / 30 数据行（最新速览、16 行更新时间线、8 行 known issues） | 52 | 151 |
|  | **合计** |  | **11,821** |  | 每篇 ≥1 个非文字元素（≥5 行有列头数据表；maps 另有原创 SVG） |  |  |

全部 8 篇 ≥1,200 词（最低 1,346），总词数 11,821（≥8,000）。无竞品截图、无 AI 假游戏画面；非文字元素为原创 SVG 图（仅 maps-biomes-timeline.svg，英文标签）与结构化数据表。

### 3. 模板路由与首页填实

- `funnelrunnerswiki/app/faq/page.tsx`：14 条事实问答（发售日 / 价格 / 平台 / PS5-Xbox-GamePass / 配置 / 联机人数 / Steam Deck / 成就数 / codes / demo / mods-Workshop / parents guide / 地图数 / 值不值得买），JSON-LD FAQPage，metadata title 55 字符、description 145 字符；附来源说明与 8 篇内链
- `funnelrunnerswiki/app/tier-list/page.tsx`：`PRIORITY_TIERS` 5 层（S End-game F5 & Fire Tornado → D Collapsing structures & sewage pits，editorial 天气/灾害威胁分级，明确非官方 tier）；Hazard Comparison Table（9 行有列头，官方 behavior/counter/evidence）；Sources 4 条（全 Official）；无 S-PLACEHOLDER
- `funnelrunnerswiki/app/page.tsx`：`FAQ_ITEMS` 6 条（官方事实，覆盖发售/价格/联机/平台/地图成就/codes-mod-demo）；`QUICK_LINKS` 改为 beginner / van-repair / FAQ 专属文案；FEATURED_GUIDES 由 `content/guides` 自动取最近 6 篇（模板机制，未改）；hero 文案去掉 "boss strategies"
- `funnelrunnerswiki/content/home-content.md`：站名/描述/8 篇指南链接 + 事实摘要（模板未自带此文件，已新建）
- `funnelrunnerswiki/components/Header.tsx`：nav 标签 `Upgrade Priority` → `Weather Tiers`（站名 Funnel Runners Wiki 正确）；`components/Footer.tsx` 站名/版权/邮箱/Steam 链接正确
- `funnelrunnerswiki/lib/metadata.ts`：移除 `"Funnel Runners codes"`，用 `Funnel Runners co-op` / `van repair` / `patch notes` 替换 `boss guide`
- `funnelrunnerswiki/lib/schema.ts`：游戏名/开发商=发行商 Supernova Studios LLC / 2026-07-16 / appid 3712080 URL 由 new-site 写入；genre 更新 Action/Indie/Simulation/Early Access；platform 更新 Steam/Windows；description 补 EA 与 co-op 说明
- `funnelrunnerswiki/app/terms/page.tsx`：`--no-codes` 未处理的重复公司名已改为单次
- 未改 `lib/adsterra-zones.ts`（保持空，等人工飞书台账）；未手改 `lib/seo-config.ts`（GA4 由 new-site 写入）

## 验证命令与结果

| # | 命令 | exit | 结论 |
|---|---|---:|---|
| 1 | `node scripts/check-site-residue.mjs funnelrunnerswiki` | 0 | ✓ 无模板残留 |
| 2 | `node scripts/lint-guides.mjs funnelrunnerswiki` | 0 | 8 篇全部通过（0 ERROR / 0 WARN） |
| 3 | `node scripts/seo-check.mjs --site funnelrunnerswiki`（本地） | 0 | ERROR 0 / WARN 1（S-CANONICAL-STATIC 已知不追项） |
| 4 | `node scripts/keyword-coverage.mjs --slug funnelrunners --check` | 0 | P0 8/8 覆盖率 100%（矩阵外仅 `/faq` 模板路由） |
| 5 | `cd funnelrunnerswiki && pnpm install && pnpm build` | 0 | ✓ Compiled successfully；21/21 静态页生成；8 篇 guide SSG 路径全部生成，无 Error（修订后重跑仍 exit 0） |
| 6 | `node scripts/check-dashboard-registry.mjs --site funnelrunnerswiki` | 0 | ✓ 已在 dashboard 注册 |
| 7 | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" vercel link --yes --project funnelrunnerswiki --scope team_Mwrd2QP7hPgKN6pawiY5tOCm` | 0 | `.vercel/project.json`：projectName=funnelrunnerswiki，projectId=`prj_4RyZAzIAEY3ut44eBx5BN8zMHTPF`，orgId=`team_Mwrd2QP7hPgKN6pawiY5tOCm`（生成被 gitignore 的 `.env.local`） |
| 8 | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" ./deploy-wiki-site.sh funnelrunnerswiki` 首次 | 0 | 0/0b/0d 通过；新部署 `https://funnelrunnerswiki-e89jiw611-zhaoq0103s-projects.vercel.app`；生产域名 HTTP 200；alias inspect 3 次返回空（已知现象，已内容级复验） |
| 9 | 内容修订后 `pnpm build` + 再次 `./deploy-wiki-site.sh funnelrunnerswiki` | 0 | 新部署 `https://funnelrunnerswiki-7f2t0oo9o-zhaoq0103s-projects.vercel.app`；生产域名 HTTP 200；`logs/deploy-log.jsonl` 追加两条 ok |
| 10 | `node scripts/seo-check.mjs --site funnelrunnerswiki --live --report logs/seo-fix-funnelrunnerswiki.md` | 0 | ERROR 0 / WARN 11（L-TITLE-LEN×5、L-CANONICAL×4、S-CANONICAL-STATIC×1、L-DESC-LEN×1；均 WARN，canonical/长度不追） |
| 11 | `node scripts/check-ad-slots.mjs funnelrunnerswiki` | 1 | ❌ 仅因 zones 为空（zone global/SocialBar 无广告 ID、zone guide/NativeBanner 无广告 ID）。按任务 MUST NOT 未改 `lib/adsterra-zones.ts`；待人工飞书填广告位后 20:00 回填 |
| 12 | `node scripts/check-ad-slots.mjs funnelrunnerswiki --live` | 1 | 同 #11（静态 zones 空，未进入 live 抓取）；待人工填飞书广告位后复验 |

### 线上验证证据（2026-12-18，第二次部署后）

- `dig @1.1.1.1 +short funnelrunnerswiki.vercel.app A` → 多次解析到 `216.198.79.3` / `216.198.79.67` / `64.29.17.3` / `64.29.17.67` / `64.29.17.195`；使用 `curl --resolve funnelrunnerswiki.vercel.app:443:<IP>` 复验
- 8 篇 guide 均 **HTTP 200 / H1=1 / canonical=1 / 含 GA4 G-P9F4DP7NJ8**，线上 title 正确：
  - `/guides/release-date-platforms` → `Funnel Runners Release Date, Price, Platforms and PC Specs · Funnel Runners Wiki`
  - `/guides/beginner-guide` → `Funnel Runners Beginner Guide: First Run Tips and Escape · Funnel Runners Wiki`
  - `/guides/van-repair-guide` → `Funnel Runners Van Repair Guide: Problems, Parts and Tools · Funnel Runners Wiki`
  - `/guides/maps-and-biomes` → `Funnel Runners Maps and Biomes: All Maps and What&#x27;s Next · Funnel Runners Wiki`
  - `/guides/multiplayer-coop` → `Funnel Runners Multiplayer and Co-op: Players and Crossplay · Funnel Runners Wiki`
  - `/guides/achievements-guide` → `Funnel Runners Achievements Guide: All 53 Steam Achievements · Funnel Runners Wiki`
  - `/guides/items-and-uniforms` → `Funnel Runners Items, Gadgets and Uniforms Guide · Funnel Runners Wiki`
  - `/guides/updates-patch-notes` → `Funnel Runners Patch Notes and Update History (2026) · Funnel Runners Wiki`
- `/`、`/faq`、`/tier-list`、`/guides`、`/sitemap.xml`、`/robots.txt`、`/google12f8715471cef7b7.html`、`/icon.png`、`/images/maps-biomes-timeline.svg` 均 HTTP 200；`/` `/faq` `/tier-list` `/guides` H1=1
- `/faq` title `Funnel Runners FAQ: Release, Price, Platforms and Co-op · Funnel Runners Wiki`；`/tier-list` title `Funnel Runners Weather and Hazard Tier List · Funnel Runners Wiki`；`/guides` title `All Guides · Funnel Runners Wiki`；首页 title `Funnel Runners Wiki`
- 内容级抽检（第二次部署后）：`/guides/van-repair-guide` 含 "0.35.15 fixed minigames becoming uninteractable"；`/guides/achievements-guide` 含 "Patch #015 added a dedicated icon for Catch All of Them"；`/guides/maps-and-biomes` 含 "Later, Patch #019 on November 26, 2026 opened the Park Lake"；`/faq` 中 "keyword report" 0 命中
- 首页 HTML 含 GA4 `G-P9F4DP7NJ8`；robots.txt `Allow: /`（另有模板 Disallow `/admin/`、`/api/internal/`）+ `Sitemap: https://funnelrunnerswiki.vercel.app/sitemap.xml`
- sitemap：16 个 `<url>` / `<loc>`，含全部 8 个 guide slug（+ `/` `/guides` `/faq` `/tier-list` `/about` `/privacy` `/terms` `/contact`）
- `/ads.txt` 未内置（与近期新站一致；AdSense 暂停、Adsterra 用 zones 脚本）

## 日志路径

- QA 报告：`logs/qa-build-funnelrunnerswiki-2026-12-18.md`
- 建站记录：`logs/build-funnelrunnerswiki-2026-12-18.md`
- SEO 修复清单（自动生成，WARN 项）：`logs/seo-fix-funnelrunnerswiki.md`
- 部署日志：`logs/deploy-log.jsonl`（deploy-wiki-site.sh 追加两条 ok 记录）

## 遗留问题 / 待人工项

1. **广告位待人工填飞书**：`lib/adsterra-zones.ts` 保持模板空值（按红线不手改）；主 Agent/人工在飞书「站点台账(人工)」填该站 `global` + `guide` 广告位代码后，20:00 `sync-ledger-manual.mjs` 自动回填并部署；之后复跑 `node scripts/check-ad-slots.mjs funnelrunnerswiki --live` 复验 exit 0。当前 `check-ad-slots` exit 1 仅因空 zone ID，非渲染层缺陷。
2. **SEO WARN 不追**：静态页 title/description 长度与 canonical 为模板层既有口径（2026-10-29 决定 canonical 与长度暂不处理）。
3. **图标待换**：`public/icon.png` 仍是模板图（本任务未替换官方图标素材）。
4. **GSC 提交**：GSC 验证文件已部署 HTTP 200；属性创建/sitemap 提交按 GSC 自动化流程（`gsc-submit-sitemaps.mjs` 每日定时）处理，本轮未操作。
5. **生命周期未核项**：Build/职业/卡组深度（仅制服/皮肤/统计/Token 解锁，无技能树，EA 问答称未来 "deeper progression"）；评测是否集中首月（无历史曲线）。两项留主 Agent 复核，当前三个绿灯仍支持长期候选。
6. **官方未公布项（正文已标 [Unconfirmed]）**：1.0 日期、下一补丁日期、High Sierras / Desert 日期、地图尺寸与解锁条件、15 种天气逐项名单、完整物品表/数值、部分故障工具组合、隐藏成就细节、Demo、主机/手游版、跨平台/本地分屏、mod 支持、角色创建器、引擎、DLC/OST、官方 Discord 固定 URL、Steam 实时玩家数、最佳画质设置。
7. **无 git 提交**：按任务 MUST NOT 未执行 git add/commit/push，工作区新增/修改文件待主 Agent 统一提交：`funnelrunnerswiki/`（含 `public/images/maps-biomes-timeline.svg`、`public/icon.png`、`public/google12f8715471cef7b7.html`；提交时对 public 资源用 `git add -f` 保险）、`keyword-results/funnelrunners-matrix.md`、`keyword-results/funnelrunners-sources.md`、`logs/qa-build-funnelrunnerswiki-2026-12-18.md`、`logs/build-funnelrunnerswiki-2026-12-18.md`、`logs/seo-fix-funnelrunnerswiki.md`、`logs/deploy-log.jsonl`、`dashboard/lib/sites.ts`、`.agent/ga4-ids.json`（由 new-site/GA4 脚本写入）及飞书台账行。

## 未触碰（MUST 清单确认）

- `logs/expand-daily.json`、`logs/qa-report.md`、`keyword-results/CANDIDATE-POOL.md`、`logs/serp-verdicts.json`、`logs/expand-*`、`logs/daily-scan-*`：未改
- `funnelrunnerswiki/lib/seo-config.ts`（仅 new-site/GA4 脚本写入）、`funnelrunnerswiki/lib/adsterra-zones.ts`：未手改
- 其他站点目录与 `keyword-results/funnelrunners.md`：未改
- git add / commit / push：未执行
