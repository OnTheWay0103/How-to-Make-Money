# 建站记录 — tyrwiki（BUILD-2026-12-16-tyrwiki）

- 任务编号：BUILD-2026-12-16-tyrwiki
- 材料版本：2026-12-16 21:00 轮 daily-scan 队列 #1（appid 2445260，B 池 EA in-ea，D+104，4,291 评测，独立词 280 / 攻略型词 69，P_probe=0，主 Agent SERP 复核 P=1，P<3 可建）
- 词库报告：`keyword-results/tyr.md`（只读，未改、未重采）
- 站点目录：`tyrwiki/`
- 域名：`https://tyrwiki.vercel.app`
- 形态：`--no-codes`（F2P，无游戏内兑换码；codes 词为撞名，不建 codes 页）
- 生命周期判断：脚本判 **长期候选**（绿灯：多人/合作/在线 PvP、近 90 天更新 5 天前、模拟/经营/沙盒；红灯 0；未核 2 项）→ 主 Agent 人工判：每车独立科技树 + 弹药/组件槽 + 基石科技 + 20+ 坦克 = Build 深度明确 → **长期候选**（首批 9 篇；D+30 扩到 15–20 页，之后每版本/月补 1–2 页）

## 前置（本轮执行）

- `node scripts/serp-verdict.mjs --set tyr --p 1 --name "Tyr" --note "..."`：SERP tyrhq.com 专属站（薄/厚未确认，按 0.5~1 计）；tposegaming/grindnstrat/ggguides/gameplay.tips/destructoid 为通用站单篇不计；无 Fextralife/Game8/Fandom 专属 hub → P=max(0,1)=1<3
- 同轮队列另两候选被闸门 3 排除并落盘：`sandcastle`（撞名：Blackpool 水上乐园 / Daymare 1994 Sandcastle / Sandcastle Builder / Jellycat 等；真正指向本作约 20 词、攻略型 ~2–5 < 15）、`gearsmith`（撞名：MTN 自行车/服饰品牌、MTG 卡牌 Gearsmith Prodigy/Guardian；指向本作 0–1 词）。`logs/gate3-rejects.json` + `logs/serp-verdicts.json` 已写回，后续轮次不再进队列。
- `node scripts/new-site.mjs --slug tyr --name "Tyr" --developer "Stoke Games" --publisher "Stoke Games" --release-date 2026-09-02 --steam-id 2445260 --domain tyrwiki.vercel.app --no-codes --description "..."` exit 0，生成 `tyrwiki/`
- GA4 自动建属性成功：measurementId **`G-5PMJ8DBHND`** / propertyId **`570378487`**；`lib/seo-config.ts` 已写入；`dashboard/lib/sites.ts` 新增 Tyr Wiki；飞书「站点台账(人工)2026-12」已补 `tyrwiki` 行（站点 + GA4 两列）
- `node scripts/check-dashboard-registry.mjs --site tyrwiki` → exit 0
- `--no-codes` 警告 `lib/metadata.ts` 未见 codes 文案 → 手工核查并删除 `"Tyr codes"` 关键词（原模板为单行无尾逗号形态导致正则未匹配）；未手改 `lib/seo-config.ts` / `lib/adsterra-zones.ts`

## 本轮产出

### 1. 页面矩阵与素材

| 文件 | 说明 |
|---|---|
| `keyword-results/tyr-matrix.md` | 5 个 MECE 分组（发售/版本、入门、坦克图鉴、战斗机制、构筑与排位）、P0 8 篇 + P1 1 篇、模板路由 `/tier-list`（坦克分级）与 `/faq` 填实方案、未建页型记录、撞名辨别 |
| `keyword-results/tyr-sources.md` | 官方 O1–O5（Steam 商店页/API、Steam News 52 条公告逐条时间线、DLC 4812130、Steam Deck 兼容 API、商店页评测摘要）+ 社区 B1–B5（TyrHQ、Destructoid、tposegaming、Steam 讨论区、tyrstats）+ 事实缺口 10 条 |

### 2. 9 篇攻略（`tyrwiki/content/guides/`）

字数按 lint 口径；每篇 1 个 markdown H1、title 40–60、description 140–160、首段 40–60 词、related 块状数组、sources 块状数组且 ≥1 Official；每篇 ≥1 个 ≥5 数据行有列头数据表。

