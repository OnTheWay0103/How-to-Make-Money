# QA Report — beatblockwiki (BUILD-2026-12-16-beatblockwiki)

- 日期：2026-12-16
- 模式：quick（审新增 8 篇攻略 + 模板路由 /faq /tier-list + 基建复查）
- 站点：`beatblockwiki/`（Beatblock Wiki，appid 3045200）
- 范围：8 篇 `content/guides/*.md` + `app/page.tsx`、`app/faq/page.tsx`、`app/tier-list/page.tsx`、`content/home-content.md`、`lib/schema.ts`、`lib/seo-config.ts`、`lib/metadata.ts`、`components/Header.tsx`、`components/Footer.tsx`
- 结果：✅ PASS（0 🔴 / 0 P0-P1 内容问题；记录若干非阻断观察项）

## 执行摘要

8 篇攻略与 2 个模板路由已全部填实并上线。内容事实以 Steam 商店页/appdetails API、Steam 成就页、Steam 全局成就百分比 API、Steam News API、Steam Deck 兼容报告、Steam Workshop 页面、官方官网 bubbletabby.com 与官方 itch.io 页面为主；第三方/媒体只作线索并在正文标 `[Unconfirmed]` 或 Community。无虚构曲名、无编造数值、无中文标记泄漏（仅模板开发注释含中文，非正文）。

QA 判定：**✅ PASS**，可交主 Agent 验收。

## 发现清单

| # | 严重度 | 站点 | 文件 | 问题类型 | 描述 | 建议操作 |
|---|---|---|---|---|---|---|
| 1 | 🟡 观察 | beatblockwiki | `lib/adsterra-zones.ts` | 配置/运营 | 两个广告位仍为空（`check-ad-slots.mjs` exit 1：zone global/SocialBar 无广告 ID、zone guide/NativeBanner 无广告 ID；`--live` 同样 exit 1）。按任务红线未改该文件；广告位由人工在飞书「站点台账(人工)」填后 20:00 `sync-ledger-manual.mjs` 自动回填并部署 | 主 Agent 跟踪人工填飞书广告位；回填后复跑 `node scripts/check-ad-slots.mjs beatblockwiki --live` |
| 2 | 🟡 观察 | beatblockwiki | 线上静态页 | SEO WARN | `seo-check --live` 报 WARN 10 条：静态页 title 长度 4 条（`/` 14、`/guides` 27、`/faq` 72、`/guides/achievements-guide` 72 含站名后缀）、静态页无 canonical 4 条、`S-CANONICAL-STATIC` 1 条、`/guides` description 122 字符 1 条。均为 WARN，按 2026-10-29 口径 canonical 与 title/description 长度不追 | 不处理（口径规定） |
| 3 | 🟡 观察 | beatblockwiki | `public/icon.png` | 静态资源 | 仍是模板图标，未替换为 Beatblock 官方图标（官方素材使用需注意版权；模板默认行为，不影响构建/SEO） | 后续人工可替换；不阻断上线 |
| 4 | 🟢 建议 | beatblockwiki | `content/guides/atoms-songs-marathon.md` | 覆盖 | 官方未发布完整曲目清单，正文只列官方新闻/成就中出现的曲名并明确注明不是完整 40+ 列表；完整曲目数标 [Unconfirmed] | 保持；等官方/社区完整列表再补 |
| 5 | 🟢 建议 | beatblockwiki | 全文 | 版本口径 | Steam News API 已抓到 2026-03-22 至 2026-12-15 的公告（1.3.1 → 2.0），更早 EA 首发公告未在 count=20 返回中；正文 EA 起始日期已标 [Unconfirmed] | 后续可补官方 EA 首发日期 |

**无 🔴 阻断项。** 未发现虚构内容、构建失败、部署不可达或模板残留。

## 2.1 虚构检测（抽检 + 来源溯源）

