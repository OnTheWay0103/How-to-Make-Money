# QA Report — funnelrunnerswiki (BUILD-2026-12-18-funnelrunnerswiki)

- 日期：2026-12-18
- 模式：quick（审新增 8 篇攻略 + 模板路由 /faq /tier-list + 基建复查 + 线上内容级复验）
- 站点：`funnelrunnerswiki/`（Funnel Runners Wiki，appid 3712080，Supernova Studios LLC）
- 范围：8 篇 `content/guides/*.md`、`app/page.tsx`、`app/faq/page.tsx`、`app/tier-list/page.tsx`、`content/home-content.md`、`lib/schema.ts`、`lib/metadata.ts`、`components/Header.tsx`、`components/Footer.tsx`、`lib/seo-config.ts`（脚本写入）、`public/images/maps-biomes-timeline.svg`
- 事实基准：Steam 商店页/appdetails API、Steam News API（54 条公告，2026-03-02 → 2026-12-03）、Steam 成就页（53 条）与全局成就百分比 API、Steam Deck 兼容性 API、官方站 game.supernovastudios.com/funnelrunners，抓取日期均为 2026-12-18
- 结果：✅ **PASS**（0 🔴 阻断 / 0 P0-P1 内容问题；记录若干非阻断观察项）

## 执行摘要

8 篇新攻略（总词数 11,821）与 `/faq`（14 条问答）、`/tier-list`（天气与灾害威胁 5 层分级 + 9 行对比表 + Sources）、首页 FAQ/快捷入口、`content/home-content.md` 已全部填实并上线。全部内容事实来自官方 Steam 页面/API/公告与官方站；第三方/社区源只作线索并在来源中标注层级。未发现虚构内容、编造数值、跨站残留或中文标记泄漏。第二轮内容修订后已重建、重新部署并按内容级复验通过。

**QA 判定：✅ PASS**，可交主 Agent 验收。

## 发现清单

| # | 严重度 | 站点 | 文件 | 问题类型 | 描述 | 建议操作 |
|---|---|---|---|---|---|---|
| 1 | 🟡 观察 | funnelrunnerswiki | `lib/adsterra-zones.ts` | 配置/运营 | 两个广告位仍为空；`node scripts/check-ad-slots.mjs funnelrunnerswiki` exit 1（仅因 zone global/SocialBar 与 zone guide/NativeBanner 无广告 ID）。按任务红线未改该文件 | 主 Agent 跟踪人工在飞书「站点台账(人工)」填该站广告位；20:00 回填后复跑 `check-ad-slots.mjs funnelrunnerswiki --live` |
| 2 | 🟡 观察 | funnelrunnerswiki | 线上静态页 | SEO WARN | `seo-check --live` WARN 11 条：L-TITLE-LEN ×5（`/` 19、`/guides` 32、`/faq` 77、`/tier-list` 65、`/guides/achievements-guide` 82 含站名后缀）、L-CANONICAL ×4、S-CANONICAL-STATIC ×1、`/guides` description 127 字符 ×1。均为 WARN，按 2026-10-29 口径 canonical 与长度不追 | 不处理（口径规定） |
| 3 | 🟡 观察 | funnelrunnerswiki | `public/icon.png` | 静态资源 | 仍是模板图标，未替换为 Funnel Runners 官方图标（版权素材需谨慎；模板默认行为，不影响构建/SEO） | 后续人工可替换；不阻断上线 |
| 4 | 🟢 建议 | funnelrunnerswiki | `content/guides/maps-and-biomes.md` | 覆盖 | 地图尺寸、下一生态区日期、解锁条件官方未公布，已标 [Unconfirmed]；路线图早期 Devlog #004 的 The Old West / Snowy Retreat / Midwest Farm 与当前 EA 商店页的 High Sierras / Desert 不同，正文已注明以后者为准 | 保持；等官方公告补 |
| 5 | 🟢 建议 | funnelrunnerswiki | `content/guides/van-repair-guide.md` | 覆盖 | 官方只例举了 Flat Tires（scissor jack + toolbox + new tire）、Spark Plugs（toolbox + new spark plugs）等部分故障的所需工具；其余故障的精确工具组合标 [Unconfirmed] | 保持 |
| 6 | 🟢 建议 | funnelrunnerswiki | `content/guides/achievements-guide.md` | 数据口径 | Steam 商店页显示 English Reviews 2,719 条（81% 好评）与 Recent 320 条（92%）；appdetails `recommendations.total` 为 3,689，两者口径不同，正文分列不混算；全局解锁率取自官方 API 2026-12-18 快照，会随时间小幅浮动 | 保持；后续可更新 |

