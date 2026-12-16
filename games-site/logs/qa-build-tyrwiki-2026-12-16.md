# QA Report — 2026-12-16 — tyrwiki（新建，BUILD-TYR-2026-12-16）

> 模式：**quick**（本轮新建 9 篇 + `/faq` + `/tier-list` + 首页/元数据/信任页 + 基建）。站点：`tyrwiki`（Tyr，Stoke Games，Steam appid 2445260，2026-09-02 EA，F2P）。
> 结论：**PASS（0 🔴 阻断 / 4 🟡 警告 / 全部非阻断）**。

## 1. 虚构检测（9/9 篇对照 `keyword-results/tyr-sources.md` O1–O6）

| # | 文件 | 抽查对象 | 对照源 | 结果 |
|---|---|---|---|---|
| 1 | release-date-platforms.md | 2026-09-02 EA、F2P、$14.99 Founder's Pack（3,000 Gold / 称号 / 吊饰）、Windows 10/11 64-bit + i7-8700K/Ryzen 5 5600X + 8GB + GTX 1070/RX 580、推荐 16GB + RTX 2060/RX 5600 XT、Steam Deck Playable 4 条提示、6 语言（英文完整音频）、4,292 评测 Very Positive、EA 约 12 个月 | O1、O2（08-27 / 09-02 / 09-10）、O3、O4、O5 | ✅ 一致；1.0 日期 / 主机版标 [Unconfirmed] |
| 2 | updates-patch-notes.md | playtest 窗口、09-24 Core/8 人 squad/Discord 可选、10-22 黄色护甲 25%、灌木 50→40%、4s→8s、开火伪装公式、11-19 Terrapin/Map Influence/garage rating、12-03 平衡与 5 语言、12-17 Ignite（Expanse/Pyre/Fuse 转正/Salute Banners/新赛季/节日活动） | O2（09-04→12-10 各公告） | ✅ 一致；引擎/12-17 具体数值标 [Unconfirmed] |
| 3 | beginner-guide.md | "Don't hold W"、非对称视野、blink/sonar/ram 例子、T/ V 键 ping、8 人 squad、Ranked 需 2 台 20 级、Alpha 不进 Ranked、Siphon/组件/击穿概念 | O1、O2（08-27 / 09-10 / 10-15 / 10-22 / 09-18） | ✅ 一致；具体键位全表标 [Unconfirmed] |
| 4 | tanks-list.md | 16 核心 + Alpha（Seeker/Terrapin/Fuse）+ Pyre（12-17）；逐台官方可核事实（Alecto 12-03 盾 40→22mm、甲 12→11mm、HP 1000→1050；Ark 冷却 7→14s、顶甲 70mm overmatch；Atlas 装填 13→14s、脸 85→83mm、俯角 -10；Parallax 原名 Deadeye、穿深 80→70mm；Valor 150%→160%；Tricera Smoke Wall/Densifier；Terrapin casemate 3 发装甲板；Pyre 火焰迫击炮/焦油减速/尾部油箱；Fuse 12-17 转正 XP/Silver） | O1、O2（07-30→12-10） | ✅ 一致；阶级/能力映射中官方未写的标 community-reported |
| 5 | ikarus-guide.md | Flight Form / Thrust mode、07-30 循环俯冲修正、08-13 glide drag、09-10 Aim 20→30% / Thrust 转向 +15% / Heal 20/40/60→25/50/75、10-08 Aim 30→40% / Shell Damage 1..5→2..10 | O2（07-30 / 08-13 / 09-10 / 10-08 / 10-22） | ✅ 一致；控制键位 / 完整能力描述标 [Unconfirmed]；Destructoid S 级标 community |
| 6 | armor-penetration-guide.md | 黄色护甲阈值 10%→25%、Seeker 履带 12→16mm、Ark 顶甲 70mm overmatch、Alecto 11mm 被 HE overmatch、Alecto 炮盾 40→22mm、Atlas 85→83mm、Rook 60→50mm、Helio 耳 65→45mm、Parallax 80→70mm、Densifier +16 HP、Adaptive Hardening 20→40s | O1、O2（08-13 / 09-10 / 10-08 / 10-15 / 10-22 / 11-09 / 11-19 / 12-03）、B1（标 community） | ✅ 一致；红/绿标签已注明为惯用简写，非官方术语；7 类模块 / 400m / 80% 标 community-reported |
| 7 | spotting-camouflage-guide.md | 非对称视野、灌木 50→40%、4s→8s、开火公式 (5+0.6C)→(15+0.4C)、上限在开火失伪装后生效、proxy range、Ark 冷却 7→14s、Tricera 烟墙、Pyre 火焰迫击炮、Expanse/Core 地图描述 | O1、O2（10-08 / 10-22 / 11-24 / 12-03）、B1（400m/80% 标 community） | ✅ 一致 |
| 8 | builds-shells-components-guide.md | 科技树+弹药/组件槽+基石科技；Siphon 20→18→15/45；Unstable Shells；Duplicator 只复制副弹、Fabricator 只造三级弹；Weakness Analyzer 1.0→0.5→1.0→1.5s + 6s CD；Densifier、Hull Bellows 75→85→95、Kinetic Absorber 1→1.5s、Redirector 10→12%、Overflow Shunt、Cascade Gate、Shell Charger 7.5→8.5、Relentless Adapter、Hot Chamber、Propagation Drive；Ranger Party Ramp / Regenerative Suspension 2→3、Fortis 地雷、Ikarus Flight Transform、Terrapin Shell Break 6→10、Alecto 3 级弹 6→3、Atlas 节点 | O1、O2（08-27 / 09-10 / 09-24 / 10-08 / 10-15 / 10-22 / 11-09 / 11-19 / 12-03） | ✅ 一致；未写未公布组件 |
| 9 | ranked-multiplayer-guide.md | 模式（Standard/Ranked Solo·Duos/Ranked Teams/Customs·Glade）、2 台 20 级 + 仅 20 级 + Alpha 排除、Ranked Teams 8 人（09-04）、Pre-Season 1 10-22、赛季约 2 个月、奖励表 50/50/50/100/250 Gold + 称号、MMR 10-22→11-09 回退 + duo 按高分者、Master 2200、Clan 20→50、Discord 可选、Map Influence 仅 Standard（Ranked 禁用中）、garage rating、12-12 锦标赛瑞士轮 + $2,500/$1,300/$700/$250/$250 + Swiss 每胜 25 Gold | O1（Multi-player/PvP/Online PvP）、O2（09-04 / 09-18 / 09-24 / 10-22 / 11-09 / 11-19 / 11-24 / 12-03 / 12-10） | ✅ 一致 |
| — | `/tier-list` 与 `/faq` | 4 层分级 + 10 行对照表；14 条 FAQ | O1–O5、B2（Destructoid） | ✅ 编辑分级已明确标注非官方胜率；FAQ 与正文口径一致 |