| 事实类型 | 站点写法 | 来源/分级 | 判定 |
|---|---|---|---|
| 发售日/版本 | 正式版 2.0 于 2026-12-15 发售；EA 起始日期 [Unconfirmed] | O1 Steam API/商店页；O4 News 2026-11-16 与 2026-12-15 公告 | ✅ 官方 |
| 价格 | $14.99 USD / ¥58.00 CNY；2026-12-16 抓取时 25% 折扣 $11.24 / ¥43.50 | O1 appdetails `cc=us` + 默认区 | ✅ 官方 |
| 开发/发行 | BubbleTabby / SKY HOUR WORKS（legal notice 含 Jeffrey Chiao） | O1 appdetails + O6 官网团队页 | ✅ 官方 |
| 平台/配置 | Windows 10+、macOS 10.11+、Linux Ubuntu 20.04+；4 GB RAM；OpenGL 3.3+；1 GB；配置暂定 | O1 platforms + 三平台 requirements | ✅ 官方 |
| 语言 | 仅 English（完整音频支持）；简中/繁中/韩/日文在 beta-public 测试 | O1 supported_languages；O4 2.0 公告 | ✅ 官方 |
| 评测数 | 1,489 条、97% 好评、Overwhelmingly Positive；近期 111 条 97% | O1/O9 Steam 商店页 HTML（2026-12-16） | ✅ 官方抓取（与 daily-scan 的 1488 差 1 属抓取时点滚动） |
| 成就 | 41 个；18 条 hidden；41 条官方描述与全局解锁率全表 | O2 成就页 + O3 全局成就 API；O1 total=41 | ✅ 官方 |
| 曲目/原子 | 40+ 曲目；Intro/Mines/Sides/Bounces/Inverses/main Atom Map；Fusion（原 Challenge）/Master（原 Extra）/Collab；2.0 新增 7 首 + 4 首 post-game | O1 + O2 成就 + O4 1.9.1/2.0 公告 | ✅ 官方 |
| 曲名与归属 | Rhythmic Shield、BLOW A FUSE、Destroy, Destroy、BEATROCK、ILOVEYOU.vbs、DAMOCLISM、NISENEN、Era Chimæra、Novena、what's a keygen?、VESSEL COMPLEX、lonely、Drops 等；完整列表注明非全集 | O2 成就描述 + O4 各版本公告 | ✅ 官方，完整曲目表标 [Unconfirmed] |
| 编辑器功能 | 团队自用编辑器、Undo/Redo、metronome、reactive events、shape decos、bbzip、shader.glsl、非拉丁字符等 | O1 商店描述 + O4 1.4.0→2.0 补丁说明 | ✅ 官方；具体 UI 路径标 [Unconfirmed] |
| Workshop | 存在 Workshop，官方页写「Share and download user-made levels and costumes here!」；示例条目取工坊页可见项 | O1 categories + O8 Workshop 页面 | ✅ 官方；"最佳自定义关卡"无官方排名，页面只给挑选标准 |
| 多人/联机 | 仅 Single-player；无 Multi-player/Co-op/Remote Play Together；GET PRANKED 是异步得分活动 | O1 categories 逐项 + O4 News | ✅ 官方 |
| Demo/移动/浏览器 | itch.io 官方 Beatblock Demo（Win/macOS/Linux，EA vertical slice，27 songs）；无官方移动/浏览器版 | O7 itch.io + O1 + O6 官网只列 Steam/itch.io | ✅ 官方；Steam demo 当前状态标 [Unconfirmed] |
| Steam Deck | resolved_category 2 = Playable，界面文字不可读提示 | O5 Deck 兼容 API | ✅ 官方 |
| 系统/关卡细节（键位、完整 rank 表、Cafe 细节、引擎等） | 一律标 [Unconfirmed]，未编造 | — | ✅ 诚实标注 |

未发现单机游戏声称有 PvP/联机的虚构模式；未发现编造曲名、Boss、武器或数值。

## 2.2 模板残留检测

- 他站游戏名/品牌 grep（SpiritVale / Witchspire / mistfall / aincrad / The Mound / STAGE TOUR / stagetour / Red Ball / redball / Hoop Land / GONE Fishing / Digital Vortex / NACON）：**0 命中**（`grep -v node_modules`）。
- 模板描述残留（cooperative PvE extraction horror / cursed jungle / The Mound community / SpiritVale Studio / published by NACON）：**0 命中**。
- `node scripts/check-site-residue.mjs beatblockwiki`：`✓ beatblockwiki 无模板残留`，exit 0。
- `--no-codes`：new-site 警告 `lib/metadata.ts` 未找到 codes 文案，已手工核查并删除 `"Beatblock codes"` 关键词；`app/about` 与 `app/guides` 已按脚本清理；全站 grep `codes` 仅剩 `/faq` 中两条「Does Beatblock have codes or cheats?」事实问答（回答无兑换码），无 codes 推广文案；未建 codes 页。
- CJK 检查：`content/`、`app/`、`components/`、`lib/` 的 Markdown/TSX/TS 中未发现中文正文；命中仅为模板自带中文开发注释（`sitemap.ts`、`ReactMarkdown.tsx`、`seo-config.ts`、`adsterra-zones.ts`、`Footer.tsx`），不在渲染内容中。
- 占位符/空数组：`PRIORITY_TIERS` 已填 5 层 + Sources + Atom Comparison Table；`FAQ_ITEMS`（首页 6 条 / `/faq` 14 条）已填；无空数组；`seo-check` 本地与线上均无 `S-PLACEHOLDER`。
- `Header.tsx` nav 标签 `Upgrade Priority` → `Tier List`；`lib/metadata.ts` 移除 `Beatblock codes`；`lib/schema.ts` platform 改为 Steam/Windows/macOS/Linux；未改 `lib/seo-config.ts`（GA4 由 new-site 自动写入）与 `lib/adsterra-zones.ts`（保持空）。

