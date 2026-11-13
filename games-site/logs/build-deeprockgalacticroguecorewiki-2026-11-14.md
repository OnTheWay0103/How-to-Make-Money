# 建站记录 — deeprockgalacticroguecorewiki（2026-11-14）

> 建站协调员交付记录。站点：Deep Rock Galactic: Rogue Core（Steam appid 2605790）。
> 目录：`deeprockgalacticroguecorewiki/` ｜ 域名：https://deeprockgalacticroguecorewiki.vercel.app
> 本文不提交（由主 Agent 验收后统一 commit）。

## 1. 建站排名与证据

来自 `logs/daily-scan-2026-11-14.md`：

| 项 | 值 |
|---|---|
| 队列排名 | **第 4**（当天建站队列共 5 个，产能闸取前 5） |
| 池 | B（EA 池，`in-ea`，已过 EA 状态判定） |
| 游戏 | Deep Rock Galactic: Rogue Core |
| appid | 2605790 |
| 发售 | 2026-05-20（建站当天 D+177） |
| 评测数 | 7,784 |
| 独立词 | 199 |
| 攻略型词 | 67（占比 32.8%） |
| 竞争 P | **2**（探测 `deeprockgalactic.wiki.gg` 的 `Rogue_Core:` 专页 + Mobalytics `gamebase/drg-rogue-core` 专属 hub；SERP 未再加厚站） |
| 判定 | **可建**（闸 1：独立词 ≥20 且攻略型 ≥15；闸 2：P<3；闸 3：可填 8 页且素材 ≥2 源含 ≥1 官方） |

同批更高排名（MW4 / Tyr / Phantom Blade Zero / Sandustry）分别因 P≥3、撞名、P≥3、P≥3 被跳过，故本轮实际只建此 1 站。

## 2. 矩阵摘要

文件：`keyword-results/deeprockgalacticroguecore-matrix.md`

- 分组 MECE：A 上手 / B 选职业 / C 单职业 build / D 武器与掉落 / E 元进度 / F Boss 与敌人 / G 联机 / H 购买前事实。
- 首批 P0：**8 篇攻略 + 2 个模板页（`/tier-list`、`/faq`）**，P0 词覆盖 100%。
- 页型覆盖（5 类中 4 类）：beginner（1）、boss-or-mechanic（4：三篇职业 build + 武器 + 进度 + Boss 实为 6 页，按内容归组）、tier-list（1）、faq（2：`/faq` + co-op 排障页）。**不建 codes 页**：游戏无 redeem codes，词表也无 codes 词。
- 明确的 P1（30 天内）：mods、settings、spotter build、retcon build、roadmap-updates、solo。
- 撞名防护：采集阶段已剔除 34 条原版 DRG（无 Rogue Core）词；正文统一声明 Rogue Core 是独立游戏，不继承原版 overclock / matrix core / promotion 体系。

## 3. 每页词数（正文，站内统计口径）

| 页面 | 词数 | 页型 | 目标词 |
|---|---:|---|---|
| `beginner-guide` | 1,434 | beginner | deep rock galactic rogue core beginner guide |
| `guardian-build-guide` | 1,388 | class build | deep rock galactic rogue core guardian guide |
| `falconer-build-guide` | 1,291 | class build | deep rock galactic rogue core best falconer build |
| `slicer-build-guide` | 1,201 | class build | deep rock galactic rogue core best slicer build |
| `weapons-guide` | 1,227 | weapons | deep rock galactic rogue core best weapons |
| `progression-guide` | 1,251 | progression | deep rock galactic rogue core progression |
| `gatekeeper-boss-guide` | 1,303 | boss | deep rock galactic rogue core boss guide |
| `co-op-multiplayer-guide` | 1,241 | faq / multiplayer | deep rock galactic rogue core multiplayer |
| **合计（8 篇）** | **10,336** | | 目标 ≥8,000 |

规格核验：每篇 title 41–51 字符、description 151–159 字符、H1=1、首段 57–59 词、正文 ≥1,200 词、`related:` 全部块状数组、内链 0 死链。

模板页：`/tier-list`（S Falconer/Retcon、A Guardian/Spotter、B Slicer，附 Sources and Basis）、`/faq`（10 条购买前问答，价格标为 KitGuru 媒体口径）、首页 FAQ（4 条）。

## 4. 来源表

文件：`keyword-results/deeprockgalacticroguecore-sources.md` — 共 **30 条**：Official 4 / Community 9 / Media 17，每条含 URL + 2026-11-14 抓取日期。

每页 frontmatter `sources` 均 ≥2 条且含 ≥1 官方：

| 页面 | 来源数 | 官方来源 |
|---|---:|---|
| beginner-guide | 4 | 官方站 / Steam 商店（partial） |
| guardian-build-guide | 4 | 官方站职业描述 |
| falconer-build-guide | 4 | 官方站职业描述 |
| slicer-build-guide | 4 | 官方站职业描述 |
| weapons-guide | 5 | 官方站（Workbench / 掉落机制） |
| progression-guide | 4 | 官方站 / FAQ（permanent progression） |
| gatekeeper-boss-guide | 4 | 官方站（任务以 boss 收尾） |
| co-op-multiplayer-guide | 4 | 官方站（1–4 player co-op） |

可达性记录：Steam 商店页与 API、Mobalytics 全文、Wikipedia 在本机网络不可达或被 403；相关条目标 `partial`，正文只使用搜索摘要能支持的内容，没有把摘要外的细节写成事实。

## 5. 建站结果

