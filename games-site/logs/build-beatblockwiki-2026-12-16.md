# 建站记录 — beatblockwiki（BUILD-2026-12-16-beatblockwiki）

- 任务编号：BUILD-2026-12-16-beatblockwiki
- 材料版本：2026-12-16 04:00 轮 daily-scan 队列 #1（appid 3045200，C 池，D+0，1488 评测，独立词 113 / 攻略型 19，P_probe=0.5，主 Agent SERP 复核 P=1，P<3 可建）
- 词库报告：`keyword-results/beatblock.md`（只读，未改、未重采）
- 站点目录：`beatblockwiki/`
- 域名：`https://beatblockwiki.vercel.app`
- 形态：`--no-codes`（Steam 买断制，无游戏内兑换码；不建 codes 页）
- 生命周期判断：脚本判 **未定**（绿灯 1 项「创意工坊」；红灯 0；未核：更新频率、Build/职业/卡组深度、评测是否集中首月）→ 本轮记录事实，不代主 Agent 定档；含内置编辑器 + Workshop，待主 Agent 人工复核。

## 前置（本轮执行）

- `node scripts/new-site.mjs --slug beatblock --name "Beatblock" --developer "BubbleTabby" --publisher "SKY HOUR WORKS" --release-date 2026-12-15 --steam-id 3045200 --domain beatblockwiki.vercel.app --no-codes --description "..."` exit 0，生成 `beatblockwiki/`
- GA4 自动建属性成功：measurementId **`G-8VZSB35T8V`** / propertyId **`570198727`**；`lib/seo-config.ts` 已写入；`dashboard/lib/sites.ts` 新增 Beatblock Wiki；飞书「站点台账(人工)2026-12」已补 `beatblockwiki` 行（站点 + GA4 两列）
- `node scripts/check-dashboard-registry.mjs --site beatblockwiki` → exit 0（✓ 已在 dashboard 注册）
- `--no-codes` 提示 `lib/metadata.ts` 未见 codes 文案 → 手工核查并删除 `"Beatblock codes"` 关键词；未手改 `lib/seo-config.ts` / `lib/adsterra-zones.ts`

## 本轮产出

### 1. 页面矩阵与素材

| 文件 | 说明 |
|---|---|
| `keyword-results/beatblock-matrix.md` | 5 个 MECE 分组（发售与版本 / 入门与操作 / 曲目地图与模式 / 编辑器与工坊 / 联机与演示辨别）、8 篇 P0、模板路由 `/tier-list`（Atom 难度分级）+ `/faq` 填实方案、未建页型记录、词表覆盖检查、逐页词条依据；明确 Roblox「Beat Block」/浏览器/手游撞名辨别 |
| `keyword-results/beatblock-sources.md` | 官方源 O1–O9（Steam 商店页/API、成就页、全局成就 API、Steam News、Steam Deck 兼容报告、官网、itch.io demo、Workshop 页、商店 HTML）/ 社区源 B1–B3 / 媒体 C1，逐条 URL + 抓取日期 2026-12-16 + 原文要点；分页素材；[Unconfirmed] 缺口清单 15 条 |

### 2. 8 篇攻略（`beatblockwiki/content/guides/`）

字数按项目 lint 口径（正文英文词，去 URL/代码块）统计；每篇 1 个 markdown H1、title 40–60 字符、description 140–160 字符、首段 40–60 词、related 块状数组、sources 块状数组至少 1 条 Official。

| # | slug | 页型 | 词数 | 非文字元素（≥5 行有列头表格数 / 数据行） | title 字符 | desc 字符 |
|---|---|---|---:|---|---:|---:|
| 1 | release-date-platforms | faq | 1,286 | 2 表 / 13+10 行（Quick Facts、价格、系统需求、Steam 分类等） | 53 | 146 |
| 2 | beginner-guide | beginner | 1,597 | 4 表 / 26 行（输入方式、设置选项、Atom 结构、rank 证据） | 56 | 156 |
| 3 | atoms-songs-marathon | boss-or-mechanic | 1,565 | 3 表 / 47 行（Atom 表、官方命名曲目表、更新史） | 49 | 151 |
| 4 | achievements-guide | boss-or-mechanic | 1,581 | 2 表 / 47 行（全 41 条成就官方描述+全局解锁率、类别表） | 55 | 153 |
| 5 | level-editor-guide | boss-or-mechanic | 1,342 | 2 表 / 18 行（编辑器功能时间线、功能表） | 55 | 154 |
| 6 | workshop-custom-levels | faq | 1,312 | 2 表 / 12 行（Workshop 内容类型、挑选标准、修复历史） | 42 | 154 |
| 7 | multiplayer-coop | faq | 1,356 | 4 表 / 32 行（Steam 分类逐项、热搜辨别、异步功能、FAQ） | 51 | 156 |
| 8 | demo-free-versions | faq | 1,261 | 1 表 / 9 行（版本/价格/平台对照等） | 59 | 157 |
|  | **合计** |  | **11,300** | 每篇 ≥1 个 ≥5 行有列表格（非文字元素） |  |  |

