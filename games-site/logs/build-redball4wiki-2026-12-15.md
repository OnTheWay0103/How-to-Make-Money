# 建站记录 — redball4wiki（BUILD-2026-12-15-redball4wiki）

- 任务编号：BUILD-2026-12-15-redball4wiki
- 材料版本：2026-12-15 21:00 轮 daily-scan 队列 #1（appid 5030470，C 池，141 评测，独立词 190 / 攻略型 62，P_eff=1）
- 词库报告：`keyword-results/redball4.md`（只读，未改、未重采）
- 站点目录：`redball4wiki/`
- 域名：`https://redball4wiki.vercel.app`
- 形态：`--no-codes`（买断制单机，无兑换码；不建 codes 页）
- 生命周期判断：**周期候选**（红灯：纯单机线性、无多人/工坊；绿灯：无）→ 首批 8 页吃峰值

## 前置（主 Agent 已跑）

- `node scripts/new-site.mjs --slug redball4 --name "Red Ball 4" --developer "Red Ball Games" --publisher "Red Ball Games" --release-date 2026-12-06 --steam-id 5030470 --no-codes --description "..."` 已生成站点
- GA4：`G-PP9NWV6NNX` / property `570021819`（`lib/seo-config.ts` 已写入；`components/GoogleAnalytics.tsx` 从 `SITE_CONFIG` 读取）
- Dashboard 已注册（`check-dashboard-registry --site redball4wiki` exit 0）
- 飞书台账已补行

## 本轮产出

### 1. 页面矩阵与素材

| 文件 | 说明 |
|---|---|
| `keyword-results/redball4-matrix.md` | 5 个 MECE 分组（发售/入门/流程/ Boss与成就/联机）、8 篇 P0、模板路由 `/tier-list` + `/faq` 填实方案、未建页型记录、词表覆盖检查、逐页词条依据 |
| `keyword-results/redball4-sources.md` | 官方源 O1–O6 / 社区源 B1–B5，逐条 URL + 抓取日期 2026-12-15 + 原文要点；分页素材；[Unconfirmed] 缺口清单 14 条 |

### 2. 8 篇攻略（`redball4wiki/content/guides/`）

字数按项目 lint 口径（正文英文词，去 URL/代码块）统计；每篇 1 个 markdown H1、title 40–60 字符、description 140–160 字符、related 块状数组、sources 三层至少 1 条 Official。

| # | slug | 页型 | 词数 | 非文字元素（≥5 行有列头表格数） | title 字符 | desc 字符 |
|---|---|---|---:|---|---:|---:|
| 1 | release-date-platforms | faq | 1,441 | 3 个表（Quick Facts 10 行 / 系统需求 6 行 / Steam 分类 10 行 + 等） | 54 | 148 |
| 2 | beginner-guide | beginner | 1,542 | 5 个表（操作/世界/敌人/前 9 关目标/奖牌等，共 38 行表格行） | 57 | 144 |
| 3 | boss-guide | boss-or-mechanic | 1,424 | 2 个表（5 Boss 总览 5 行 / Boss 成就 4 行 + 等） | 57 | 154 |
| 4 | walkthrough-guide | boss-or-mechanic | 1,594 | 5 个表（五世界 5 行 / Deep Forest 7 行 / Box Factory 9 行 / Lunar 6 行 / Mine Cave 7 行） | 54 | 148 |
| 5 | worlds-episodes | faq | 1,248 | 3 个表（五世界 5 行 / 版本识别 4 行 + 等） | 49 | 159 |
| 6 | achievements-guide | boss-or-mechanic | 1,516 | 2 个表（类别表 + 全 80 条成就表 80 行，含官方描述与全局解锁率） | 56 | 154 |
| 7 | gold-medals-time-attack | boss-or-mechanic | 1,284 | 3 个表（奖牌阈值/星里程碑/速度目标等） | 57 | 153 |
| 8 | multiplayer-coop | faq | 1,265 | 2 个表（Steam 分类逐项 14 行 / 总结 7 行） | 58 | 154 |
|  | **合计** |  | **11,314** | 每篇 ≥1 个 ≥5 行有列表格（非文字元素） |  |  |

全部 8 篇均 ≥1,200 词，总词数 11,314（≥8,000）。无图片（不含竞品截图/AI 假图）；非文字元素全部使用结构化数据表。

### 3. 模板路由与首页填实