| 项 | 结果 |
|---|---|
| 脚手架 | `node scripts/new-site.mjs`（`--release-date 2026-05-20 --steam-id 2605790 --no-codes`），未复制任何在运营站 |
| 站目录 | `deeprockgalacticroguecorewiki/` |
| 域名 | https://deeprockgalacticroguecorewiki.vercel.app |
| GA4 | 脚本自动建 **G-GXH2B3J0RP**（seo-config 未手改） |
| Dashboard 注册 | `check-dashboard-registry.mjs --site deeprockgalacticroguecorewiki` → **exit 0** |
| GSC | 验证文件已随模板部署；属性待人工提交（人工台账列） |
| 依赖 | pnpm；`pnpm-lock.yaml` 已生成；未提交 `node_modules/` |
| 广告位 | `lib/adsterra-zones.ts` 保持空数组，**未手改**；待飞书人工台账两列回填 |
| Vercel 关联 | `.vercel/project.json`（projectName `deeprockgalacticroguecorewiki`） |

部署（当天共 3 次，均成功）：

1. 首次上线（8 篇 + 模板页）→ HTTP 200
2. 补 `weapons-guide` 来源 + 首段收口到 60 词内 → HTTP 200
3. 删除首页模板 TODO 注释 → HTTP 200

生产别名 `deeprockgalacticroguecorewiki.vercel.app` 在 `vercel inspect` 中三次取不到（脚本已标注「alias → 未知」）；**未把未知当已验证**，改用线上正文比对确认 alias 已指向最后一次部署（`beginner-guide` 首段为修改后的 "This guide covers the loop and your first runs."）。

## 6. 本地 + 线上 SEO

| 检查 | 命令 | 结果 |
|---|---|---|
| 本地 | `node scripts/seo-check.mjs --site deeprockgalacticroguecorewiki --report logs/seo-fix-deeprockgalacticroguecorewiki.md` | **exit 0**，ERROR 0 / WARN 1（`S-CANONICAL-STATIC`，已知缺口） |
| 线上 | `node scripts/seo-check.mjs --site deeprockgalacticroguecorewiki --live` | **exit 0**，ERROR 0 / WARN 10 |
| lint | `node scripts/lint-guides.mjs --site deeprockgalacticroguecorewiki` | 8 篇全部通过 |
| 残留 | `node scripts/check-site-residue.mjs --site deeprockgalacticroguecorewiki` | **exit 0**，无模板残留 |

线上 WARN 10 的构成（均为模板既有口径，2026-10-29 决定暂不处理）：
- `L-TITLE-LEN` ×4：`/`（35 字符，来自 SITE_CONFIG）、`/faq`（93）、`/tier-list`（88）、`/guides`（布局追加后缀导致）
- `L-CANONICAL` ×4 + `S-CANONICAL-STATIC` ×1：静态页无 canonical
- `L-DESC-LEN` ×1：首页 description 178 字符（来自 SITE_CONFIG，未手改）

线上页面核验（curl --resolve）：

| 路径 | HTTP | H1 |
|---|:--:|:--:|
| `/` | 200 | 1 |
| `/guides/beginner-guide` | 200 | 1 |
| `/guides/falconer-build-guide` | 200 | 1 |
| `/guides/weapons-guide` | 200 | 1 |
| `/guides/gatekeeper-boss-guide` | 200 | 1 |
| `/faq` | 200 | 1 |
| `/tier-list` | 200 | 1 |
| `/sitemap.xml` | 200 | —（含 16 条 URL：8 静态 + 8 攻略） |

GA4 线上命中 `G-GXH2B3J0RP`；全站 `ca-pub` 0 命中（AdSense 保持暂缓）。

## 7. 广告位状态

`node scripts/check-ad-slots.mjs --site deeprockgalacticroguecorewiki --live` → **exit 1**，输出：

```
❌ deeprockgalacticroguecorewiki
   zone global/SocialBar 无广告 ID
   zone guide/NativeBanner 无广告 ID
```

新站尚未填飞书「站点台账(人工)」的两个广告位列，属预期状态。**未修改 `lib/adsterra-zones.ts`，未手写广告代码**；待人工台账填好后由 20:00 回填脚本注入并部署。

## 8. QA 结论

QA quick：**✅ PASS (8/8) | 🟡 WARN (0) | 🔴 FAIL (0)**，报告已追加到 `logs/qa-report.md`（2026-11-14 deeprockgalacticroguecorewiki 段）。

三条 🟢 观察项：
1. 职业排名为社区榜单 + 编辑判断，来源互相冲突，页面已标 community-reported / patch-dependent。
2. 三个 Gatekeeper 血量只有单一社区来源，正文与 sources 均未写成事实。
3. 多个来源只能 partial 访问，已记录，正文未超出可支持范围。

无编造数值：所有装备/技能数值均标 community-reported；官方未公布的成本、掉率、Boss 血量一律不写。

## 9. Dashboard 注册复核

`node scripts/check-dashboard-registry.mjs --site deeprockgalacticroguecorewiki` → **exit 0**，输出「✓ deeprockgalacticroguecorewiki 已在 dashboard 注册」。

## 10. 未做 / 待办

- 未 commit、未 push（按要求由主 Agent 统一提交）。
- 未改动其他任何站点。
- 待人工：飞书人工台账填 GA4 两列（脚本已自动回填）、GSC 属性提交、两个广告位 ID。
- P1 页面（mods / settings / spotter / retcon / roadmap / solo）留待 D+30 后按 GSC 数据决定。
