# QA Report — 2026-12-23 — agameaboutdiggingaholetogetherwiki（新建，BUILD-2026-12-23-agameaboutdiggingaholetogetherwiki）

> 模式：**quick**（本轮新建 8 篇 guide + `/faq` + `/tier-list` + 基建）。执行范围：residue 扫描 + 编造检查（8/8 篇对照官方与社区来源）+ 格式/字数/矩阵覆盖/基建。仅报告与记录，未修改站点内容。

## 执行摘要

- **结论：PASS（附人工待办；0 🔴 阻断 / 0 🟡 内容问题；基建待办 3 项）**
- 范围：1 站 `agameaboutdiggingaholetogetherwiki`（A Game About Digging A Hole™ Together，appid 4018610，Mi'pu'mi Games GmbH / rokaplay Select · Shochiku，正式发售 2026-12-04，Patch 1.0.4），8 篇 guide + 2 路由页。
- 事实基准：`keyword-results/agameaboutdiggingaholetogether-sources.md`（官方 O1–O7、社区 C1–C7，抓取日期 2026-12-23）。

## 1. Residue Scan

| 站点 | 攻略数 | 模板残留 | 状态 |
|---|---:|---|---|
| agameaboutdiggingaholetogetherwiki | 8 | `check-site-residue.mjs` exit 0：无 `{{UPPER_SNAKE}}` 占位符、无模板源站身份、无他站游戏名/域名 | ✅ Clean |

补充：`grep -i "ca-pub"` 0 命中；`lib/metadata.ts` 关键词已移除 `codes`、`tier list`，改为本站主题（keys / good ending / upgrades / crossplay / patch 1.0.4）；`app/about/page.tsx` 的「Bosses and challenges」已改为「Runs and endings」、Reference 改为 achievement list / patch 1.0.4 notes；`app/guides/page.tsx` description 已改为本站主题；`app/tier-list/page.tsx` 已填 5 层 PRIORITY_TIERS + SOURCES 并移除空占位守卫；首页 FAQ_ITEMS 6 条。

## 2. 内容量与写作规格

| # | slug | 页型 | 词数 | title 字符 | desc 字符 | H1 | 内链 | sources(Official/总) | SVG | 表格行 |
|---|---|---|---:|---:|---:|---:|---:|---|---:|---:|
| 1 | release-date-platforms | faq | 1,177 | 60 | 151 | 1 | 4 | 6/7 | 1 | 30 |
| 2 | beginner-guide | beginner | 1,386 | 60 | 156 | 1 | 6 | 4/5 | 1 | 22 |
| 3 | keys-and-endings | boss-or-mechanic | 1,405 | 56 | 160 | 1 | 4 | 4/7 | 1 | 26 |
| 4 | upgrades-and-tools | boss-or-mechanic | 1,321 | 55 | 154 | 1 | 7 | 5/6 | 1 | 41 |
| 5 | money-and-runs | boss-or-mechanic | 1,396 | 48 | 158 | 1 | 6 | 4/5 | 1 | 24 |
| 6 | multiplayer-crossplay | faq | 1,243 | 52 | 160 | 1 | 4 | 5/6 | 1 | 28 |
| 7 | achievements-guide | boss-or-mechanic | 1,388 | 54 | 155 | 1 | 4 | 3/6 | 1 | 45 |
| 8 | updates-and-fixes | faq | 1,248 | 54 | 158 | 1 | 4 | 4/4 | 1 | 15 |

- 合计 **10,564 词**（≥8,000）；单篇 1,177–1,405（seo-check P-WORDS 口径：全部 ≥1,200，0 条 WARN）；title 48–60、description 151–160；H1=1；首段 40–60 词；`related` 全部块状数组、每篇 5 条且指向存在 slug。
- 页型覆盖：faq×3（含 `/faq` 路由）+ beginner + boss-or-mechanic×4 + `/tier-list` 路由（词库无 tier list 后缀，单列）；5 类页型齐全。
- 非文字元素：每篇 ≥1 张原创 SVG（`public/images/` 共 8 张，英文标注，带 `<title>/<desc>`，xmllint 全部通过）+ 数据表（≥5 行）；未使用竞品截图或 AI 生成假游戏画面。
- 矩阵覆盖：`node scripts/keyword-coverage.mjs --slug agameaboutdiggingaholetogether --check` exit 0，P0 8/8 = 100% + `/faq` 路由，矩阵外仅 `faq`。
- lint：`node scripts/lint-guides.mjs agameaboutdiggingaholetogetherwiki` → 8 篇全部通过（0 ERROR / 0 WARN）。