- `redball4wiki/app/faq/page.tsx`：14 条事实问答（发售日/价格/平台/配置/多人/关卡成就/codes/Steam Deck/mods/Episode 6/版本差异/DLC更新/评测），JSON-LD FAQPage，metadata title 56 字符、description 154 字符；附 Sources 与 8 篇内链
- `redball4wiki/app/tier-list/page.tsx`：`PRIORITY_TIERS` 5 层（S Mine Cave/Boulder Cube → C Green Hills/Monocle Cube，editorial 难度分级 + 依据），World Comparison Table（5 行 + 列头），Sources 4 条（Official + Community），无 S-PLACEHOLDER
- `redball4wiki/app/page.tsx`：`FAQ_ITEMS` 6 条（官方事实、带内链），FEATURED_GUIDES 由 `content/guides` 自动取最近 6 篇（模板机制，未改）
- `redball4wiki/content/home-content.md`：站名/描述/8 篇指南链接 + 事实摘要
- `redball4wiki/lib/schema.ts`：Red Ball 4 / Red Ball Games / 2026-12-06 / Steam appid 5030470 URL 已由 new-site 正确写入，自查通过
- `redball4wiki/components/Header.tsx`：nav 标签 `Upgrade Priority` → `Tier List`（站名 Red Ball 4 Wiki 正确）；`components/Footer.tsx` 站名/版权/邮箱/Steam 链接正确
- `redball4wiki/lib/metadata.ts`：移除模板 keywords 里的 `Red Ball 4 codes`（本作 `--no-codes`，无 codes 页）
- 未改 `lib/adsterra-zones.ts`（保持空，等人工飞书台账）

## 核验发现：简报前提与官方源

- 简报「75 关、80 成就、Red Ball Games 自研自发、2026-12-06、$4.99、单人、无 Workshop/DLC 证据、全手柄、Steam Cloud、Steam Leaderboards」——全部与 Steam appdetails/商店页 HTML 一致。✅
- 补充发现 1：Steam API `platforms` 为 **windows: true + mac: true**（非仅 Windows），`mac_requirements` 给出 macOS 15 / Apple M1 or Intel Core M / 4 GB / 500 MB；已在 `release-date-platforms` 与 `/faq` 写入（Linux 为 false）。
- 补充发现 2：Steam 短描述写 "**more than 350 million downloads**"，开发商官网 rbdynamics.games 写 "**More than 150 million players**"，两官方口径不同——已并列记录（非单取其一）。
- 补充发现 3：Steam News API 2026-12-15 返回 **0 条**公告；无官方 patch notes / 更新日期，所有更新类问题标 `[Unconfirmed]`。
- 补充发现 4：Steam 商店页 141 条评测、97% 好评（Very Positive）；成就页 80 条全部 hidden=false；全局成就百分比 API 返回 80 条。
- 补充发现 5：官方社区 wiki 的 Boss 名（Monocle/Sumo/Mecha/Astro/Boulder Cube）、世界名（Green Hills 等）、奖牌阈值（33/66/100%）与旧分卷日期均只有社区来源，已在 sources 标 B 级 + 正文标 Community/[Unconfirmed]。
- 词表撞名/噪声：`red ball 4 roblox`、`red ball 4 pokemmo gameplay`、`red ball 4 topia gameplay`、`red ball 4 scratch` 等非本作 Steam 版内容，已在矩阵覆盖检查中记录；codes 词（cheat/source/html code）非兑换码，不建 codes 页。

## 验证命令与结果

| # | 命令 | exit | 结论 |
|---|---|---:|---|
| 1 | `node scripts/check-site-residue.mjs redball4wiki` | 0 | ✓ 无模板残留 |
| 2 | `node scripts/lint-guides.mjs redball4wiki` | 0 | 8 篇全部通过（0 ERROR / 0 WARN） |
| 3 | `node scripts/seo-check.mjs --site redball4wiki`（本地） | 0 | ERROR 0 / WARN 1（S-CANONICAL-STATIC 已知不追项） |
| 4 | `node scripts/check-ad-slots.mjs redball4wiki` | 1 | ❌ 仅因 zones 为空（zone global/SocialBar 无广告 ID、zone guide/NativeBanner 无广告 ID）。按任务 MUST NOT 未改 `lib/adsterra-zones.ts`；待人工飞书填广告位后 20:00 回填 |
| 5 | `cd redball4wiki && pnpm install && pnpm build` | 0 | ✓ Compiled successfully；21/21 静态页生成；8 篇 SSG + `/` `/faq` `/tier-list` `/guides` `/sitemap.xml` `/robots.txt` 等无 Error |
| 6 | `vercel link --yes --project redball4wiki`（NODE_OPTIONS DNS patch） | 0 | `.vercel/project.json` projectName=redball4wiki；projectId=prj_no108KJg5tbyK50Tye7qadv4yKuI |
| 7 | `./deploy-wiki-site.sh redball4wiki`（NODE_OPTIONS DNS patch） | 0 | 0/0b/0d 通过；新部署 `https://redball4wiki-2wwtij79u-zhaoq0103s-projects.vercel.app`；生产域名 HTTP 200；alias inspect 3 次返回空（已知现象，已内容级复验） |
| 8 | `node scripts/seo-check.mjs --site redball4wiki --live --report logs/seo-fix-redball4wiki.md` | 0 | ERROR 0 / WARN 12（L-TITLE-LEN×5、L-CANONICAL×4、L-DESC-LEN×2、S-CANONICAL-STATIC×1；均 WARN，canonical/长度不追） |
| 9 | `node scripts/check-dashboard-registry.mjs --site redball4wiki` | 0 | ✓ 已在 dashboard 注册 |
| 10 | `node scripts/check-ad-slots.mjs redball4wiki --live` | 1 | 同 #4（静态 zones 空，未进入 live 抓取）；待人工填飞书广告位后复验 |
| 11 | `node scripts/keyword-coverage.mjs --slug redball4 --check` | 0 | P0 8/8 覆盖率 100%（矩阵外页仅 `/faq` 路由） |