**无 🔴 阻断项。**

## 2.1 虚构检测（抽样覆盖 8/8 篇 = 100%，超过 30% 最小值）

| 事实类型 | 站点写法 | 来源/分级 | 判定 |
|---|---|---|---|
| 发售日/身份 | Early Access 2026-07-16（appid 3712080）；开发商=发行商 Supernova Studios LLC | O1 appdetails `release_date` "Jul 16, 2026"、developers/publishers；O2 2026-07-16 公告 "Funnel Runners is OUT NOW!" | ✅ 官方 |
| 价格/促销 | 原价 $14.99 USD，2026-12-18 抓取时 -40% 至 $8.99，"Offer ends January 4"；买断制非免费 | O1 appdetails price_overview / is_free false；O1 商店页 HTML | ✅ 官方 |
| 评测 | English Reviews Very Positive（81% of 2,719）；Recent Very Positive（92% of 320）；appdetails `recommendations.total` 3,689 | O1 商店页 HTML + appdetails；口径已分开注明 | ✅ 官方抓取 |
| 平台/主机 | 仅 Windows（Steam）；macOS/Linux false；PS5/Xbox/Game Pass/手机无官方记录 | O1 platforms；O6 官网只链 Steam | ✅ 官方；主机未来计划标 [Unconfirmed] |
| 配置 | 最低 Windows 10/11 x64、i5-10400F/Ryzen 5 3600X、16 GB、GTX 1070 8GB/RX 580 8GB、10 GB、宽带；推荐 i7-11700/Ryzen 7 5800X、32 GB、RTX 3070 Ti/RTX 4070/RX 6800 XT、20 GB | O1 pc_requirements 原文 | ✅ 官方 |
| Steam Deck | `resolved_category` 1 = Unsupported，测试结果 `UnsupportedGraphicsPerformance`；SteamOS 2、Machine 2 | O5 Deck API | ✅ 官方 |
| 语言 | 12 种：English, French, German, Spanish - Spain, Simplified Chinese, Korean, Spanish - Latin America, Japanese, Polish, Portuguese - Brazil, Russian, Turkish | O1 supported_languages；O2 Patch #017 | ✅ 官方 |
| 成就 | 53 条（6 条隐藏）；官方名称、描述、全局解锁率全表；#014 新增 15 个 | O3 成就页内嵌 JSON（53 条）；O4 全局百分比 API（53 条）；O2 Patch #014 | ✅ 官方 |
| 官方站点/名称 | APEX Storm Monitoring Services；F5；最多 7 位朋友或 7 位其他玩家（8 人）；每局约 20 分钟 | O1 About the Game；Devlog #000/#006；O6 官网 | ✅ 官方 |
| 地图/生态区 | American Suburbs（3 variations，首发）与 The Great Plains（#014 2026-10-26 上线 2 个、#016 2026-11-05 第 3 个）；#008 加 Grocery Store/Sheriff Station；#019 开 Park Lake/加 2 barns + 2 houses；每区 ≥20 刷新点、整图 200+ | O2 Devlog #004/#011、Patch #008/#014/#016/#019；O1 EA 问答 | ✅ 官方 |
| 地图大小/下一地图日期/解锁 | 正文写官方未公布 [Unconfirmed]；Devlog #003 仅说 "not exactly small" | O2 Devlog #003/#006；O1 EA 问答 | ✅ 诚实标注 |
| 天气/龙卷风 | F1–F5；12 weather patterns（#000）vs 商店 EA 的 15 weather variations（分列注明）；Moodlets（Injured <70%、Very Injured <30%、Drenched、Burning、Electrified、Heavy Load、Solid Stance、Umbrella Cover、Fireproof、Lightning Protection 等）；#020 Acid Rain radiation + Iodine Pills；#020 Glowsticks 每人 100 根；#014 Multi-Vortex/Fire Tornado/Mud Pools/Rakes；#018 Fire Rework 渐进升温 | O2 Devlog #000/#001/#005/#008、Patch #014/#018/#020；O1 商店页 | ✅ 官方 |
| 维修故障/小游戏 | 10 个官方点名故障（Flat Tires、Blown Fuses、Dead Battery、Empty Fuel、Low Oil、Lack of Brake Fluid、Broken Spark Plugs、Broken Satellite、Broken Outriggers、Broken Door Controls）；5 个小游戏（Reaction/Aim/Effort/Logic/Match，Effort 可禁用）+ Timing Line/Wheel；换胎示例 scissor jack+toolbox+new tire；修车后物品归位修复 #011.1 | O2 Devlog #002/#003、Patch #010/#011.1/#013/#014/#015/#018；未逐条公布的所需工具标 [Unconfirmed] | ✅ 官方 |
| 联机 | 1–8 人；Steam categories Single-player/Multi-player/Co-op/Online Co-op；无本地合作/分屏；Session Code/Join Session/Presence Join（#013）；8 人上限修复（#012）；中途加入拦截（#012）；Play Solo（#018）；重连 experimental（#018）；Steam 大厅列表硬上限 50（0.34.28）；PTT 默认 V/LB（0.35.4）；语音重连 10s→120s（#017）；自动区域回退（#019）；可完全离线单人（#011） | O1 categories；O2 Devlog #006/#007、Patch #011/#012/#013/#017/#018/#019、0.34.28/#011 | ✅ 官方 |
| 物品/制服 | 四类物品定义与例子（Devlog #002）；装备效果（Devlog #008）；#014 The Electrical / The Gearhead + Agile/Deputized/Lifesaver；0.36.10 The First Ember Strength；头盔灯/Newspaper Papercut（#008）；Security Card 解锁 Bunker（#018）；Bunker end-game fire（#020）；Item Catalog（#015）；Slot Machine + Apex Tokens（#018）；无角色创建器/无 Workshop/mod 支持标 [Unconfirmed] / 官方无记录 | O1 categories；O2 Devlog #002/#003/#008、0.36.10、Patch #008/#014/#015/#017/#018/#019/#020 | ✅ 官方 |
| 更新史 | 2026-07-16 EA 首发（0.34.16）→ 2026-12-03 Patch #020；54 条公告；100K 销量 07-20、200K 首周 07-24、500K Runners 11-16、Steam Awards 提名 11-24；EA 约 1 年、3–4 个新 biome、EA 无付费 DLC、1.0 涨价 | O2 全量 54 条（标题+日期+正文）；O1 EA 问答 | ✅ 官方 |
| 评测/口碑 | Very Positive 81% of 2,719 English、Recent 92% of 320；未编造评分/销量 | O1 商店页 HTML；O2 里程碑公告 | ✅ 官方 |