全部 8 篇均 ≥1,200 词，总词数 11,300（≥8,000）。无图片（不含竞品截图/AI 假图）；非文字元素全部使用结构化数据表。

### 3. 模板路由与首页填实

- `beatblockwiki/app/faq/page.tsx`：14 条事实问答（发售日/价格/平台/配置/多人/曲目数/成就/codes/Steam Deck/编辑器与 Workshop/demo/移动与浏览器/DLC 更新/值不值得），JSON-LD FAQPage，metadata title 54 字符、description 150 字符；附 Sources 与 8 篇内链
- `beatblockwiki/app/tier-list/page.tsx`：`PRIORITY_TIERS` 5 层（S Master/post-game & Expert → D Introduction，editorial 难度分级 + 官方解锁率依据），Atom Comparison Table（7 行 + 列头），Sources 4 条（全 Official），无 S-PLACEHOLDER
- `beatblockwiki/app/page.tsx`：`FAQ_ITEMS` 6 条（官方事实，覆盖发售/价格/多人/曲目成就/编辑器/平台）；QUICK_LINKS 改为 beginner / level-editor / FAQ 专属文案；FEATURED_GUIDES 由 `content/guides` 自动取最近 6 篇（模板机制，未改）
- `beatblockwiki/content/home-content.md`：站名/描述/8 篇指南链接 + 事实摘要
- `beatblockwiki/lib/schema.ts`：Beatblock / BubbleTabby / SKY HOUR WORKS / 2026-12-15 / Steam appid 3045200 URL 已由 new-site 正确写入；platform 更新为 Steam/Windows/macOS/Linux
- `beatblockwiki/components/Header.tsx`：nav 标签 `Upgrade Priority` → `Tier List`（站名 Beatblock Wiki 正确）；`components/Footer.tsx` 站名/版权/邮箱/Steam 链接正确
- `beatblockwiki/lib/metadata.ts`：移除模板 keywords 里的 `Beatblock codes`
- 未改 `lib/adsterra-zones.ts`（保持空，等人工飞书台账）；未改 `lib/seo-config.ts`（GA4 由 new-site 写入）

## 核验发现：简报前提与官方源

- 简报「Beatblock，appid 3045200，BubbleTabby / SKY HOUR WORKS，2026-12-15，Windows/macOS/Linux，单人，Steam Workshop，关卡编辑器，Steam Achievements，Full controller support」——全部与 Steam appdetails/商店页一致。✅
- 补充发现 1：**成就 41 个**（brief 未写数量；highlighted 含 Warmed Up、Defused 等；18 条 hidden；2.0 公告称新增 8 个到 41）。
- 补充发现 2：价格 **$14.99 USD / ¥58.00 CNY**，2026-12-16 抓取时 **25% 折扣 $11.24 / ¥43.50**；买断制 `is_free:false`。
- 补充发现 3：评测 **1,489 条、97% 好评 Overwhelmingly Positive**（近 30 天 111 条 97%）；daily-scan 的 1488 为更早时点快照。
- 补充发现 4：语言仅 **English（full audio support）**；简中/繁中/韩/日文在 2.0 公告中为 beta-public 测试，未进支持语言列表。
- 补充发现 5：**Steam Deck Playable**（`resolved_category: 2`），附「interface text is not legible」提示、默认手柄配置可用、外接手柄不支持主玩家。
- 补充发现 6：官方 **itch.io 仍有 Beatblock Demo**（Win/macOS/Linux，EA vertical slice，页面描述 27 songs、难度 gap 大）；官方站只列 Steam 与 itch.io，无移动/浏览器版。
- 补充发现 7：Steam News 可抓 20 条（2026-03-22→2026-12-15，含 2.0 全量发布、1.9.1 将 Challenge→Fusion / Extra→Master、各版本新增曲目）；更早 EA 首发日期不在返回里 → 正文标 `[Unconfirmed]`。
- 补充发现 8：Steam 商店/API 只列 40+ songs（非精确总数），官方未发布完整曲目清单；正文只列官方公告/成就出现的曲名并注明不是全集。
- 补充发现 9：Steam Workshop 页官方文案「Share and download user-made levels and costumes here!」；无官方「最佳自定义关卡」排名 → `/tier-list` 改用 Atom 难度分级（editorial），Workshop 页只给挑选标准 + 官方页可见条目示例。
- 词表撞名/噪声：`beatblock mobile/browser/unblocked/scratch/playdate` 等多指向 Roblox「Beat Block」或网页小游戏，已在矩阵覆盖检查 + `demo-free-versions` + `/faq` 明确区分；`beatblock code remix` 疑为音乐 remix，不建 codes 页。
- 规则提醒：`--no-codes` 后模板 codes 语义文案已清；站点内 grep `codes` 仅 `/faq` 两条「does Beatblock have codes or cheats」事实问答。