## 3. 编造检测（8/8 全量核对）

对照 `keyword-results/agameaboutdiggingaholetogether-sources.md` 的 O1–O7 / C1–C7，逐篇核对具名实体与精确数值：

| 文件 | 抽查对象（游戏特有名词/数字） | 对照源 | 结果 |
|---|---|---|---|
| release-date-platforms.md | Dec 4 2026 11:00 PM JST、$5.99、PC(Steam/Epic/Xbox on PC)/PS5/Xbox Series X\|S、Switch 2 三口径冲突、Game Pass day one、13 语言、285 评测 Mixed 60%、20 成就、配置（i5-8300H/8GB/GTX 1050 Ti/5GB 等）、2–4 小时首 run、1.0 → 12-07 → 12-12 → 1.0.4 | O1, O2, O3, O5, O6, C1 | ✅ 一致；Switch 2 冲突并列三源，未二选一；无 demo 与无 codes 已写明 |
| beginner-guide.md | host code、Q/Y 踢人、Greeting Cards 存档 + 5 分钟自动存档、kiddie pool / cold drinks / heat capacity、scanner 自动亮、tool chart、dynamite vs hammer、mineshaft 不可挖、Sticky Steps、13.37 m、Go-Getter、Mixed 口径 | O1, O2, O3, C1 | ✅ 一致；scanner 颜色细节标 community-reported；社区 tier 标注来源 |
| keys-and-endings.md | one key per run、three on same save、rock layer and further below、key bug workaround、1.0.4 failsafe "given anyway"、A Winner is You、Collector、3 runs collect sets、bedroom items 5 件（标社区）、Goose 蛋链（标社区） | O2, O3, O4, C1, C2 | ✅ 一致；门/结局流程标 community guide；未编造钥匙坐标 |
| upgrades-and-tools.md | 4 工具类别、shovel 留在沙、drill、hammer 最深土、dynamite 大石、jetpack、backpack **3, 6, 12, 20, 30, 50, 75**（12-12）、heat capacity、Sticky Steps、Maximum Efficiency（Tools/Jetpack/Backpack/Heat Capacity）、Demolition Demon / Splash Damage、co-op 升级不继承（known issue） | O1, O2, O3, O4, C1 | ✅ 一致；价格/数值缺口标 not published；water balloons/lamps 标社区 |
| money-and-runs.md | sell what you find、own money / drop to friends（O3）、run-based、starting bonus（社区口径）、piggy bank 社区口径、green teleporter ~100 m 社区、Minted $5.000、Microtransactions $1、无 money glitch / 无 codes | O1, O2, O3, O4, C1 | ✅ 一致；无官方依据的 glitch 明确否定 |
| multiplayer-crossplay.md | 1–4 online only、no split screen、host code、crossplay yes、Switch 2 暂不可用（12-12 与 1.0.4）、incompatible game version、best connection hosts、kick Q/Y、leave-restart-rejoin、known issues（friends' upgrades 不继承 / crossplay connection / falling through the world）、Jetpack sync 1.0.4 | O1, O2, O3, O5, O6 | ✅ 一致；未编造 dedicated server / 匹配队列 |
| achievements-guide.md | 20 条名称 + 官方描述逐条（A Winner is You、Bling King、Can't Unsee、Collector、Demolition Demon、Destroyer of Worlds、Go-Getter、Work-Life Balance、Maximum Efficiency、Microtransactions、Minted、On your way、Overachiever、Sun's out Gans out、Sensitive、The Smell of Success、Splash Damage、Tried and Died、Some Assembly Required、Achievement unlocked）、1.0.4 multiplayer 解锁、Epic 成就；Bling/Goose/Can't Unsee 触发点标社区 | O1, O2, O3, O4, C2 | ✅ 一致；PS/Xbox 差异标社区；未编造奖杯点数 |
| updates-and-fixes.md | 1.0.1（12-07）autosave 5 min / cooldown / Steam Deck；1.0.2（12-12）backpack 值 / jetpack sync / autosave freeze / Switch 2；1.0.4（12-18）key failsafe / Moles & Archaeological Sets / tutorial posters / Collector in multiplayer / Epic / PS5 / Switch 2；12-22 Xbox save fix / performance；known issues 表；crash 步骤；bug form 内容 | O1, O2, O3 | ✅ 一致；「last big round of fixes before the holidays」为原文；未称固定周更 |