未发现单机/联机方向性编造（本作官方明确 1–8 人 Online Co-op）；未发现编造 Boss、武器、角色名、成就或数值；未发现把社区/未确认信息写成确定事实。

## 2.2 模板残留检测

| 检查项 | 证据 | 结果 |
|---|---|---|
| 其余站点游戏名/品牌 grep（beatblock / witchspire / mistfall / aincrad / themound / spiritvale / sephiria / grainrot / nacon / Digital Vortex 等） | `grep -rniE ... funnelrunnerswiki --include=*.tsx --include=*.ts --include=*.md`（排除 node_modules/.next） | ✅ 0 命中 |
| `node scripts/check-site-residue.mjs funnelrunnerswiki` | exit 0，`✓ funnelrunnerswiki 无模板残留`；另手工修复 `app/terms/page.tsx` 中因自研自发导致的 "Supernova Studios LLC or Supernova Studios LLC" 重复 | ✅ |
| `--no-codes` | 脚本清掉 `app/about`、`app/guides` 的 codes 文案（`lib/metadata.ts` 自动匹配失败，已手工删除 `"Funnel Runners codes"`）；全站剩余 codes 仅 `/faq` Q9 与首页 FAQ 的「无 codes」事实回答、以及 `multiplayer-coop` 描述的 "session codes"；无 codes 推广页、未建 codes 页 | ✅ |
| 中文标记 / CJK | `grep -P "[\x{4e00}-\x{9fff}]"` 对 `content/guides`、`content/home-content.md`、`app/faq`、`app/tier-list`、`app/page.tsx` | ✅ 0 命中；`[Unconfirmed]` 全为英文（content+app 共 17 处） |
| 占位符/空数组 | `PRIORITY_TIERS` 已填 5 层 + 9 行对比表 + 4 条 Sources；`/faq` 14 条 + Sources；首页 `FAQ_ITEMS` 6 条、`QUICK_LINKS` 3 条指向 beginner/van/FAQ；`seo-check` 本地与线上均无 `S-PLACEHOLDER` | ✅ |
| 站级元数据 | `lib/seo-config.ts` 由 new-site/GA4 脚本写入（未手改）；`lib/schema.ts` 的 developer/publisher=Supernova Studios LLC、datePublished 2026-07-16、platform Steam/Windows、genre Action/Indie/Simulation/Early Access；`Header.tsx` 站名与 nav `Upgrade Priority` → `Weather Tiers`；`Footer.tsx` 站名/域名/邮箱正确；`content/home-content.md` 已创建 | ✅ |
| 未手改红线文件 | 未 touch `lib/seo-config.ts`（脚本写）、`lib/adsterra-zones.ts`（保持空）、其他站点文件 | ✅ |