## 2.3 内部一致性

- 发售日（December 15, 2026 / 2026-12-15）、价格（$14.99 / ¥58.00，25% 折 $11.24 / ¥43.50）、开发商/发行商（BubbleTabby / SKY HOUR WORKS）、评测（1,489 条 97% Overwhelmingly Positive）、成就数（41）、曲目口径（40+）、Steam Deck（Playable + interface text warning）在 8 篇 + 首页 + `/faq` + `/tier-list` 中一致（grep 核对）。
- 系统需求在 `release-date-platforms` 与 `/faq` 一致（Win 10+ / i3 或 AMD 同级 / 4 GB / OpenGL 3.3+ / 1 GB；macOS 10.11+ / Intel 或 Apple Silicon / 4 GB / 1 GB；Ubuntu 20.04+ / i3 或 AMD 同级 / 4 GB / 1 GB）。
- 成就全表 41 条与 `achievements-guide` 类别计数（19+1+6+6+4+5=41）一致；全局百分比与 O3 快照逐条一致；`/tier-list` 引用数值（30.7% / 28.7% / 22.8% / 22.4% / 27.8% / 6.7% / 0.2% / 0.5% / 0.6% / 0.3%）与 O3 一致。
- 原子改名口径（1.9.1 Challenge→Fusion、Extra→Master）在 `beginner-guide`、`atoms-songs-marathon`、`/tier-list` 一致。
- 首段词数：achievements 50、atoms 56、beginner 50、demo 57、level-editor 55、multiplayer 58、release 50、workshop 49（均 40–60）。

## 2.4 诚实标注检查

- `[Unconfirmed]` 使用统计：atoms 4、beginner 5、demo 7、multiplayer 4、release 4、workshop 4、achievements 1；覆盖 EA 起始日期、默认键位、完整曲目表、官方 rank 表、Steam demo 当前状态、移动/浏览器版、自定义关卡目录、OST/DLC、Cafe/钓鱼细节、编辑器 UI 等未核实项。
- 社区/编辑判断在正文明确标注 `[Editorial]` / `[Community]`；`/tier-list` 明确写 "An editorial difficulty ranking … not an official tier list"；未伪造官方排名。
- 无中英混用；无 "In the world of..."/"Whether you're a..." 类空话模板（QA grep 抽查）。

## 3. 基建检查