| # | slug | 页型 | 词数 | 非文字元素（数据表） | title 字符 | desc 字符 |
|---|---|---|---:|---|---:|---:|
| 1 | release-date-platforms | faq | 1,358 | Quick Facts / Founder's Pack / 系统需求 等 4 表 | 54 | 158 |
| 2 | updates-patch-notes | faq | 1,416 | EA 里程碑 / 补丁时间线 2 表（12+ 行） | 55 | 155 |
| 3 | beginner-guide | beginner | 1,332 | 进度系统 / 常见错误 2 表（7+5 行） | 59 | 147 |
| 4 | tanks-list | boss-or-mechanic | 1,218 | 核心阵容 16 台 / Alpha 4 台 / 社区能力映射 3 表 | 55 | 149 |
| 5 | armor-penetration-guide | boss-or-mechanic | 1,231 | 护甲区 / overmatch / 穿深改动 / 弱点 4 表 | 57 | 154 |
| 6 | spotting-camouflage-guide | boss-or-mechanic | 1,237 | 10-22 伪装改动 / 四种情境 2 表 | 60 | 160 |
| 7 | builds-shells-components-guide | boss-or-mechanic | 1,201 | 弹药 / 组件（14 行）/ 基石科技 3 表 | 54 | 159 |
| 8 | ranked-multiplayer-guide | faq | 1,283 | 模式 / 赛季奖励 2 表 | 59 | 158 |
| 9 | ikarus-guide | boss-or-mechanic (P1) | 1,220 | 官方平衡时间线 6 行表 | 53 | 160 |
|  | **合计** |  | **11,496** | 每篇 ≥1 个 ≥5 数据行表；无图片（无竞品截图/AI 假图） |  |  |

全部 9 篇 ≥1,200 词，总词数 11,496（≥8,000）。

### 3. 模板路由与首页填实

- `tyrwiki/app/faq/page.tsx`：14 条事实问答（发售 / F2P / Founder's Pack / pay-to-win / 平台 / 配置 / Steam Deck / codes / 坦克数 / 多人 / ranked / 语言 / Ignite / 评测），JSON-LD FAQPage，metadata title/description 更新，附 Read More 内链与 Sources
- `tyrwiki/app/tier-list/page.tsx`：`PRIORITY_TIERS` 4 层（S: Ikarus/Ark/Atlas；A: Alecto/Kestrel/Arbalest/Tempest/Valor/Fortis/Ranger；B: Phantom/Rook/Maul/Helio/Parallax/Tricera；Alpha: Seeker/Terrapin/Fuse/Pyre）+ 10 行 Tank Comparison Table + Sources（Destructoid / Steam News / Steam store）+ 12-17 变更说明
- `tyrwiki/app/page.tsx`：`FAQ_ITEMS` 6 条；`QUICK_LINKS` 改为 beginner / builds / FAQ 专属文案
- `tyrwiki/content/home-content.md`：站名/描述/9 篇指南链接 + 事实摘要
- `tyrwiki/lib/metadata.ts`：移除 `"Tyr codes"`，关键词改为 Tyr tank list / Tyr armor guide / Tyr components 等
- `tyrwiki/components/Header.tsx`：nav 标签 `Upgrade Priority` → `Tier List`
- `tyrwiki/lib/schema.ts`：new-site 已写入 Stoke Games / 2026-09-02 / appid 2445260 / Windows 平台；未改 `lib/adsterra-zones.ts`（保持空，等人工飞书台账）；未改 `lib/seo-config.ts`（GA4 由 new-site 写入）

## 核验发现（与简报/扫描前提对照）

