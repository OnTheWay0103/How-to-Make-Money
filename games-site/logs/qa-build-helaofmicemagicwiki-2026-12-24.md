# QA Report — 2026-12-24 — helaofmicemagicwiki（新建，BUILD-2026-12-24-helaofmicemagicwiki）

> 模式：**quick**（本轮新建 8 篇 guide + `/faq` + `/tier-list` + 基建）。执行范围：residue 扫描 + 编造检查（8/8 篇对照官方与社区来源）+ 格式/字数/矩阵覆盖/基建。

## 执行摘要

- **结论：PASS（附人工待办；0 🔴 阻断 / 0 🟡 内容问题；基建待办 3 项）**
- 范围：1 站 `helaofmicemagicwiki`（Hela: of Mice & Magic，appid 3161310，Windup / Knights Peak，2026-12-01 发售，Patch 1.3.1），8 篇 guide + 2 路由页。
- 事实基准：`keyword-results/helaofmicemagic-sources.md`（官方 O1–O8、社区 C1–C4、媒体 M1–M2，抓取日期 2026-12-24）。

## 1. Residue Scan

| 站点 | 攻略数 | 模板残留 | 状态 |
|---|---:|---|---|
| helaofmicemagicwiki | 8 | `check-site-residue.mjs` exit 0：无 `{{UPPER_SNAKE}}` 占位符、无模板源站身份、无他站游戏名/域名 | ✅ Clean |

补充：`grep "ca-pub"` 0 命中；`GoogleAnalytics.tsx` 从 `SITE_CONFIG.googleAnalyticsId` 读取（`G-M5PT98QPF4`）；`lib/metadata.ts` 关键词已移除 `codes` 与 `boss guide`，改为本站主题（co-op crossplay / abilities / potion recipes / patch notes）；`app/about/page.tsx` 的「Bosses and challenges」已改为「Challenges and altars」、Editorial Standards 改为 recipe quantities / altar locations；`app/guides/page.tsx` description 已改为本站主题；`app/tier-list/page.tsx` 已填 5 层 PRIORITY_TIERS + SOURCES（6 条）并移除空占位守卫；首页 FAQ_ITEMS 6 条；`app/faq/page.tsx` 15 条；`lib/schema.ts` videoGameSchema 平台/类型已改本站。

## 2. 内容量与写作规格

| # | slug | 页型 | 词数 | title 字符 | desc 字符 | H1 | 内链 | sources(Official/总) | SVG | 表格行 |
|---|---|---|---:|---:|---:|---:|---:|---|---:|---:|
| 1 | release-date-platforms | faq | 1,327 | 55 | 152 | 1 | 3 | 4/6 | 1 | 38 |
| 2 | beginner-guide | beginner | 1,594 | 56 | 153 | 1 | 6 | 4/6 | 1 | 26 |
| 3 | co-op-crossplay | faq | 1,218 | 55 | 156 | 1 | 3 | 4/5 | 1 | 11 |
| 4 | abilities-and-altars | boss-or-mechanic | 1,241 | 55 | 158 | 1 | 4 | 3/5 | 1 | 17 |
| 5 | brewing-and-remedies | boss-or-mechanic | 1,258 | 48 | 156 | 1 | 4 | 3/5 | 1 | 32 |
| 6 | achievements-guide | boss-or-mechanic | 1,386 | 56 | 145 | 1 | 4 | 3/4 | 1 | 49 |
| 7 | frog-pack-enemies-animals | boss-or-mechanic | 1,231 | 60 | 158 | 1 | 5 | 4/5 | 1 | 25 |
| 8 | updates-and-patches | faq | 1,235 | 57 | 145 | 1 | 3 | 5/6 | 1 | 5 |