## 验证命令与结果

| # | 命令 | exit | 结论 |
|---|---|---:|---|
| 1 | `node scripts/check-site-residue.mjs beatblockwiki` | 0 | ✓ 无模板残留 |
| 2 | `node scripts/lint-guides.mjs beatblockwiki` | 0 | 8 篇全部通过（0 ERROR / 0 WARN） |
| 3 | `node scripts/seo-check.mjs --site beatblockwiki`（本地） | 0 | ERROR 0 / WARN 1（S-CANONICAL-STATIC 已知不追项） |
| 4 | `node scripts/keyword-coverage.mjs --slug beatblock --check` | 0 | P0 8/8 覆盖率 100%（矩阵外列 `/faq` 模板路由） |
| 5 | `cd beatblockwiki && pnpm install && pnpm build` | 0 | ✓ Compiled successfully；21/21 静态页生成；8 篇 guide SSG 路径全部生成，无 Error |
| 6 | `node scripts/check-dashboard-registry.mjs --site beatblockwiki` | 0 | ✓ 已在 dashboard 注册 |
| 7 | `vercel link --yes --project beatblockwiki`（NODE_OPTIONS DNS patch） | 0 | `.vercel/project.json` projectName=beatblockwiki；projectId=`prj_1fkZ3Qoetvl0RQYlm6Zz3db7IWt9`；orgId=`team_Mwrd2QP7hPgKN6pawiY5tOCm`（CLI 提示缺 VERCEL_PROJECT_ID/OIDC 警告但关联文件已正确生成） |
| 8 | `./deploy-wiki-site.sh beatblockwiki`（NODE_OPTIONS DNS patch）首次 | 0 | 0/0b/0d 通过；新部署 `https://beatblockwiki-qa2ejqhgm-zhaoq0103s-projects.vercel.app`；生产域名 HTTP 200；alias inspect 3 次返回空（已知现象，已内容级复验） |
| 9 | 内容修订后再次 `pnpm build` + `./deploy-wiki-site.sh beatblockwiki` | 0 | 新部署 `https://beatblockwiki-8ptdig188-zhaoq0103s-projects.vercel.app`；生产域名 HTTP 200；`logs/deploy-log.jsonl` 追加 ok 记录 |
| 10 | `node scripts/seo-check.mjs --site beatblockwiki --live --report logs/seo-fix-beatblockwiki.md` | 0 | ERROR 0 / WARN 10（L-TITLE-LEN×4、L-CANONICAL×4、S-CANONICAL-STATIC×1、L-DESC-LEN×1；均 WARN，canonical/长度不追） |
| 11 | `node scripts/check-ad-slots.mjs beatblockwiki` | 1 | ❌ 仅因 zones 为空（zone global/SocialBar 无广告 ID、zone guide/NativeBanner 无广告 ID）。按任务 MUST NOT 未改 `lib/adsterra-zones.ts`；待人工飞书填广告位后 20:00 回填 |
| 12 | `node scripts/check-ad-slots.mjs beatblockwiki --live` | 1 | 同 #11（静态 zones 空，未进入 live 抓取）；待人工填飞书广告位后复验 |

### 线上验证证据（2026-12-16）