- **诚实标注**：未确认项一律 `[Unconfirmed]`（精确价格/深度/钥匙坐标/PS4 Xbox One/隐藏触发细节）；所有社区数字标 Community / community-reported 或 "per community guides"；冲突项（Switch 2 日期三口径、run 长度 2–3 vs 2–4 小时、Steam 20 成就 vs 社区 21）在正文并列说明。
- **内部一致性**：developer/publisher 全站统一 Mi'pu'mi Games GmbH / rokaplay Select · Shochiku；版本字段统一 `Patch 1.0.4 (December 2026)`；价格 $5.99 / 285 评测 / 60% / 20 成就 / 13 语言各页一致。
- **反向虚构检查**：未声称有 codes/兑换码/demo；未编造 boss 名、武器数值、价格表、深度坐标；未声称有 PvP。

## 4. 基建检查

| 站点 | Lint | Residue | Build | SEO 本地 | SEO 线上 | Deploy | 线上 200/H1 | Dashboard | GA4 | GSC | Ad slots |
|---|---|---|---|---|---|---|---|---|---|---|---|
| agameaboutdiggingaholetogetherwiki | ✅ 0/0 | ✅ | ✅ 21/21 | ✅ ERROR 0/WARN 1 | ✅ ERROR 0/WARN 9 | ✅（2 次，`-r9t287c5g` → `-ornwsusd4` → `-56fknj40n` 最终） | 16/16 路由 + 8 SVG + sitemap 16 loc | ✅ 线上已生效（手工部署 dashboard 后 126 站含新站） | ✅ G-QRFHC88GW5 / property 571426254 | 验证文件在线；属性待建 | ⚠️ exit 1（空 zone 预期） |

## 5. 🟡 警告 / 待人工

1. **广告位（人工）**：`check-ad-slots.mjs agameaboutdiggingaholetogetherwiki` exit 1 —— `zone global/SocialBar 无广告 ID`、`zone guide/NativeBanner 无广告 ID`。预期：新站 zones 为空，待飞书「站点台账(人工)2026-12」填两列后 20:00 回填并重部署；未手改 `lib/adsterra-zones.ts`。
2. **GSC**：模板验证文件 `public/google12f8715471cef7b7.html` 在线 200；GSC 账号（zhaoq8278@gmail.com，profile 7）尚未建立/验证该站属性，待人工/主 Agent 处理，随后 `gsc-submit-sitemaps.mjs` 自动提交 sitemap。
3. **Dashboard 线上生效**：`dashboard/lib/sites.ts` 已本地注册并 commit+push；webhook 自动部署 2 分钟后线上 `/api/traffic` 仍只 125 站（未含新站），按既有做法 `cd dashboard && NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" vercel --prod --yes` 手工部署 → 126 站含新站，`check-new-sites` 看板线上 → 有。
4. **SEO WARN（按 2026-10-29 决定不处理）**：静态页 canonical（S-CANONICAL-STATIC + L-CANONICAL×4）、title/description 长度（L-TITLE-LEN×2 含模板追加站名、L-DESC-LEN×2）；`--live` exit 0。
5. **图标**：`public/icon.png` 仍为模板图标。
6. **模板 FAQ 页 HTML 含重复 lead 文案**：`/guides/beginner-guide` 线上 grep 到 lead 句 2 次（RSC payload 与可见 HTML 各一次，属 Next.js 预渲染正常现象，非内容重复；首段计分已通过）。
7. **GA4 首建失败后重试成功**：`new-site.mjs` 首次调 GA4 返回 code 7（服务账号瞬时非编辑者），立即手动重跑 `ga4-create-property.mjs --name ... --dir agameaboutdiggingaholetogetherwiki --siteurl ...` 成功（propertyId 571426254 / G-QRFHC88GW5）。

## 6. 队列内未建候选（已落盘，留待后续轮次）

- `#1 Metalstorm`：WebSearch 命中 `metalstorm.wiki.gg` + `metalstorm.fandom.com` + `namu.wiki` → `P_serp=3`（`serp-verdict --set metalstorm --p 3`）；词表 217 条为 Starform 手游 Metalstorm: Modern Air Combat 的词（codes/promo code、best level N plane、android…），Steam appid 2453200 为同名 PC EA 版（2026-12-16 上线，123 评测）→ 闸门 3 词表错配（`gate3-rejects.json` 记录）。不建站。
- `#3 GrimKeep`：`P_eff = 2 < 3`（grimkeepwiki.wiki sitemap 51 URL + grimkeep.net sitemap 27 URL），窗口仍在，verdict 30 天有效；本轮写作产能 1 站/轮，留待下一轮。