- 合计 **10,490 词**（≥8,000）；单篇 1,218–1,594（全部 ≥1,200）；title 48–60、description 145–158；H1=1；首段 50–59 词（40–60）；`related` 全部块状数组、每篇 3–6 条且指向存在 slug。
- 页型覆盖：faq×3（release-date-platforms、co-op-crossplay、updates-and-patches）+ beginner + boss-or-mechanic×4（abilities-and-altars、brewing-and-remedies、achievements-guide、frog-pack-enemies-animals）+ `/faq` 路由 + `/tier-list` 路由（词库无 tier list 后缀，单列）。**不做 codes 页**（$29.99 买断、无兑换码体系；`--no-codes` 建站，codes/safe code 已在 `/faq` 问答里作为事实回答）。
- 非文字元素：每篇 ≥1 张原创 SVG（`public/images/` 共 8 张，英文标注，带 `<title>/<desc>`，xmllint 8/8 通过）+ 数据表（每篇 ≥5 行）；未使用竞品截图或 AI 生成假游戏画面。
- 矩阵覆盖：`node scripts/keyword-coverage.mjs --slug helaofmicemagic --check` exit 0，P0 8/8 = 100% + `/faq` 路由，矩阵外仅 `faq`。
- lint：`node scripts/lint-guides.mjs helaofmicemagicwiki` → 8 篇全部通过（0 ERROR / 0 WARN）。
- 静态检查（build skill 口径）：8/8 新增页 title/description 长度、H1=1、related 块状 — 通过。

## 3. 编造检测（8/8 全量核对）

对照 `keyword-results/helaofmicemagic-sources.md` 的 O1–O8 / C1–C4 / M1–M2，逐篇核对具名实体与精确数值：

