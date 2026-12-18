# 建站记录 — winxclubmoonlightquestwiki（BUILD-2026-12-18-winxclubmoonlightquestwiki）

- 任务编号：BUILD-2026-12-18-winxclubmoonlightquestwiki
- 材料版本：2026-12-18 21:00 daily-scan 队列 #3（appid 5189950，C 池 released，2026-11-29/30 发售，D+18，531 评测，独立词 98 / 攻略型词 18，P_probe=1，主 Agent SERP 复核 P=max(1, 0.5)=1 < 3 可建）
- 词库报告：`keyword-results/winxclubmoonlightquest.md`（只读，未改、未重采）
- 站点目录：`winxclubmoonlightquestwiki/`
- 域名：`https://winxclubmoonlightquestwiki.vercel.app`
- 形态：`--no-codes`（$39.99 买断制，无兑换码；不建 codes 页；`story-walkthrough` / `/faq` 诚实回答无兑换码）
- 生命周期判断：脚本判 `未核`（appdetails 不可达）。主 Agent 人工补判：**长期候选**——多人/本地合作（Magic Challenge 1–4 人）、在营持续更新（发售 2 周 3 个补丁 1.0.3/1.0.4/1.0.5）、系列续作（Winx Club IP，11-30 公告明确后续章节以不同 Winx 为主角）。Build/职业/卡组深度：无深度构筑系统（「24 角色」含变体，社区口径约 14 名独特角色），按轻度动作冒险处理。评测是否集中首月：未核（无历史曲线）。

## 前置（本轮执行）

- `node scripts/new-site.mjs --slug winxclubmoonlightquest --name "Winx Club - Moonlight Quest" --developer "Balio Studio" --publisher "Balio Studio" --release-date 2026-11-29 --steam-id 5189950 --domain winxclubmoonlightquestwiki.vercel.app --no-codes --description "..."` → 生成站点
- GA4 自动建属性成功：measurementId **`G-YSGC69H4BE`** / propertyId **`570944780`**；`lib/seo-config.ts` 已写入；`dashboard/lib/sites.ts` 新增 Winx Club - Moonlight Quest Wiki；`.agent/ga4-ids.json` 更新；飞书「站点台账(人工)2026-12」已补 `winxclubmoonlightquestwiki` 行（站点 + GA4 两列）
- `node scripts/check-dashboard-registry.mjs --site winxclubmoonlightquestwiki` → exit 0（✓ 已在 dashboard 注册）
- `--no-codes` 警告 `lib/metadata.ts` 未找到 codes 文案 → 手工删除 `"Winx Club - Moonlight Quest codes"` 关键词；未手改 `lib/seo-config.ts` / `lib/adsterra-zones.ts`

## 核验发现：简报前提与官方源

- 简报「Winx Club - Moonlight Quest，appid 5189950，2026-11-29，D+18，531 评测，独立词 98 / 攻略型 18，P=1」——核心字段与 Steam 官方接口一致 ✅
- 补充发现 1：开发商=发行商 **Balio Studio**（自研自发；11-30 公告致谢 BALIO STUDIO 与 RAINBOW，IP 属 Rainbow）。
- 补充发现 2：**Steam IStoreBrowseService**（2026-12-18 抓取）返回 $39.99、531 评测 55% 好评 Mixed、steam_release_date 1795992930 = **2026-11-29 22:55 UTC**（官方公告/预告写 **11-30 全球发售**，同一时刻不同时区）、26 种语言、9 张截图、支持单机/多人/本地多人/分屏、Remote Play Together。
- 补充发现 3：**store.steampowered.com 的 appdetails 与商店页 HTML 当日全 IP 超时不可达**；改用官方 `api.steampowered.com` 的 ISteamNews 与 IStoreBrowseService（均 HTTP 200）。因此 PC 配置、实体版、Steam Deck 只能引用媒体转述并标 `[Unconfirmed]`。
- 补充发现 4：Steam News API 返回 **9 条官方公告**（2026-10-15 → 2026-12-14）：1.0.3（12-01）、1.0.4（12-04）、1.0.5（12-14），含大量 Boss/小游戏/任务修复细节；11-30 公告承认对话/动画/技术问题、Cardix DLC 可用性问题，并预告后续章节以不同 Winx 为主角。
- 补充发现 5：官方预告（11-28）确认 8 区域、70+ 任务、4 种模式、最多 4 人本地、24 名角色（含 Stella/Flora/Musa/Tecna/Aisha）；故事单人 Bloom。
- 补充发现 6：社区 trophy 表（PSNProfiles，经搜索摘要、站点返回 403 未直接抓到）列出主线顺序与 20+ 小游戏名/目标，文中标 Community-reported。
- 撞名/噪声：词库已剔 39 条 franchise 通用噪声（winx club ps5 / movie release date 等）；有效词 100% 锚定游戏全名；`codes` 3 条为谜题锁搜索词，无兑换码系统。

