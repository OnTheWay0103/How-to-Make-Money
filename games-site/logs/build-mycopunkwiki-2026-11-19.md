# BUILD-2026-11-19-mycopunk — 建站交付报告

> 执行 Agent：建站协调员（BUILD-2026-11-19-mycopunk）
> 材料版本：2026-11-19 04:00 扫描队列 #1（C 池，P_eff=2）
> 站点：`mycopunkwiki` — https://mycopunkwiki.vercel.app
> 官网事实核对日：2026-11-19；当前补丁：**2.0.5**（Steam 公告 2026-11-09）

## 一、官方事实基线（已逐项核）

| 项 | 值 | 来源 |
|---|---|---|
| 名称 | Mycopunk | Steam appdetails |
| appid | 3247750 | Steam |
| 开发商 | Pigeons at Play | Steam |
| 发行商 | Devolver Digital | Steam / PS Store |
| 发售日 | 2026-10-20（1.0） | Steam `release_date` / PS Store `20/10/2026` |
| 价格 | Steam $14.99；PS5 $19.99（Deluxe $26.99） | Steam / PS Store |
| 平台 | PC（Steam，Windows）+ PS5 | Steam / PS Store |
| 类型 | Action / Indie；mission-based looter shooter | Steam |
| 联机 | 最多 4 人**在线**合作；无本地/分屏；无跨平台 | Steam categories / PS Store |
| 评测 | All Reviews 91% of 3,644（Very Positive）；Recent 86% of 846 | Steam 商店页 2026-11-19 |
| 成就 | Steam 48 个 | appdetails |
| DLC | 2 个（含 Supporter Pack） | appdetails |

**与派单简报的差异**：
1. 简报写「$14.99」——Steam 正确，但 PS5 版为 **$19.99**（Deluxe $26.99）。报告与站内按平台分别写，未把 Steam 价当全平台价。
2. 简报未提主机版——PlayStation Store 有官方 PS5 商品页（同日发售，PS Plus Extra 可玩）。按 Profile「Steam platforms 只描述 Steam 版本」的规则，站内 FAQ/Co-op 页写明 PC + PS5。
3. 简报「4 人 co-op」——正确，补充：**仅在线**，无本地合作。

## 二、页面清单（8 篇攻略 + 2 个静态内容页）

| # | slug | 页型 | 词数 | title | 目标词 |
|---|---|---|---:|---|---|
| 1 | beginner-guide | Beginner | 1,564 | Mycopunk Beginner Guide: First Hours and Early Upgrades | beginner guide / tips and tricks |
| 2 | characters-guide | Characters | 1,423 | Mycopunk Characters: All 5 Employees and Best Picks | best characters / all characters / best employee |
| 3 | weapons-guide | Weapons | 1,303 | Mycopunk Weapons List: Best Weapons and Elements | best weapons / all weapons / weapons list |
| 4 | upgrades-guide | Mechanics | 1,444 | Mycopunk Upgrades and Mods: Grid, Patterns, Infusion | mods / upgrades / best upgrades |
| 5 | builds-guide | Builds | 1,303 | Mycopunk Builds: Weapon, Grid and Team Compositions | builds / gun builds / meta builds |
| 6 | missions-guide | Missions | 1,356 | Mycopunk Missions and Modes: Ouroboros, Incursion, Threats | game modes / maps / secret mission |
| 7 | coop-guide | Multiplayer | 1,482 | Mycopunk Co-op Guide: 4 Players, Crossplay and Local Play | co op / local co op / crossplay |
| 8 | progression-guide | Progression | 1,295 | Mycopunk Progression Guide: Player Levels and Unlocks | leveling guide / best way to level up |
| 9 | `/faq` | FAQ | 10 条 Q&A | Mycopunk FAQ: Release Date, Price, Platforms & Co-op | release date / price / platforms / steam deck |
| 10 | `/tier-list` | Tier List | 4 层 × 5 雇员 | Mycopunk Tier List: Best Employees for a New Save | best character / tier list |