| 文件 | 抽查对象（游戏特有名词/数字） | 对照源 | 结果 |
|---|---|---|---|
| release-date-platforms.md | Dec 1 2026、$29.99（12-24 无折扣）、PC(Steam/Epic/Xbox PC)/PS5/Xbox Series X\|S/Switch 2、Game Pass day one、Harmony Edition 内容、无 PS4/Xbox One/原版 Switch/macOS/Linux、12 语言、30 成就、Mixed (669) 69%、Metacritic PC 81/PS5 75/Xbox 78/Switch 2 71、OpenCritic 78 (30)、IGN 8/10、配置（i5-8600K/16GB/GTX 1060 6GB/15GB、RTX 3070）、UE5、1.0→1.3（12-11）→1.3.1（12-17）、demo 10-08→11-09、Next Fest #24 | O1, O2, O5, O6, O7, M1, C1, C2 | ✅ 一致；Steam Deck Verified 标 Community；PS Plus 未列标 Community；Game Pass 计划层级标 Community；Metacritic 与发行商 12-04 稿的差异已注明取 12-24 抓取页 |
| beginner-guide.md | F/Space/鼠标滑翔/Ctrl 俯冲/Q 影子/Z 清影子/Tab/Esc 控制（标 demo 社区）、Froggy 舌摆/爬/拉/连接/滑翔/弹跳/俯冲/载物/造影子（FAQ）、四鼠预算（1+3/2+2/3+1/4+0）、Arctic Tonic 首个酿造、Something's Brewing、Swish!/Boing!/Smash!/Whoosh!、Circle of Altars、Wayfinder、嗅探 20 秒（1.3）、无 codes | O1, O2, O5, O4, C1, C2 | ✅ 一致；配方数量标 community；无 combat/无 fall damage 为官方 FAQ + 社区 |
| co-op-crossplay.md | 1–4 在线、2 人分屏（每设备最多 2、在线最多 4）、四鼠规则、Reaction Wheel、Q/E 切换、无内置语音、Pointer System G/F + RT/R1 + Y/△、Steam Only vs Crossplay (default)、Settings → Gameplay → Online Multiplayer、Public/Friends Only、Host 可载入 solo 存档、Crossplay On/Off、1.3.1 修复第三人无法加入等 | O1, O2, O5, C2 | ✅ 一致；Split-screen 按键 Y 标 Community；Xbox Game Pass 计划层级标 Community |
| abilities-and-altars.md | Swish!/Boing!/Smash!/Whoosh! 官方描述、A Fast Friendship / A Soaring Friendship / A Splashing Friendship、The Great Trek、Owl/Squirrel/Fox/Moose altar 路线（标社区）、Flying Soup/Jump Mixture/Plunge Boost/Stamina Stir/Stamina Slurp（标 community-named）、Stenvattnet/Toskahola/Straglaten/Harang/Lillbacken（标社区）、完成率 53.9/31.1/26.3/4.2 | O4, O4b, O5, O2, C1, C2 | ✅ 一致；未编造精确门/坐标数值之外的内容；Essence 列表头已标 community-named |
| brewing-and-remedies.md | 无传统 crafting、Magic Recipe Book、Glimmer 生火、各配方步骤不同（官方）；Blower Remedy 推木筏（官方 FAQ）；Tailwind/Recollector/Matchmaker 通电 zipline（官方成就）；社区配方表（Arctic Tonic 25/3/5、Flying Soup 25/Owl/6/3、Jump Mixture 25/Squirrel/4/4、Plunge Boost 25/Fox/6、Stamina Stir 25/Moose/4/5、Stamina Slurp 50/5/5、Tailwind 50/Strong/Sea Cave Rumble/5、Recollector 50/Lasting/5/3、Matchmaker 50/Bold+Passionate/4/5）、Secret Brew 25/4/5/3/6、Toil And Trouble 63.2%、Little Chef 1.7% | O5, O2, O4, O4b, C1, C2 | ✅ 一致；「50 Glimmer story / 25 Glimmer ability」标 community；Secret Brew 标 Community + unconfirmed；Blower Remedy 来自官方 FAQ，不在社区配方表内，已注明 |
| achievements-guide.md | 30 条名称 + 官方描述逐条（含 Everlasting Memories），30 条 global % 逐条核对 API；19 hidden / 11 visible；rushes 完成时间 4h13m 标 community、99 rituals 标 community；Steam 30 vs 主机 [Unconfirmed] | O4, O4b, O1, C1, C2 | ✅ 30/30 名称、描述、% 与 API 逐条一致（脚本核对 0 差异，仅 Something's Brewing 弯引号排版） |
| frog-pack-enemies-animals.md | Froggy 动作表（FAQ 原文逐项）、无传统 combat（FAQ 原文）、无 fall damage（标 community）、owls/foxes 威胁（标 community）、hare/magpie/pike/moose（成就）、A Fast Friendship 等、skateboard/raft/bubbles/balloons（FAQ）、Little Grommet/Danger Mouse/Time To Bounce/The Floor Is Lava、Arctic Mouse Trap（Shade 算 mouse）、Froggy 连接朋友 | O1, O2, O5, O4, C1, C2 | ✅ 一致；未编造 boss；「no bosses in the usual sense」按官方「无 traditional combat」表述 |
| updates-and-patches.md | 1.0（12-01）、1.3（12-11）全部条目（崩溃修复、1920×1080、快进小女巫屋提前、嗅探 20 秒、ritual 卡片信息、Befriend a Magpie 修复及 workaround、碰撞修复…）、1.3.1（12-17）Steam Only 模式说明（选择后关闭重启、Settings → Gameplay、不同模式不能互见）、开场读档卡关修复（Summer Memories/Dark Voice/Almost Lovers）、第 3/4 人 join、分屏鼠标、DLSS 崩溃、bug 反馈入口（Steam pinned/Bug Reporting thread、Discord、support.my.games、support 页） | O2, O5, O8, C3 | ✅ 一致；无 1.1/1.2 补丁帖已写明「Steam News lists no 1.1 or 1.2 patch posts」 |

- **诚实标注**：未确认项标 [Unconfirmed] 或 community-reported（如精确配方数量、altar 位置、区域名、99 仪式、4h13m、Steam Deck Verified、console trophy 数量、PS Plus、Secret Brew）；冲突项（Metacritic 发行商稿 vs 12-24 抓取页）在正文注明。
- **内部一致性**：developer/publisher 全站统一 Windup / Knights Peak；版本字段统一 `Patch 1.3.1 (December 17, 2026)`；价格 $29.99 / 30 成就 / 12 语言 / 669 评测 69% / 4 玩家 各页一致。
- **反向虚构检查**：未声称有 codes/兑换码/传统 combat/boss 战/PvP/DLC/New Game+/Season Pass；未编造未出现在源里的武器、职业、数值。

