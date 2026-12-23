# QA Report — 2026-12-23 — mudandbloodwiki（新建，BUILD-2026-12-23-mudandbloodwiki）

> 模式：**quick**（本轮新建 8 篇 guide + `/faq` + `/tier-list` + 基建）。执行范围：residue 扫描 + 编造检查（8/8 篇对照官方与社区来源）+ 格式/字数/矩阵覆盖/基建。仅报告与记录，未修改站点内容（内容修正由建站协调员在本报告中标记并重跑门禁）。

## 执行摘要

- **结论：PASS（附人工待办；0 🔴 阻断 / 0 🟡 内容问题；基建待办 3 项）**
- 范围：1 站 `mudandbloodwiki`（Mud and Blood，appid 1391530，urbgames，Steam 1.0 2026-12-21），8 篇 guide + 2 路由页。
- 事实基准：`keyword-results/mudandblood-sources.md`（官方 O1–O5、社区 B1–B6，抓取日期 2026-12-23）。

## 1. Residue Scan

| 站点 | 攻略数 | 模板残留 | 状态 |
|---|---:|---|---|
| mudandbloodwiki | 8 | `node scripts/check-site-residue.mjs mudandbloodwiki` exit 0：无 `{{UPPER_SNAKE}}` 占位符、无模板源站身份、无他站游戏名/域名、无 Hugo shortcode | ✅ Clean |

补充：`grep -i "ca-pub"` 0 命中；无中文标记泄漏（英文站仅 `[Unconfirmed]` / `[Community]`）；`--no-codes` 后仍有 `lib/metadata.ts` 的 `"Mud and Blood codes"` 关键词（模板 strip 正则未匹配），已由协调员改为 `Mud and Blood controls` 并补 ribbon/mode 关键词；`app/about/page.tsx` 的「Reference」条目已改为 ribbon/achievement/unit-card 列表；`app/guides/page.tsx` description 已改为本站主题；`lib/metadata.ts` keywords 已去 codes、加 controls/ribbons/classic/campaign/trench/mazocore；无手改 `lib/seo-config.ts`、`lib/adsterra-zones.ts`、广告组件。

## 2. 内容量与写作规格

| # | slug | 页型 | 词数 | title 字符 | desc 字符 | H1 | 首段词 | 内链 | H2 问句/总 | sources(Official/总) | SVG | 表格行 |
|---|---|---|---:|---:|---:|---:|---:|---:|---:|---|---:|---:|
| 1 | beginner-guide | beginner | 1,600 | 53 | 153 | 1 | 52 | 10 | 9/9 | 3/5 | 1 | 35 |
| 2 | classic-mode-guide | boss-or-mechanic | 1,418 | 56 | 157 | 1 | 46 | 5 | 9/9 | 5/7 | 1 | 13 |
| 3 | campaign-guide | boss-or-mechanic | 1,567 | 54 | 156 | 1 | 53 | 5 | 9/9 | 4/7 | 1 | 26 |
| 4 | trench-mode-guide | boss-or-mechanic | 1,418 | 60 | 158 | 1 | 59 | 5 | 8/8 | 4/6 | 1 | 21 |
| 5 | mazocore-guide | boss-or-mechanic | 1,454 | 56 | 158 | 1 | 55 | 6 | 9/9 | 2/5 | 1 | 20 |
| 6 | best-squad-guide | tier-list | 1,284 | 51 | 153 | 1 | 47 | 5 | 8/8 | 3/6 | 1 | 37 |
| 7 | ribbons-and-medals-guide | boss-or-mechanic | 1,335 | 56 | 154 | 1 | 51 | 6 | 6/6 | 4/6 | 1 | 28 |
| 8 | release-date-platforms | faq | 1,306 | 56 | 157 | 1 | 46 | 5 | 11/11 | 3/5 | 1 | 38 |

- 合计 **11,382 词**（≥8,000）；单篇 1,284–1,600（全部 ≥1,200，且 ≤lint 1600 上限）；title 51–60、description 153–158、首段 46–59 词、H1=1；`related` 全部块状数组，5 条且指向存在 slug；每篇 sources ≥2 且 ≥1 Official。
- 页型覆盖：beginner ×1 + boss-or-mechanic ×5（Classic/Campaign/Trench/Mazocore/Ribbons）+ tier-list ×1（best-squad）+ faq ×1（release-date-platforms）+ 路由 `/faq`（15 条 FAQPage JSON-LD）与 `/tier-list`（4 层 PRIORITY_TIERS + Sources + Update Log，无空占位）；5 类中 4 类覆盖，因买断制无兑换码不建 codes 页（`--no-codes`）。
- 非文字元素：每篇 ≥1 张原创 SVG（`public/images/` 共 8 张：beginner-flow / classic-defense / campaign-map / trench-lines / mazocore-route / best-squad / ribbons-career / release-timeline，英文标注，带 `<title>/<desc>`，xmllint 全部通过）+ 数据表（13–38 行）；未使用竞品截图或 AI 生成假游戏画面。
- 矩阵覆盖：`node scripts/keyword-coverage.mjs --slug mudandblood --check` exit 0，P0 9/9 = 100%（8 guides + `/faq` 路由），矩阵外页面 0；P1 rows 2（enemies-boss-guide / series-and-mods-guide）为 D+30 候选，本轮未写。