## 2.3 内部一致性

- 发售日（2026-07-16）、开发商/发行商（Supernova Studios LLC）、价格（$14.99 / -40% $8.99 / Offer ends January 4）、评测（English 81% of 2,719 / Recent 92% of 320）、成就数（53，6 hidden）、平台（Windows only）、语言（12）、Steam Deck（Unsupported + UnsupportedGraphicsPerformance）在 8 篇 + 首页 + `/faq` + `/tier-list` 中一致（grep 核对）。
- 地图口径在 `release-date-platforms`、`maps-and-biomes`、`updates-patch-notes`、`/faq`、首页一致：2 个 live biomes × 3 variations；The Great Plains 2026-10-26 上线（2 variations）→ 2026-11-05 第 3 个；下一批 High Sierras / Desert 无日期 [Unconfirmed]。
- 维修故障与物品口径在 `van-repair-guide`、`items-and-uniforms`、`beginner-guide`、`/tier-list` 一致：故障 10 个；小游戏 5 个；示例工具一致；未公布项标 [Unconfirmed]。
- 成就全表 53 条与 `achievements-guide` 正文、`/faq`、`/tier-list` 引用数值一致（表内百分比直接取自 O4 官方 API 2026-12-18 快照；High Up 91.0%、Electrified 43.7%、On Fire 37.6%、Mary Poppins 20.9%、Mud Bath 0.2%、That Will Leave a Mark 1.4% 等）。
- 首段词数：release 46、beginner 50、van 57、maps 49、multiplayer 50、achievements 42、items 57、updates 44（均 40–60）。
- 标题/描述：title 48–60 字符、description 149–155 字符（8 篇全部在范围内）。

## 2.4 诚实标注检查

- `[Unconfirmed]` 覆盖：1.0/下一补丁日期、High Sierras/Desert 日期、地图尺寸、地图解锁条件、完整物品表/数值、部分故障工具组合、隐藏成就细节、Demo、主机/移动版、跨平台联机/本地分屏、mod/Workshop、角色创建器、游戏引擎、DLC/OST、官方 Discord 固定 URL、Steam 实时玩家数、画质最佳设置。
- 社区分级明确：`/tier-list` 写明 "An editorial threat ranking ... not an official tier list"；成就非房主进度不追踪来自 ninewiki 标 [Community] 并注明早于多个补丁；pricing/availability 等未确认标 [Unconfirmed]。
- 无中英混用；未发现 "In the world of..." / "Whether you're a..." 类空话模板（grep 抽查）。

## 3. 基建检查