## 本轮产出

### 1. 页面矩阵与素材

| 文件 | 说明 |
|---|---|
| `keyword-results/winxclubmoonlightquest-matrix.md` | 8 个 MECE 分组（发售平台 / 入门 / 剧情谜题 / Boss / 角色 / 多人 / 小游戏 / 补丁）、8 篇 P0、`/tier-list` 编辑优先级页、`/faq` 10 条、未建页型记录 |
| `keyword-results/winxclubmoonlightquest-sources.md` | 官方源 O1–O6（Steam IStoreBrowseService、Steam News API 9 条、公告链接格式、官方口径、成就缺口）/ 社区媒体源 C1–C5（2UpSkill 配置、RedReactions 多人、发售覆盖、口碑、PSNProfiles）；事实缺口清单 11 项 |

### 2. 8 篇攻略（`winxclubmoonlightquestwiki/content/guides/`）

| # | slug | 页型 | 词数 | 非文字元素 | title 字符 | desc 字符 |
|---|---|---|---:|---|---:|---:|
| 1 | release-date-platforms | faq | 1,224 | 8 表（Quick Facts、价格、平台、PC 配置等） | 58 | 159 |
| 2 | beginner-guide | beginner | 1,441 | 5 表（控制、区域、优先级、错误等） | 57 | 152 |
| 3 | story-walkthrough | boss-or-mechanic | 1,225 | 4 表（主线顺序、谜题、blocker、页数来源） | 57 | 151 |
| 4 | bosses-and-trix-guide | boss-or-mechanic | 1,371 | 4 表（1.0.4 改动、系统、准备） | 58 | 151 |
| 5 | characters-guide | boss-or-mechanic | 1,324 | 6 表（角色、阵营、服装等） | 57 | 155 |
| 6 | multiplayer-coop | faq | 1,243 | 5 表（模式、平台人数、活动、排查） | 55 | 155 |
| 7 | minigames-and-challenges | boss-or-mechanic | 1,260 | 4 表（小游戏、控制、社区奖杯） | 58 | 156 |
| 8 | updates-patch-notes | faq | 1,374 | 2 表（时间线等） | 58 | 149 |
|  | **合计** |  | **10,462** | 每篇 ≥1 个 ≥5 行有列头数据表；无竞品截图、无 AI 假图 |  |  |

全部 8 篇 ≥1,200 词（最低 1,224），总词数 10,462（≥8,000）；每篇首段 47–57 词；每篇 ≥4 条站内攻略链接；每篇 sources 含 ≥1 Official 级来源（实测每篇 3–6 条，Official + Community/Media）。`/faq` 10 条（带来源口径）、`/tier-list` 5 层编辑优先级 + 7 行依据表。

### 3. 验证与部署