| 项 | 结果 | 证据 |
|---|---|---|
| 本地构建 | ✅ | `cd beatblockwiki && pnpm install && pnpm build` exit 0；`✓ Compiled successfully in 2.8s`；21/21 静态页生成；8 篇 guide SSG 路径全部生成，无 Error |
| Deploy | ✅ | `./deploy-wiki-site.sh beatblockwiki`（NODE_OPTIONS DNS patch）exit 0；首次新部署 `https://beatblockwiki-qa2ejqhgm-zhaoq0103s-projects.vercel.app`，内容修订后第二次部署 `https://beatblockwiki-8ptdig188-zhaoq0103s-projects.vercel.app`；生产域名 `https://beatblockwiki.vercel.app/` HTTP 200；alias inspect 返回空（已知现象），已按内容级实测 8/8 页 |
| Sitemap | ✅ | 线上 `/sitemap.xml` HTTP 200，16 个 `<url>` / `<loc>`，含全部 8 个 guide slug（release-date-platforms、beginner-guide、atoms-songs-marathon、achievements-guide、level-editor-guide、workshop-custom-levels、multiplayer-coop、demo-free-versions）+ 8 个路由 |
| SEO（本地） | ✅ | `node scripts/seo-check.mjs --site beatblockwiki` exit 0，ERROR 0 / WARN 1（仅 `S-CANONICAL-STATIC` 已知项） |
| SEO（线上） | ✅ | `node scripts/seo-check.mjs --site beatblockwiki --live --report logs/seo-fix-beatblockwiki.md` exit 0，ERROR 0 / WARN 10（L-TITLE-LEN ×4、L-CANONICAL ×4、S-CANONICAL-STATIC ×1、L-DESC-LEN ×1，均 WARN 且属 policy 不追项） |
| 广告位覆盖（渲染层） | ⚠️ | `check-ad-slots.mjs beatblockwiki` 与 `--live` 均 exit 1，仅因 `lib/adsterra-zones.ts` 为空（zone global/guide 无广告 ID）。按任务红线未改；layout/PageAdBanner/GuideLayout 渲染层模板逻辑保持完整。**待人工在飞书台账填广告位后由 20:00 回填脚本写入并部署** |
| Dashboard 注册 | ✅ | `node scripts/check-dashboard-registry.mjs --site beatblockwiki` exit 0（`✓ beatblockwiki 已在 dashboard 注册`） |
| GA4 | ✅ | new-site 自动建属性：propertyId `570198727`，measurementId `G-8VZSB35T8V`（`lib/seo-config.ts` 已写入；线上首页 HTML grep 到 `G-8VZSB35T8V`）；`components/GoogleAnalytics.tsx` 从 `SITE_CONFIG` 读取；飞书「站点台账(人工)2026-12」已补 beatblockwiki 行 |
| GSC 验证文件 | ✅ | `public/google12f8715471cef7b7.html` 存在且线上 HTTP 200 |
| 残留扫描 | ✅ | `node scripts/check-site-residue.mjs beatblockwiki` exit 0 |
| guide lint | ✅ | `node scripts/lint-guides.mjs beatblockwiki` exit 0（8 篇全部通过，0 ERROR / 0 WARN） |
| 页面矩阵覆盖 | ✅ | `node scripts/keyword-coverage.mjs --slug beatblock --check` exit 0；P0 8/8 覆盖率 100%（矩阵外仅 `/faq` 模板路由） |
| 模板占位 | ✅ | `/tier-list` PRIORITY_TIERS 5 层 + Comparison Table + Sources；`/faq` 14 条；首页 FAQ 6 条；无 S-PLACEHOLDER |
| 信任页 | ✅ | privacy / terms / about / contact 均含 Beatblock Wiki、beatblockwiki.vercel.app、zhaoq8278@gmail.com（contact/footer grep 命中）；无 AdSense 声明；`ca-pub` 未注入（googleAdsenseId 为 ''） |
| 广告代码 | ✅ | 未手改 `lib/adsterra-zones.ts`（仍为空模板文件）；未注入 ca-pub |
| 线上可访问性 | ✅ | `dig @1.1.1.1 +short beatblockwiki.vercel.app A` + `curl --resolve`：`/` `/faq` `/tier-list` `/guides` `/sitemap.xml` `/robots.txt` `/google12f8715471cef7b7.html` 均 200；8 篇 guide 均 200 / H1=1 / canonical=1 |

### 线上 8 篇内容级验证（2026-12-16）

| slug | HTTP | `<h1>` 数 | canonical | 线上 `<title>` |
|---|---|---|---|---|
| release-date-platforms | 200 | 1 | 1 | Beatblock Release Date, Price, Platforms and PC Specs · Beatblock Wiki |
| beginner-guide | 200 | 1 | 1 | Beatblock Beginner Guide: How to Play, Tips and Controls · Beatblock Wiki |
| atoms-songs-marathon | 200 | 1 | 1 | Beatblock Songs, Atoms, Levels and Marathon Guide · Beatblock Wiki |
| achievements-guide | 200 | 1 | 1 | Beatblock Achievements Guide: All 41 Steam Achievements · Beatblock Wiki |
| level-editor-guide | 200 | 1 | 1 | Beatblock Level Editor Guide: Charting and Editor Tools · Beatblock Wiki |
| workshop-custom-levels | 200 | 1 | 1 | Beatblock Workshop and Custom Levels Guide · Beatblock Wiki |
| multiplayer-coop | 200 | 1 | 1 | Beatblock Multiplayer and Co-op: Single-Player Only · Beatblock Wiki |
| demo-free-versions | 200 | 1 | 1 | Beatblock Demo, Mobile, Browser and Free Versions Explained · Beatblock Wiki |

首页 `/`、`/faq`、`/tier-list` 均 HTTP 200、H1=1；首页含 "When did Beatblock release on Steam?" 与 "41 Steam Achievements"；`/tier-list` 含 "Atom Map Difficulty" / "Editorial ranking"；`/guides/achievements-guide` 与 `/guides/workshop-custom-levels` 重部署后内容级命中新首段文本；sitemap 8/8 guide slug 均在位。

## QA 结论

**QA 结果: ✅ PASS（8/8 篇上线，0 🔴 阻断，0 P0/P1 内容问题）**
遗留运营项：广告位 zone 待人工在飞书人工台账填写（不是代码缺陷，按红线不可代改 `lib/adsterra-zones.ts`）；静态页 title/canonical/description 长度 WARN 按既有政策不追；模板图标 `public/icon.png` 待人工替换。