| 项 | 结果 | 证据 |
|---|---|---|
| 本地构建 | ✅ | `cd funnelrunnerswiki && pnpm install && pnpm build` exit 0；`✓ Compiled successfully`；21/21 静态页生成；8 篇 guide SSG 路径全部生成，无 Error |
| Deploy | ✅ | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" ./deploy-wiki-site.sh funnelrunnerswiki` exit 0（两次）；新部署 `https://funnelrunnerswiki-e89jiw611-zhaoq0103s-projects.vercel.app` → 修订后 `https://funnelrunnerswiki-7f2t0oo9o-zhaoq0103s-projects.vercel.app`；生产域名 HTTP 200；alias inspect 3 次返回空（已知现象），已按内容级复验；`logs/deploy-log.jsonl` 追加两条 ok |
| Sitemap | ✅ | 线上 `/sitemap.xml` HTTP 200，16 个 `<url>` / `<loc>`，含全部 8 个 guide slug（achievements-guide、beginner-guide、items-and-uniforms、maps-and-biomes、multiplayer-coop、release-date-platforms、updates-patch-notes、van-repair-guide）+ `/` `/guides` `/faq` `/tier-list` `/about` `/privacy` `/terms` `/contact` |
| SEO（本地） | ✅ | `node scripts/seo-check.mjs --site funnelrunnerswiki` exit 0，ERROR 0 / WARN 1（S-CANONICAL-STATIC） |
| SEO（线上） | ✅ | `node scripts/seo-check.mjs --site funnelrunnerswiki --live --report logs/seo-fix-funnelrunnerswiki.md` exit 0，ERROR 0 / WARN 11（L-TITLE-LEN ×5、L-CANONICAL ×4、S-CANONICAL-STATIC ×1、L-DESC-LEN ×1，均 WARN 且 canonical/长度按口径不追） |
| 广告位覆盖（渲染层） | ⚠️ | `node scripts/check-ad-slots.mjs funnelrunnerswiki` exit 1，仅因 `lib/adsterra-zones.ts` 为空（zone global/guide 无广告 ID）；按红线未改该文件；layout/PageAdBanner/GuideLayout 模板渲染逻辑保持完整；**待人工飞书填广告位** |
| Dashboard 注册 | ✅ | `node scripts/check-dashboard-registry.mjs --site funnelrunnerswiki` exit 0（`✓ funnelrunnerswiki 已在 dashboard 注册`） |
| GA4 | ✅ | new-site 自动建属性：propertyId `570827383`，measurementId `G-P9F4DP7NJ8`（`lib/seo-config.ts` 脚本写入；线上 8 篇 guide + 首页 HTML 均 grep 到 `G-P9F4DP7NJ8`）；`components/GoogleAnalytics.tsx` 从 `SITE_CONFIG` 读取；飞书「站点台账(人工)2026-12」已补 funnelrunnerswiki 行（站点 + GA4 两列） |
| GSC 验证文件 | ✅ | `public/google12f8715471cef7b7.html` 存在且线上 HTTP 200 |
| 残留扫描 | ✅ | `node scripts/check-site-residue.mjs funnelrunnerswiki` exit 0 |
| guide lint | ✅ | `node scripts/lint-guides.mjs funnelrunnerswiki` exit 0（8 篇全部通过，0 ERROR / 0 WARN） |
| 页面矩阵覆盖 | ✅ | `node scripts/keyword-coverage.mjs --slug funnelrunners --check` exit 0；P0 8/8 覆盖率 100%；矩阵外仅模板路由 `/faq`（已填 14 条 + Sources） |
| 模板占位 | ✅ | `/tier-list` PRIORITY_TIERS 5 层 + Hazard Comparison Table + Sources 4 条（全 Official）；`/faq` 14 条；首页 FAQ 6 条；无 S-PLACEHOLDER |
| 信任页 | ✅ | privacy / terms / about / contact 均含 Funnel Runners Wiki、funnelrunnerswiki.vercel.app、zhaoq8278@gmail.com；无 AdSense 声明；`ca-pub` 未注入（googleAdsenseId 为 ''）；headers/canonical 检查见上 |
| 静态资源 | ✅ | `/icon.png`、`/images/maps-biomes-timeline.svg` 线上 HTTP 200；SVG 未被 gitignore（git check-ignore exit 1）；`git status` 显示 `public/` 三个文件可被跟踪（提交时按 Profile 用 `git add -f` 保险） |
| 线上可访问性 | ✅ | `dig @1.1.1.1 +short funnelrunnerswiki.vercel.app A` → `216.198.79.3` / `216.198.79.67` / `64.29.17.3` / `64.29.17.67` / `64.29.17.195`；`curl --resolve`：`/` `/faq` `/tier-list` `/guides` `/sitemap.xml` `/robots.txt` `/google12f8715471cef7b7.html` `/icon.png` `/images/maps-biomes-timeline.svg` 均 200；`/` `/faq` `/tier-list` `/guides` 均 H1=1 |