## 4. 基建检查

| 站点 | Lint | Residue | Build | SEO 本地 | SEO 线上 | Deploy | 线上 200/H1 | Dashboard 注册 | GA4 | GSC 文件 | Ad slots |
|---|---|---|---|---|---|---|---|---|---|---|---|
| helaofmicemagicwiki | ✅ 0/0 | ✅ | ✅ 21/21 | ✅ ERROR 0/WARN 1 | ✅ ERROR 0/WARN 13 | ✅（3 次：`-a0irpd14c` → `-6asdmthfi` → `-f6tr06ezj`） | 19/19 路由 + 8 SVG + sitemap 16 loc，H1=1 | ✅ `check-dashboard-registry` exit 0 | ✅ G-M5PT98QPF4 / property 571520786 | `google12f8715471cef7b7.html` 在线 200；GSC 属性待建 | ⚠️ exit 1（空 zone 预期） |

## 5. 🟡 警告 / 待人工

1. **广告位（人工）**：`check-ad-slots.mjs helaofmicemagicwiki` exit 1 —— `zone global/SocialBar 无广告 ID`、`zone guide/NativeBanner 无广告 ID`。预期：新站 zones 为空，待飞书「站点台账(人工)2026-12」填两列后 20:00 回填并重部署；未手改 `lib/adsterra-zones.ts`。
2. **GSC**：模板验证文件 `public/google12f8715471cef7b7.html` 在线 200；GSC 账号（zhaoq8278@gmail.com，profile 7）尚未建立/验证该站属性，待人工/主 Agent 处理，随后 `gsc-submit-sitemaps.mjs` 自动提交 sitemap。
3. **Dashboard 线上生效**：`dashboard/lib/sites.ts` 本地已注册（new-site 写入），`check-dashboard-registry --site` exit 0；dashboard 线上是否已带新站待 coordinator commit 后确认（若 webhook 未生效，按既有做法手工 `vercel --prod` 部署 dashboard）。
4. **SEO WARN（按 2026-10-29 决定不处理）**：静态页 canonical（S-CANONICAL-STATIC + L-CANONICAL×4）、title/description 长度（L-TITLE-LEN×4、L-DESC-LEN×4，其中 abilities-and-altars 的 desc 线上为 `&amp;` 实体导致 +4 字符）；`--live` exit 0。
5. **图标**：`public/icon.png` 仍为模板图标。
6. **GA4 首建**：`new-site.mjs` 内成功（未重试）——propertyId 571520786 / G-M5PT98QPF4；`.agent/ga4-ids.json`、`dashboard/lib/sites.ts` 已写；飞书人工表已补行。
7. **`--no-codes`**：lib/metadata.ts 的 codes 关键词由手工移除（new-site 提示该处 pattern 未匹配模板改动），首页/关于/guides 的 codes 文案已由脚本清掉。

## 6. 队列 / 生命周期备注

- `logs/daily-scan-2026-12-24.json` buildQueue #1：C 池，D+22，668 reviews，75 indep / 25 guide，P_eff=0→SERP 复核后 1；探测 `helaofmicemagic.wiki` 301、`.wiki.gg` 401、`helaofmicemagicwiki.com` 000。SERP 命中 2 个专属厚站（helaofmicemagics.wiki 32 URL、helawalkthrough.com 88 URL）→ P=2 < 3，可建。
- 生命周期：daily-scan 脚本判「未核」（商店页 appdetails 不可达）；建站时实测商店页可达：绿灯 = 合作/在线多人（1–4 人 + 本地分屏）、发售 22 天内已有 2 个补丁（1.3 / 1.3.1）、开放式探索/模拟向、Build 深度（能力/配方/友谊/仪式）；红灯 = 无（无纯单机线性）。按「长期候选」（绿灯 ≥2）处理；无 DLC。
- 本页未建 P1 候选（rituals-walkthrough / main-story-walkthrough / codes-faq），已在矩阵保留为后续轮次。