## 3. 编造检测（8/8 全量核对）

对照 `keyword-results/mudandblood-sources.md` 的 O1–O5 / B1–B6，逐篇核对具名实体与精确数值：

| 文件 | 抽查对象（游戏特有名词/数字） | 对照源 | 结果 |
|---|---|---|---|
| beginner-guide.md | 四模式（Campaign/Classic/Mazocore/Trench）、F2/F9/I/Alt/Ctrl+1–6/Shift/F5、Defensive Position +1 aim / Hold Fast / cap +6、5 TP、Directives 每 50 波、Westpointer / Tactical Advantage、875 评测 86%、$12.99 | O1, O3(1.0, 0.4.7), B1, B2, B5 | ✅ 一致；Medic/Officer 与按键表社区部分已标 `[Community]` |
| classic-mode-guide.md | Classic Stats 六 tab / 最近 100 场、每 50 波 Directive、TP Surge & Mass Resolve 各 5 档、100/150 波二/三选一、Rush 模式、Tobruk/Pillbox/Naval Gun/Defensive Position 5 TP、Feldgendarmerie / Puma / Manor / bridges、Ocho 与 Indiana_Jones 100 波配置、wave 70 墙与 15000 公式（玩家说法）、V1 ~25 波 / sniper blitz ~42 波 | O1, O3(1.0, DDay, Summer Sale, No Mercy, Holidays), B5, B2 | ✅ 一致；玩家 anecdote 标 Community，公式标 player theory |
| campaign-guide.md | D-Day→Berlin、地图随队、Westpointer/Tactical Advantage、A Bridge Too Far / Vultures Nest / Battle of the Titans / Hardcore D-Day、German AI 重写（SS 激进 / Luftwaffe 防守）、Pionier / scoped G43 25%、Letters Home / Memorial、Magdeburg Corridor maps 300–319、Squad Files 22 stats、St-Lo Scout + suppression / 单列跃进 / 伤员后送 | O1, O3(1.0, DDay, Moongrave, 0.4.5), B1, B3, B5, B2 | ✅ 一致；class roster 与 St-Lo 技巧标 Community |
| trench-mode-guide.md | 五条战壕、Trench 5 + Break Through 10 人、Commander's Coins 上限 15、4 卡包 24 coins、每日 trade、Shift+左键 1 coin/星、Card Book、周五指挥官 12 卡、F5 重掷、Bruno Panther 15 TP + 无线电手、M7 Priest 15 TP / 105 mm / counter-battery、共享 suspended slot、0.4.8 军医 5 HP/tick | O1, O3(1.0, No Mercy, Trench update, 0.4.8, Holidays), B5, B1 | ✅ 一致；morale 技巧标 Community |
| mazocore-guide.md | 6 人、Hardcore D-Day、400+ 英里 / ~85 英里、每区 3 隐藏条件（情报纸/无线电兵）、32 分钟昼夜、rain 卡壳 / snow 士气、Take Charge / Ostruppen、1 人可胜 / 伤员回头救、90 秒自动存、Shift 3x 平移、M7 Priest field pickup、Squad Files 22 stats | O1, O3(1.0), B1, B3, B2 | ✅ 一致 |
| best-squad-guide.md | Tier S/A/B/C 角色、Engineer/Gunner/Medic/Officer、Scout/Sniper/Bazooka/Signaller/Sarge、Commando/Sapper/M7 Priest/M10/Churchill/Greyhound、Boys Rifle / PZB39 10 发 20% gas、M7 Priest 15 TP 105 mm、Churchill ~20 TP、T20 / 车辆评价 | O1, O3(1.0, DDay, No Mercy), B1, B2, B5 | ✅ 一致；明确声明无官方 tier list，社区评价标 Community |
| ribbons-and-medals-guide.md | Career 丝带进度、Remembrance（wave 100）/ Moongrave / Santa（max TP）/ Guerrilla Warfare / Discipline / Siege / Counterattack Commendation（Tobruk+R35 3 波内）、16 个 Steam 成就全部名称+条件+全球解锁率（69.1%→0.1%）、隐藏成就 Airborne Challenge 0.6%（Community）、86 条丝带说法（Community/Unconfirmed） | O3(1.0, Moongrave, Holidays, DDay, No Mercy), O4, B1, B6 | ✅ 一致；社区丝带条数/效果标 `[Community]`/`[Unconfirmed]` |
| release-date-platforms.md | 1.0 2026-12-21、EA 2021-11-30、$12.99 / £10.29 / €10.79 / ¥43（Community）、Windows only、English、单人、Family Sharing、875 评测 86%、Demo appid 1726680 与 0.4.8a、Min/Rec 配置、QuarterMaster 14 mods、3 人 co-op mod、无官方联机、无官方 cheat、系列 Recon/MnB2/MnB1 引用 | O1, O2, O3(1.0, Demo update, Moongrave), B1, B3 | ✅ 一致；Steam Deck / demo 是否 1.0 / 第三方 trainer 标 `[Unconfirmed]` |