- **总词数：11,170**（8 篇正文；平均 1,396，最低 1,295，全部 ≥1,200）
- **页型分布：7 类**（Beginner / Characters / Weapons / Mechanics / Builds / Missions / Multiplayer / Progression + FAQ + Tier List）
- 每篇 title 40–60、description 140–160、正文 H1 恰好 1 个（frontmatter 渲染，lint + live 双验）
- `related` 全部块状数组；`sources` 每篇 3–5 条，均含 ≥1 Official

## 三、素材清单

`keyword-results/mycopunk-sources.md`，每页按关键词分节，URL + 抓取日期。官方源：

- Steam 商店页 + appdetails（3247750）
- Steam 官方公告：1.0 更新（1846651706696016）、1.0 and the Moon（1846651706688126）、Post-1.0 Roadmap（1847920302253354）、2.0.5（1848664643356900）、2.0.4（1847920302240090）、1.9 Enemy Update（1836506165550146）、Freeze & Fester（1841579228678901）、The Roadmap to 1.0（1839676055889174）、Myco-eve（1846651706693025）
- PlayStation Store 商品页 `UP3643-PPSA36332_00-0420289286760563`
- 官方站 https://www.mycopunkgame.com/（含 Employee Handbook PDF）
- Steam 成就页

社区源（正文标 `[Community]`）：bloxodes 雇员页、Steam 讨论、SteamDeckHQ、crossplay 核查页。**未使用** Google Suggest / 竞对正文 / 模型记忆作为事实来源。

## 四、门禁结果

| 门禁 | 命令 | 结果 |
|---|---|---|
| 模板残留 | `node scripts/check-site-residue.mjs mycopunkwiki` | ✅ exit 0 |
| Guide lint | `node scripts/lint-guides.mjs mycopunkwiki` | ✅ 8 篇全部通过 |
| 构建 | `pnpm install && pnpm build` | ✅ exit 0，21 页静态生成，无 Error |
| SEO（本地） | `node scripts/seo-check.mjs --site mycopunkwiki` | ✅ exit 0（ERROR 0 / WARN 1：已知静态 canonical 缺口） |
| SEO（线上） | `node scripts/seo-check.mjs --site mycopunkwiki --live --report logs/seo-fix-mycopunkwiki.md` | ✅ **exit 0**（ERROR 0 / WARN 11） |
| Dashboard 注册 | `node scripts/check-dashboard-registry.mjs --site mycopunkwiki` | ✅ 已注册 |

**线上 WARN 说明**（均按项目 2026-10-29 决定不阻塞、不处理）：静态页 canonical 缺口 4 条；title 长度 5 条（首页/`/guides`/`/faq`/`/tier-list`/首篇 guide，均为「源 title 合规 + 模板后缀叠加」导致）；`/guides` description 121 字符。攻略页 frontmatter 本身全部 40–60 / 140–160。

## 五、部署与线上验证

- 部署命令：`./deploy-wiki-site.sh mycopunkwiki`（**仅部署 1 次**）
- 新部署 URL：`https://mycopunkwiki-f0741g95q-zhaoq0103s-projects.vercel.app`
- 生产域名：`https://mycopunkwiki.vercel.app` → HTTP 200
- `vercel inspect` 3 次取不到 alias，脚本按规则显式告警；已按 **内容级验证** 补证（见下表）

| 路径 | HTTP | 线上 title | H1 数 |
|---|---|---|---|
| `/` | 200 | Mycopunk Wiki | 1 |
| `/guides/beginner-guide` | 200 | Mycopunk Beginner Guide: First Hours and Early Upgrades · Mycopunk Wiki | 1 |
| `/guides/characters-guide` | 200 | Mycopunk Characters: All 5 Employees and Best Picks · Mycopunk Wiki | 1 |
| `/guides/coop-guide` | 200 | Mycopunk Co-op Guide: 4 Players, Crossplay and Local Play · Mycopunk Wiki | 1 |
| `/tier-list` | 200 | Mycopunk Tier List: Best Employees for a New Save · Mycopunk Wiki | 1 |
| `/faq` | 200 | Mycopunk FAQ: Release Date, Price, Platforms & Co-op · Mycopunk Wiki | 1 |

验证方式：`dig +short @1.1.1.1 mycopunkwiki.vercel.app` → `64.29.17.195`，`curl --resolve mycopunkwiki.vercel.app:443:64.29.17.195`。