| # | 命令 | exit | 结论 |
|---|---|---:|---|
| 1 | `node scripts/check-site-residue.mjs winxclubmoonlightquestwiki` | 0 | ✓ 无模板残留 |
| 2 | `node scripts/lint-guides.mjs winxclubmoonlightquestwiki` | 0 | 8 篇全部通过（0 ERROR / 0 WARN） |
| 3 | `node scripts/seo-check.mjs --site winxclubmoonlightquestwiki`（本地） | 0 | ERROR 0 / WARN 1（S-CANONICAL-STATIC 已知不追项） |
| 4 | `node scripts/keyword-coverage.mjs --slug winxclubmoonlightquest --check` | 0 | P0 8/8 覆盖率 100% |
| 5 | `cd winxclubmoonlightquestwiki && pnpm install && pnpm build` | 0 | ✓ Compiled successfully；21/21 静态页生成；8 篇 guide SSG 全部生成 |
| 6 | `node scripts/check-dashboard-registry.mjs --site winxclubmoonlightquestwiki` | 0 | ✓ 已在 dashboard 注册 |
| 7 | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" vercel link --yes --project winxclubmoonlightquestwiki --scope team_Mwrd2QP7hPgKN6pawiY5tOCm` | 0 | `.vercel/project.json`：projectId=`prj_44ekUxOoZlEmUw5IMthHPVT5yx7n`，orgId=`team_Mwrd2QP7hPgKN6pawiY5tOCm` |
| 8 | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" ./deploy-wiki-site.sh winxclubmoonlightquestwiki` | 0 | 新部署 `https://winxclubmoonlightquestwiki-qc8vswzrm-zhaoq0103s-projects.vercel.app`；生产域名 HTTP 200；alias inspect 3 次返回空（已知现象，已内容级复验） |
| 9 | `node scripts/seo-check.mjs --site winxclubmoonlightquestwiki --live --report logs/seo-fix-winxclubmoonlightquestwiki.md` | 0 | ERROR 0 / WARN 10（L-TITLE-LEN×4、L-CANONICAL×4、S-CANONICAL-STATIC×1、L-DESC-LEN×1；均 WARN，canonical/长度不追） |
| 10 | `node scripts/check-ad-slots.mjs winxclubmoonlightquestwiki --live` | 1 | ❌ 仅因 zones 为空（zone global/SocialBar 无广告 ID、zone guide/NativeBanner 无广告 ID）。按红线未改 `lib/adsterra-zones.ts`；待人工飞书填广告位后 20:00 回填 |
| 11 | `node scripts/check-new-sites.mjs`（部署后可选复核） | — | 新站 GSC 验证文件 `public/google12f8715471cef7b7.html` 已内置 |

### 线上验证证据（2026-12-18，部署后）

- `dig @1.1.1.1 +short winxclubmoonlightquestwiki.vercel.app A` → `64.29.17.3`；`curl --resolve` 复验
- 13 个 URL（`/`、`/faq`、`/tier-list`、`/guides`、8 篇 `/guides/<slug>`）均 **HTTP 200 / H1=1 / 含 GA4 `G-YSGC69H4BE`**
- `sitemap.xml` 16 个 `<loc>`（8 引导页 + 8 核心页）；`robots.txt` `Allow: /` + Sitemap 指向正确
- 未注入 `ca-pub`（AdSense 暂缓）

### 待人工处理（本轮必须报给用户）

1. **Adsterra 广告位**：在飞书「站点台账(人工)2026-12」`winxclubmoonlightquestwiki` 行填 `global`（Social Bar 14）与 `guide`（Native Banner 21）两个代码，20:00 `sync-ledger-manual.mjs` 自动回填并部署；之后复跑 `node scripts/check-ad-slots.mjs winxclubmoonlightquestwiki --live` 复验 exit 0。
2. **GSC**：在 GSC 为 `winxclubmoonlightquestwiki.vercel.app` 建属性并验证（验证文件已在 `public/`）；`gsc-submit-sitemaps.mjs` 每日自动提交（验证后自动补提）。
3. 模板图标 `public/icon.png` 仍是模板图，可后换。

### 未手改红线

- `winxclubmoonlightquestwiki/lib/seo-config.ts`（仅 new-site/GA4 脚本写入）、`winxclubmoonlightquestwiki/lib/adsterra-zones.ts`：未手改