- **诚实标注**：未确认项一律 `[Unconfirmed]`（Steam Deck、demo 是否已更到 1.0、第三方 trainer/cheat engine、完整 Steam 1.0 丝带清单、Mazocore 具体 battle condition 名称、部分冷却数值）；社区信息标 `[Community]` 或 "Community:"；隐藏成就条件与 86 条丝带说法标社区来源。
- **内部一致性**：developer/publisher 全站统一 `urbgames`（solo dev `urb` 在公告自称），版本统一 `1.0 (December 2026)`，价格 $12.99 / 评测 875 / 86% / 16 成就 / 4 模式 / 8 张 SVG 路径 / 8 个 slug 互链一致；无中英文混用（仅 FAQ 有 [Unconfirmed] 等英文标记）。
- **反向虚构检查**：未声称官方联机/co-op（明确 single-player + 社区 co-op mod）；未编造兑换码、DLC、版本号、武器数值、Boss 数值或玩家引述；「80 waves」「100 waves」等只引自 Steam Discussion 具名帖并标 Community。
- **协调员自检中修正的 4 处**（报告记录，已重跑门禁）：beginner 的 Medic/Officer 补 `[Community]` 归属；classic 的 "most players agree" 改为 "several players argue" 并保留具名帖说法；mazocore 的 5–6 人堆战壕警告归属由 GameKee 改为 WarpNav；release 的 "single-player by design" 归属改为 iGAMEMag（Community）+ Steam categories。

## 4. 基建检查

| 站点 | Lint | Residue | Build | SEO 本地 | SEO 线上 | Deploy | 线上 200/H1 | Dashboard | GA4 | GSC | Ad slots |
|---|---|---|---|---|---|---|---|---|---|---|---|
| mudandbloodwiki | ✅ 0 ERROR / 0 WARN（8 篇） | ✅ | ✅ 21/21 静态页 | ✅ ERROR 0 / WARN 1 | ✅ ERROR 0 / WARN 10（exit 0） | ✅ 3 次部署均 ok | 16/16 路由 + 8 SVG + icon + GSC 文件 | ✅ 本地注册 | ✅ property 571106152 / G-HTC3QL0R62 | 验证文件在线 200；属性待建 | ⚠️ exit 1（空 zone 预期） |

## 5. 🟡 警告 / 待人工

1. **广告位（人工）**：`node scripts/check-ad-slots.mjs mudandbloodwiki --live` exit 1 —— `zone global/SocialBar 无广告 ID`、`zone guide/NativeBanner 无广告 ID`。预期：新站 zones 为空，待飞书「站点台账(人工)2026-12」填两列后 20:00 回填并重部署；未手改 `lib/adsterra-zones.ts`。
2. **Dashboard 线上生效**：`dashboard/lib/sites.ts` 已本地注册；需主 Agent commit + push，dashboard 部署后 `/api/traffic` 才显示新站（`check-new-sites` 报「看板本地已注册但线上未生效」）。
3. **GSC**：模板验证文件 `public/google12f8715471cef7b7.html` 在线 200；GSC 账号尚未建立/验证该站属性，待人工/主 Agent 按 profile 7 流程处理，随后 `gsc-submit-sitemaps.mjs` 自动提交 sitemap。
4. **SEO WARN（按 2026-10-29 决定不处理）**：静态页 canonical（S-CANONICAL-STATIC + L-CANONICAL×4）、title 长度（L-TITLE-LEN×5 含模板追加站名）；`--live` exit 0，无 ERROR，无 S-PLACEHOLDER。tier-list description 初版 168 字符触发的 L-DESC-LEN×1 已改成 158 字符并重部署，WARN 由 11 降到 10。
5. **图标**：`public/icon.png` 仍为模板图标。
6. **部署**：`deploy-wiki-site.sh` 内 `vercel inspect` 3 次均打印「取不到生产别名」（与参考站同样现象），已手工 `vercel inspect` 复验 aliases 指向本次部署（最终 `mudandbloodwiki-rap6bpy7o-...`，● Ready），并逐页内容级验证通过；`deploy-log.jsonl` 三行 status ok。
7. **`--no-codes` 残留**：模板 strip 没清掉 `lib/metadata.ts` 的 `Mud and Blood codes`，已手工替换为本站主题关键词（`Mud and Blood controls` 等）；建议主 Agent 后续修 `new-site.mjs` 的 strip 正则。
8. **`check-new-sites.mjs --site mudandbloodwiki` exit 1**：仅因广告位缺 + 看板线上未生效（人工/主 Agent 待办），线上 200 / sitemap 16 / H1 1 / GA4 有 / GSC 有 / SEO 0 ERROR。