- `dig @1.1.1.1 +short beatblockwiki.vercel.app A` → 多次解析到 `64.29.17.3` / `64.29.17.195` / `64.29.17.67` / `216.198.79.195` / `216.198.79.67`；使用 `curl --resolve beatblockwiki.vercel.app:443:<IP>` 复验均返回同一内容
- 8 篇 guide 均 **HTTP 200 / H1=1 / canonical=1**，线上 title 正确：
  - `/guides/release-date-platforms` → `Beatblock Release Date, Price, Platforms and PC Specs · Beatblock Wiki`
  - `/guides/beginner-guide` → `Beatblock Beginner Guide: How to Play, Tips and Controls · Beatblock Wiki`
  - `/guides/atoms-songs-marathon` → `Beatblock Songs, Atoms, Levels and Marathon Guide · Beatblock Wiki`
  - `/guides/achievements-guide` → `Beatblock Achievements Guide: All 41 Steam Achievements · Beatblock Wiki`
  - `/guides/level-editor-guide` → `Beatblock Level Editor Guide: Charting and Editor Tools · Beatblock Wiki`
  - `/guides/workshop-custom-levels` → `Beatblock Workshop and Custom Levels Guide · Beatblock Wiki`
  - `/guides/multiplayer-coop` → `Beatblock Multiplayer and Co-op: Single-Player Only · Beatblock Wiki`
  - `/guides/demo-free-versions` → `Beatblock Demo, Mobile, Browser and Free Versions Explained · Beatblock Wiki`
- `/`、`/faq`、`/tier-list`、`/guides`、`/sitemap.xml`、`/robots.txt`、`/google12f8715471cef7b7.html` 均 HTTP 200；`/` `/faq` `/tier-list` `/guides` H1=1
- 内容级抽检（第二次部署后）：`/` 含 "When did Beatblock release on Steam?" / "41 Steam Achievements"；`/faq` 含 FAQ 文本与 "41 Steam Achievements"；`/tier-list` 含 "Atom Map Difficulty" / "Editorial ranking"；`/guides/achievements-guide` 含新首段 "Most ask for an S rank on a named song or an atom"；`/guides/workshop-custom-levels` 含 "how to judge custom levels"
- 首页 HTML 含 GA4 `G-8VZSB35T8V`；robots.txt `Allow: /` + `Sitemap: https://beatblockwiki.vercel.app/sitemap.xml`
- sitemap：16 个 `<url>` / `<loc>`，含全部 8 个 guide slug（+ `/` `/guides` `/faq` `/tier-list` `/about` `/privacy` `/terms` `/contact`）
- `/ads.txt` 未检查（模板未内置，与近期新站一致；AdSense 暂停、Adsterra 用 zones 脚本）

## 日志路径

- QA 报告：`logs/qa-build-beatblockwiki-2026-12-16.md`
- 建站记录：`logs/build-beatblockwiki-2026-12-16.md`
- SEO 修复清单（自动生成，WARN 项）：`logs/seo-fix-beatblockwiki.md`
- 部署日志：`logs/deploy-log.jsonl`（deploy-wiki-site.sh 追加 ok 记录）

## 遗留问题 / 待人工项

1. **广告位待人工填飞书**：`lib/adsterra-zones.ts` 保持模板空值（按红线不手改）；主 Agent/人工在飞书「站点台账(人工)」填该站 `global` + `guide` 广告位代码后，20:00 `sync-ledger-manual.mjs` 自动回填并部署；之后复跑 `node scripts/check-ad-slots.mjs beatblockwiki --live` 复验 exit 0。当前 `check-ad-slots` exit 1 仅因空 zone ID，非渲染层缺陷。
2. **SEO WARN 不追**：静态页 title/description 长度与 canonical 为模板层既有口径（2026-10-29 决定 canonical 与长度暂不处理）。
3. **图标待换**：`public/icon.png` 仍是模板图（本任务未替换官方图标素材）。
4. **GSC 提交**：GSC 验证文件已部署 HTTP 200；属性创建/sitemap 提交按 GSC 自动化流程（`gsc-submit-sitemaps.mjs` 每日定时）处理，本轮未操作。
5. **生命周期定档**：daily-scan 判 `未定`（绿灯 1：创意工坊；其余未核），待主 Agent 人工复核后定长期/周期候选。
6. **无 git 提交**：按任务 MUST NOT 未执行 git add/commit/push，工作区新增/修改文件待主 Agent 统一提交：`beatblockwiki/`、`keyword-results/beatblock-matrix.md`、`keyword-results/beatblock-sources.md`、`logs/qa-build-beatblockwiki-2026-12-16.md`、`logs/build-beatblockwiki-2026-12-16.md`、`logs/seo-fix-beatblockwiki.md`、`logs/deploy-log.jsonl`、`dashboard/lib/sites.ts`、`.agent/ga4-ids.json`（由 new-site/GA4 脚本写入）及飞书台账行。