- **诚实标注**：全站 `[Unconfirmed]` 均英文；community-reported 来源明确写出（TyrHQ 400m/80% 上限、50–90mm 穿深区间、7 类模块、tposegaming 阶级与能力映射、Destructoid 榜单位置）；未把社区榜单写成官方数据，未编造 1.0 发售日、引擎、官方总坦克数、键位全表、胜率。
- **一致性**：发售日 2026-09-02 / F2P / $14.99 Founder's Pack / 4,292 评测 Very Positive / 6 语言 / Steam Deck Playable / 12-17 Ignite 全站一致；开发与发行 Stoke Games（footer/about/terms/schema 一致）；联系邮箱 zhaoq8278@gmail.com（footer/contact/privacy 一致）。
- **撞名处理**：codes 页不建；`tyr cup codes roblox` / `tyr shoes discount code` 等在 FAQ 与 release 页明确辨别；hero/God of War/Smite/WoW 等词不建页。

## 2. 格式与门禁

| 检查 | 结果 |
|---|---|
| `node scripts/lint-guides.mjs tyrwiki` | ✅ 9 篇 0 ERROR / 0 WARN |
| 字数（lint 口径） | 9 篇 1,201–1,416，合计 **11,496** 词（≥8,000；单页 ≥1,200） |
| title / description | title 53–60 字符、description 147–160 字符（全 9 篇在 40–60 / 140–160 区间） |
| H1 / 首段 / related / sources | 每篇 1 个 markdown H1；首段 40–60 词；related 块状数组；sources 块状数组 ≥3 条且 ≥1 Official |
| 非文字元素 | 每篇 ≥1 张 ≥5 数据行有列头数据表（FAQ/发布/更新/坦克/护甲/视野/构筑/排位/Ikarus 均满足）；`/tier-list` 10 行对照表；无竞品截图/AI 假图 |
| `node scripts/check-site-residue.mjs tyrwiki` | ✅ exit 0 无模板残留 |
| `node scripts/seo-check.mjs --site tyrwiki`（本地） | ✅ ERROR 0 / WARN 1（S-CANONICAL-STATIC 既定项） |
| `node scripts/keyword-coverage.mjs --slug tyr --check` | ✅ exit 0：P0 8/8 100%，P1 1/1 100% |
| `cd tyrwiki && pnpm install && pnpm build` | ✅ exit 0，22/22 静态页（9 篇 SSG + 8 路由） |
| `node scripts/check-dashboard-registry.mjs --site tyrwiki` | ✅ exit 0 |
| Vercel 部署 | CLI 首次 `fetch failed`（本机 api.vercel.com 解析问题）→ 用 `NODE_OPTIONS=--require /tmp/vercel-dns-patch.cjs ./deploy-wiki-site.sh tyrwiki` 部署成功（HTTP 200）；alias 由线上内容级验证确认已指到新部署 |
| `node scripts/seo-check.mjs --site tyrwiki --live` | ✅ exit 0（ERROR 0 / WARN 10：静态页 title/desc 长度与 canonical 既定不处理项） |
| 线上 17 路由抽查 | ✅ 全部 HTTP 200 且 H1=1；sitemap 17 条含 9 攻略 + 8 路由；线上正文含 QA 修订（"conventional shorthand"） |
| `node scripts/check-ad-slots.mjs tyrwiki --live` | ❌ 预期失败：`zone global/SocialBar 无广告 ID` / `zone guide/NativeBanner 无广告 ID` — 新站两 zone 为空，唯一入口为飞书「站点台账(人工)2026-12」人工回填（20:00 sync 自动注入并部署）；未手改 `lib/adsterra-zones.ts`；渲染层接线由模板提供（layout global + PageAdBanner） |

## 3. 🟡 警告（不阻断）

1. **Adsterra 两 zone 为空**（人工飞书台账任务；`check-ad-slots --live` 因此 exit 1）。
2. **GSC 属性未建**：验证文件 `public/google12f8715471cef7b7.html` 已在位且线上可访问；`gsc-submit-sitemaps.mjs` 本轮检查时提示 `GSC 里没有这个属性`，需人工在 Search Console 建属性并验证后由脚本自动提交 sitemap。
3. **静态页既有 WARN**：静态路由 title/description 长度与 canonical 缺口（含 `/faq` title 67 字符）— 2026-10-29 决定暂不处理。
4. **Ignite Update（12-17）数值未公布**：本轮只写官方已公布的更新内容，未猜测 patch notes 数值；12-17 后应回填。

## 4. 证据链

- 矩阵 `keyword-results/tyr-matrix.md`、源 `keyword-results/tyr-sources.md`、建站记录 `logs/build-tyrwiki-2026-12-16.md`
- GA4 `G-5PMJ8DBHND`（property `570378487`），`dashboard/lib/sites.ts` 已注册且线上验证通过；飞书人工台账已补 `tyrwiki` 行（站点 + GA4 两列）
- 部署日志 `logs/deploy-log.jsonl`（status ok）