### 线上 8 篇内容级验证（2026-12-18，第二次部署后）

| slug | HTTP | `<h1>` 数 | canonical | 线上 `<title>` |
|---|---|---|---|---|
| release-date-platforms | 200 | 1 | 1 | Funnel Runners Release Date, Price, Platforms and PC Specs · Funnel Runners Wiki |
| beginner-guide | 200 | 1 | 1 | Funnel Runners Beginner Guide: First Run Tips and Escape · Funnel Runners Wiki |
| van-repair-guide | 200 | 1 | 1 | Funnel Runners Van Repair Guide: Problems, Parts and Tools · Funnel Runners Wiki |
| maps-and-biomes | 200 | 1 | 1 | Funnel Runners Maps and Biomes: All Maps and What&#x27;s Next · Funnel Runners Wiki |
| multiplayer-coop | 200 | 1 | 1 | Funnel Runners Multiplayer and Co-op: Players and Crossplay · Funnel Runners Wiki |
| achievements-guide | 200 | 1 | 1 | Funnel Runners Achievements Guide: All 53 Steam Achievements · Funnel Runners Wiki |
| items-and-uniforms | 200 | 1 | 1 | Funnel Runners Items, Gadgets and Uniforms Guide · Funnel Runners Wiki |
| updates-patch-notes | 200 | 1 | 1 | Funnel Runners Patch Notes and Update History (2026) · Funnel Runners Wiki |

内容级抽检（第二次部署后）：`/guides/van-repair-guide` 含 "0.35.15 fixed minigames becoming uninteractable"；`/guides/achievements-guide` 含 "Patch #015 added a dedicated icon for Catch All of Them"；`/guides/maps-and-biomes` 含 "Later, Patch #019 on November 26, 2026 opened the Park Lake"；`/faq` 不再含 "keyword report"（0 命中）。首页 HTML 含 GA4 `G-P9F4DP7NJ8`；robots.txt `Allow: /` + `Sitemap: https://funnelrunnerswiki.vercel.app/sitemap.xml`；sitemap 16 个 `<url>`，含 8/8 guide slug。

### 内容量（页型 + 词数）

| # | slug | 页型 | 词数 | 首段词数 | 非文字元素 | title / desc 字符 |
|---|---|---|---:|---:|---|---|
| 1 | release-date-platforms | faq | 1,558 | 46 | 4 表（11/7/8/7 数据行） | 58 / 155 |
| 2 | beginner-guide | beginner | 1,561 | 50 | 3 表（5/8/5 数据行） | 56 / 149 |
| 3 | van-repair-guide | boss-or-mechanic | 1,496 | 57 | 4 表（10/6/11/5 数据行） | 58 / 150 |
| 4 | maps-and-biomes | boss-or-mechanic | 1,359 | 49 | 原创 SVG 图（alt + 图注）+ 3 表（4/5/4 行） | 56 / 153 |
| 5 | multiplayer-coop | faq | 1,504 | 50 | 5 表（7/3/7/7/10 行） | 59 / 152 |
| 6 | achievements-guide | boss-or-mechanic | 1,465 | 42 | 1 表（53 行全成就表） | 60 / 151 |
| 7 | items-and-uniforms | boss-or-mechanic | 1,346 | 57 | 5 表（4/9/14/7/7 行） | 48 / 152 |
| 8 | updates-patch-notes | faq | 1,532 | 44 | 3 表（6/16/8 行） | 52 / 151 |
|  | **合计** |  | **11,821** |  | 每篇 ≥1 个非文字元素；无竞品截图、无 AI 假游戏图 |  |

全部 8 篇 ≥1,200 词（最低 1,346），总词数 11,821（≥8,000）；页型覆盖 faq ×3、beginner ×1、boss-or-mechanic ×4（外加 `/tier-list` 与 `/faq` 模板路由）。

## QA 结论

**QA 结果: ✅ PASS（8/8 篇上线，0 🔴 阻断，0 P0/P1 内容问题）**
遗留运营项：广告位 zone 待人工在飞书人工台账填写（不是代码缺陷，按红线不可代改 `lib/adsterra-zones.ts`）；静态页 title/canonical/description 长度 WARN 按既有政策不追；模板图标 `public/icon.png` 待人工替换；多个官方未公布项已在正文用 `[Unconfirmed]` 标注。