### 线上验证证据（2026-12-15）

- `dig @1.1.1.1 +short redball4wiki.vercel.app A` → `216.198.79.3`（早前一次解析 `64.29.17.195`，同一内容）
- 8 篇 guide 均 `curl --resolve redball4wiki.vercel.app:443:<IP> https://redball4wiki.vercel.app/guides/<slug>` → **HTTP 200 / H1=1 / canonical=1**，title 正确：
  - `/guides/release-date-platforms` → `Red Ball 4 Release Date, Price, Platforms and PC Specs · Red Ball 4 Wiki`
  - `/guides/beginner-guide` → `Red Ball 4 Beginner Guide: Controls, Tips and First Steps · Red Ball 4 Wiki`
  - `/guides/boss-guide` → `Red Ball 4 All Bosses: Names, Levels and How to Beat Them · Red Ball 4 Wiki`
  - `/guides/walkthrough-guide` → `Red Ball 4 Walkthrough: All 75 Levels, Worlds and Tips · Red Ball 4 Wiki`
  - `/guides/worlds-episodes` → `Red Ball 4 Worlds, Episodes and Volumes Explained · Red Ball 4 Wiki`
  - `/guides/gold-medals-time-attack` → `Red Ball 4 Gold Medals, Gold Clocks and Time Attack Guide · Red Ball 4 Wiki`
  - `/guides/achievements-guide` → `Red Ball 4 Achievements Guide: All 80 Steam Achievements · Red Ball 4 Wiki`
  - `/guides/multiplayer-coop` → `Red Ball 4 Multiplayer and Co-op: Single-Player Only Facts · Red Ball 4 Wiki`
- `/`、`/faq`、`/tier-list`、`/guides`、`/sitemap.xml`、`/robots.txt`、`/google12f8715471cef7b7.html` 均 HTTP 200；`/` `/faq` `/tier-list` H1=1
- 内容级抽检：`/` 含 "When did Red Ball 4 release on Steam?" / "75 handcrafted levels"；`/faq` 含 "Steam Deck verified" / "Does Red Ball 4 have codes or cheats" / "Episode 6 or Volume 7"；`/tier-list` 含 "Editorial ranking" / "World Comparison Table" / "Mine Cave / Boulder Cube"
- sitemap：16 个 `<url>`，含全部 8 个 guide slug（+ `/` `/guides` `/faq` `/tier-list` `/about` `/privacy` `/terms` `/contact`）
- `/ads.txt` → 404：模板未内置 ads.txt（stagetourwiki 等近期新站同样没有），非本任务缺陷；AdSense 已暂停、Adsterra 用 zones 脚本

## 日志路径

- QA 报告：`logs/qa-build-redball4wiki-2026-12-15.md`
- 建站记录：`logs/build-redball4wiki-2026-12-15.md`
- SEO 修复清单（自动生成，WARN 项）：`logs/seo-fix-redball4wiki.md`
- 部署日志：`logs/deploy-log.jsonl`（deploy-wiki-site.sh 追加 ok 记录）

## 遗留问题 / 待人工项

1. **广告位待人工填飞书**：`lib/adsterra-zones.ts` 保持模板空值（按红线不手改）；主 Agent/人工在飞书「站点台账(人工)」填该站 `global` + `guide` 广告位代码后，20:00 `sync-ledger-manual.mjs` 自动回填并部署；之后复跑 `node scripts/check-ad-slots.mjs redball4wiki --live` 复验 exit 0。当前 `check-ad-slots` exit 1 仅因空 zone ID，非渲染层缺陷。
2. **SEO WARN 不追**：静态页 title/description 长度与 canonical 为模板层既有口径（2026-10-29 决定 canonical 与长度暂不处理）。
3. **GSC 提交**：GSC 验证文件已部署 HTTP 200；属性创建/sitemap 提交按 GSC 自动化流程（`gsc-submit-sitemaps.mjs` 每日定时）处理，本轮未操作。
4. **无 git 提交**：按任务 MUST NOT 未执行 git add/commit/push，工作区新增文件待主 Agent 统一提交：`redball4wiki/`、`keyword-results/redball4-matrix.md`、`keyword-results/redball4-sources.md`、`logs/qa-build-redball4wiki-2026-12-15.md`、`logs/build-redball4wiki-2026-12-15.md`、`logs/seo-fix-redball4wiki.md`（另有并行任务 `gunsofeschaton*` 文件不属于本任务）。