**部署后修正（未二次部署）**：部署完成后的引用日期复核发现两处公告日期写错——1.9 Enemy Update 实为 **2026-06-25**（原写 2026-09-25）、1.0 and the Moon 实为 **2026-10-18**（原写 2026-10-20）。已修正 6 篇 guide 的 `sources` 文本，并修正 characters-guide 中一处「if accurate → confirmed」的措辞矛盾，重新 build 通过；按「每站只部署一次」的约束**未二次部署**，线上 Sources/正文的这几处文字会在主 Agent 下一次部署该站时同步。正文事实与 URL 不受影响。

## 六、GA4 与 Dashboard

- GA4 属性：**565042742**；measurementId：**G-M7BZWLT4JL**（`new-site.mjs` 自动建，已写入 `lib/seo-config.ts`）
- 飞书「站点台账(人工)2026-11」：已补 `mycopunkwiki` 行（站点 + GA4 两列）
- Dashboard：已注册（`dashboard/lib/sites.ts`）

## 七、广告位

`node scripts/check-ad-slots.mjs mycopunkwiki --live` → **失败（预期）**：

```
❌ mycopunkwiki
   zone global/SocialBar 无广告 ID
   zone guide/NativeBanner 无广告 ID
```

原因：新站尚未在飞书「站点台账(人工)」填两个 Adsterra zone 代码，`lib/adsterra-zones.ts` 为空。
**未手改 zones 文件、未造 zone ID、未动广告代码**。20:00 `sync-ledger-manual.mjs` 回填后会部署并生效。

## 八、人工缺口清单

1. **Adsterra 两个广告位**：在飞书「站点台账(人工)2026-11」`mycopunkwiki` 行填 `global` / `guide` zone 代码 → 20:00 自动回填 + 部署。
2. **GSC**：在飞书人工表填 `GSC=是` 并提交 sitemap（`public/google*.html` 已随模板内置；属性需按 `gsc-auth.mjs --status` 对账）。
3. **站点图标**：`public/icon.png` 仍是模板图，需换 Mycopunk 图标（不影响门禁，影响 SERP/OG 观感）。
4. **`/faq` 与 guide 的 title 后缀叠加**：线上 WARN，项目口径暂不处理。
5. **STATS-游戏站点统计.md 未手改**：该文件由 `update-stats.mjs` 自动生成，留给主 Agent 统一跑。
6. **build-history.json 未手改**：同上，留给主 Agent 统一收口。

## 九、改动文件列表

新增/修改（全部在 `mycopunkwiki/` 与 `keyword-results/`）：

- `mycopunkwiki/`（整站，由 `scripts/new-site.mjs` 从 `templates/wiki-base` 生成）
  - `content/guides/beginner-guide.md`
  - `content/guides/characters-guide.md`
  - `content/guides/weapons-guide.md`
  - `content/guides/upgrades-guide.md`
  - `content/guides/builds-guide.md`
  - `content/guides/missions-guide.md`
  - `content/guides/coop-guide.md`
  - `content/guides/progression-guide.md`
  - `app/faq/page.tsx`（10 条问答 + metadata）
  - `app/page.tsx`（首页 FAQ_ITEMS 6 条）
  - `app/tier-list/page.tsx`（4 层雇员排序 + Sources）
  - `lib/seo-config.ts`（description 改为 157 字符；GA4 已由脚本写入）
  - `lib/schema.ts`（platform 增加 PlayStation 5；operatingSystem 增加 PS5）
  - `dashboard/lib/sites.ts`（脚本自动注册，站点外文件）
- `keyword-results/mycopunk-matrix.md`
- `keyword-results/mycopunk-sources.md`
- `logs/seo-fix-mycopunkwiki.md`（seo-check 生成）
- `logs/build-mycopunkwiki-2026-11-19.md`（本文件）
- `dashboard/lib/sites.ts`、`.agent/ga4-ids.json`、飞书人工表（脚本自动写入）

**未动**：其他站点目录、`lib/adsterra-zones.ts`、广告代码、`app/layout.tsx` 广告挂载、`CANDIDATE-POOL.md`、`discovery-*`、`selection-*`。
**未做**：git commit / push（交主 Agent）。