- 扫描简报「Tyr，appid 2445260，B 池 in-ea，2026-09-02，4,291 评测，独立词 280 / 攻略型 69，P_probe=0」——与 Steam appdetails/API 一致；商店页 HTML 显示 **4,292 条 Very Positive**。
- 价格：F2P（`is_free: true`）；唯一 DLC 4812130 = **Tyr Founder's Pack $14.99**（3,000 Gold + Founder 称号 + Golden Founder 吊饰；100 Gold = $1；EA 期间临时）。
- 平台：**仅 Windows**；Steam Deck `resolved_category: 2` Playable，4 条兼容提示。
- 语言：English（full audio）+ German + French + Polish + Portuguese-Brazil + Russian + Spanish-LatAm；其中 5 种在 12/03 补丁加入。
- 配置：最低 Win10/11 64-bit、i7-8700K/Ryzen 5 5600X、8 GB、GTX 1070/RX 580、DX12、宽带、4 GB；推荐 16 GB + RTX 2060/RX 5600 XT。
- 评测：Very Positive，4,292 条（2026-12-16 商店页 HTML）；API 不返回精确好评率 → 页面只写评级与条数。
- 坦克名录（官方公告逐条核实）：核心 16（Alecto、Arbalest、Ark、Atlas、Fortis、Helio、Ikarus、Kestrel、Maul、Parallax（原 Deadeye）、Phantom、Ranger、Rook、Tempest、Valor、Tricera）+ Alpha 3（Seeker、Terrapin、Fuse）+ 12-17 Pyre（Alpha）/ Fuse 转正。官方无总数表 → 页面明示「截至 2026-12-16 官方公告可核实」口径；社区指南称 18 台已注明口径不同。
- 12-17 The Ignite Update（12/10 公告）：Expanse 地图、Pyre、Salute Banners、Fuse 转正、新 Ranked 赛季、节日活动；之后 2027-01 月中平衡补丁。具体数值未公布 → 不猜测，标上线后以 patch notes 为准。
- 撞名：`tyr shoes/cxt/share price/asx/cup codes roblox/god of war/smite/wow/band/dnd` 等非本作；`tyr cup codes roblox`、`tyr shoes discount code` 在 FAQ / release 页明确辨别；不建 codes 页。
- `--no-codes` 后全站 `codes` 仅 FAQ 两条「does Tyr have codes/cheats」事实问答（说明无兑换码）。

## 验证命令与结果

| # | 命令 | exit | 结论 |
|---|---|---:|---|
| 1 | `node scripts/check-site-residue.mjs tyrwiki` | 0 | ✓ 无模板残留 |
| 2 | `node scripts/lint-guides.mjs tyrwiki` | 0 | 9 篇全部通过（0 ERROR / 0 WARN） |
| 3 | `node scripts/seo-check.mjs --site tyrwiki`（本地） | 0 | ERROR 0 / WARN 1（S-CANONICAL-STATIC 既定项） |
| 4 | `node scripts/keyword-coverage.mjs --slug tyr --check` | 0 | P0 8/8 100%，P1 1/1 100% |
| 5 | `cd tyrwiki && pnpm install && pnpm build` | 0 | ✓ Compiled successfully；22/22 静态页；9 篇 guide SSG 全部生成 |
| 6 | `node scripts/check-dashboard-registry.mjs --site tyrwiki` | 0 | ✓ 已在 dashboard 注册 |
| 7 | `NODE_OPTIONS=--require /tmp/vercel-dns-patch.cjs ./deploy-wiki-site.sh tyrwiki` | 0 | ✅ 新部署 `tyrwiki-6bforn0dt`；线上 HTTP 200（首次无 preload 时 `vercel deploy` 报 `fetch failed`，按已知 DNS 绕行解决；`vercel inspect` 3 次取不到 alias → 以线上内容级验证确认） |
| 8 | `node scripts/seo-check.mjs --site tyrwiki --live --report logs/seo-fix-tyrwiki.md` | 0 | ERROR 0 / WARN 10（静态页 title/desc 长度 + canonical，既定不处理项） |
| 9 | 线上 17 路由抽查（curl --resolve 64.29.17.3） | 0 | 17/17 HTTP 200、H1=1；sitemap 17 条；线上正文含 QA 修订 |
| 10 | `node scripts/check-ad-slots.mjs tyrwiki --live` | 1 | ❌ 预期：两 zone 空（新站，等飞书人工台账回填） |
| 11 | `node scripts/check-uncommitted-content.mjs` | 0 | 提交后复验 |

## 待人工处理（新站缺口，唯一入口=飞书「站点台账(人工)2026-12」）

- [ ] `tyrwiki`：填 `global` / `guide` 两广告位代码（当前 `check-ad-slots --live` 仅因 zone 为空失败；20:00 `sync-ledger-manual` 自动回填并部署）
- [ ] `tyrwiki`：在 Search Console 建属性并验证（GSC 验证文件 `public/google12f8715471cef7b7.html` 已就位）；验证后 `gsc-submit-sitemaps.mjs` 自动提交 sitemap
