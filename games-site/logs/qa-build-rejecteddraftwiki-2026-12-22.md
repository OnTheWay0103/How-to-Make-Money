# QA Report — 2026-12-22 — rejecteddraftwiki（新建，BUILD-2026-12-22-rejecteddraftwiki）

> 模式：**quick**（本轮新建 8 篇 guide + `/faq` + `/tier-list` + 基建）。执行范围：residue 扫描 + 编造检查（8/8 篇对照官方与社区来源）+ 格式/字数/矩阵覆盖/基建。仅报告与记录，未修改站点内容。

## 执行摘要

- **结论：PASS（附人工待办；0 🔴 阻断 / 0 🟡 内容问题；基建待办 2 项）**
- 范围：1 站 `rejecteddraftwiki`（Rejected Draft，appid 4574820，Kuzzi / KuzziGames，Early Access 2026-11-11），8 篇 guide + 2 路由页。
- 事实基准：`keyword-results/rejecteddraft-sources.md`（官方 O1–O6、社区 B1–B9，抓取日期 2026-12-22）。

## 1. Residue Scan

| 站点 | 攻略数 | 模板残留 | 状态 |
|---|---:|---|---|
| rejecteddraftwiki | 8 | `check-site-residue.mjs` exit 0：无 `{{UPPER_SNAKE}}` 占位符、无模板源站身份、无他站游戏名/域名、无 Hugo shortcode | ✅ Clean |

补充：`grep -i "ca-pub"` 0 命中；无中文标记泄漏（英文站仅使用 `[Unconfirmed]`）；`app/about/page.tsx` 已把通用「Bosses and challenges」改为「Feats and challenges」；`lib/metadata.ts` 关键词已替换为本站主题（codes/secret codes/beginner/redraw/feat medals/feng shui/automation/achievements/release date）；`app/guides/page.tsx` description 已改为本站主题。

## 2. 内容量与写作规格

| # | slug | 页型 | 词数 | title 字符 | desc 字符 | H1 | 首段词 | 内链 | sources(Official/总) | SVG | 表格行 |
|---|---|---|---:|---:|---:|---:|---:|---:|---|---:|---:|
| 1 | rejected-draft-codes | codes | 1,352 | 57 | 145 | 1 | 56 | 5 | 4/7 | 1 | 21 |
| 2 | beginner-guide | beginner | 1,467 | 54 | 158 | 1 | 52 | 6 | 3/7 | 1 | 24 |
| 3 | redraw-guide | boss-or-mechanic (Prestige) | 1,365 | 59 | 154 | 1 | 52 | 5 | 4/9 | 1 | 23 |
| 4 | feat-medals-guide | boss-or-mechanic (Feats) | 1,498 | 53 | 149 | 1 | 55 | 6 | 3/7 | 1 | 36 |
| 5 | feng-shui-medals | boss-or-mechanic (Feats) | 1,365 | 54 | 157 | 1 | 58 | 4 | 2/6 | 1 | 13 |
| 6 | automation-idle-guide | boss-or-mechanic (Mechanics) | 1,340 | 56 | 156 | 1 | 57 | 7 | 3/7 | 1 | 11 |
| 7 | unscramble-guide | boss-or-mechanic (Mechanics) | 1,363 | 60 | 147 | 1 | 54 | 7 | 3/8 | 1 | 21 |
| 8 | release-date-platforms | faq | 1,432 | 54 | 152 | 1 | 48 | 6 | 5/7 | 1 | 23 |

- 合计 **11,182 词**（≥8,000）；单篇 1,340–1,498（全部 ≥1,200）；title 53–60、description 145–158、首段 48–58 词、H1=1；`related` 全部块状数组，每篇 5 条且指向存在 slug。
- 页型覆盖：codes + beginner + boss-or-mechanic×5 + faq + 路由 `/tier-list`（tier-list）与 `/faq`（14 条 FAQPage JSON-LD）；5 类页型齐全。
- 非文字元素：每篇 ≥1 张原创 SVG（`public/images/` 共 8 张，英文标注，带 `<title>/<desc>`，xmllint 通过）+ 数据表；未使用竞品截图或 AI 生成假游戏画面。
- 矩阵覆盖：`node scripts/keyword-coverage.mjs --slug rejecteddraft --check` exit 0，P0 9/9 = 100%（8 guides + `/faq` 路由），矩阵外页面 0。

## 3. 编造检测（8/8 全量核对）

对照 `keyword-results/rejecteddraft-sources.md` 的 O1–O6 / B1–B9，逐篇核对具名实体与精确数值：

| 文件 | 抽查对象（游戏特有名词/数字） | 对照源 | 结果 |
|---|---|---|---|
| rejected-draft-codes.md | 7 个开发者列表码 + 奖励（+30/+60 min speed、+10/+7 temporal skips、3/1 cards、special Brush 20x Graphite/20x QE）、clear 3 universes、4 个圣诞码、感恩节 7 码（+20…+26 = 161 min）、片尾码 KUZZICAREPACKAGE/READYFORBATTLE、MIDCLASSHEROSPECIAL、Settings → Records & Data、1e51 QE demo cap | O1, O3(11-04/12-08), O4, B1, B2, B6 | ✅ 一致；社区/冲突码均标注 |
| beginner-guide.md | 前 3 张卡奖励（Stick Man ATK+1 GRA+2；Smudge HP+6 GRA+6；Perspective Block HP+9 ATK+0.9 GRA+9）、50% repeat/10 cap、5s flee/10s death、±25% variance、速度 ms、Graphite/Wax/Charcoal/Ink/Coffee 升级、开发者粗排顺序、NEW 过滤、首次 Redraw 1,000 QE | O1, O3(10-16/11-04), B1, B2, B8, B9 | ✅ 一致；非官方数值逐处标 community-reported |
| redraw-guide.md | Redraw 重置/保留表、首次 +1,000 QE、softcap 1,000→Lifetime QE/翻倍减半/第 10 层更陡、Essence Refinement Steam 100 vs web 1500、1e90、19 universes、00-0000 +0.1 Time Acceleration / Victory Lap +1、PA-2 QE Gain x3、FA-3 Cull、Paragon 4 战、v0.632 改名、EA 2–3 个月/500+ 小时/5,000 小时预期、12 次更新/10,000+ 玩家 | O1, O3(10-16/10-29/11-04/11-24/12-08), B1, B2, B3, B4 | ✅ 一致；冲突已披露并注明社区源 |
| feat-medals-guide.md | Feat Mult 先于指数、未强化 1+(Base−1)/10、Base 1.10x→1.01x、三经济技能 +0.0001/+0.001/+0.005、仅 00-0000 强化、三角指数成本、按最大余额扣费、Multiversal 预强化、7 分类、Medal X-Ray、208/209 差 Wired for Failure、True Feats 56 vs 58、PR-1 63/43 强化勋章 | O1, O3(11-04), O6, B1, B2, B3, B4, B6 | ✅ 一致；分歧保留 |
| feng-shui-medals.md | 11 个组的全部成员名（Stick Army、Two Hearts、Workspace Disaster、Frutchy Five、Flight Risk、Staring Contest、Plus Eight、Soul Reaper Society、Pocket Monsters、Wraeclast Exile、Defense of the Canvas）、相邻条件、Frutchy/Stickman with a plus 署名、默认排序、隐藏无关 sketch、reference 0.9762 | O1, B1, B2, B4, B6 | ✅ 一致 |
| automation-idle-guide.md | Auto-Challenge/Auto-Retry 在 Protocols 栏、升级自动开关在 Max 右侧、Portfolio Prioritizer 3 组、Sketch Hiding/Max Buy/Graphite Pump 0.5/s、6 Active Protocols、Battle Speedup 充能替代 demo 2×、8h idle、Minigame Practice 路径、Showdown 10 free wins/5% roll 100 wins | O1, O3(12-08), B1, B2, B4, B5, B6 | ✅ 一致 |
| unscramble-guide.md | Glossary → Encountered → Solve Name → Unscramble、每词内打乱（v0.97）、大小写不敏感、不给奖励、Name Drop、Planned Reunion、guarantee 独立控件、19 行词长/稀有度表、208/232 索引 | O1, O3(11-04/12-08), B1, B2, B7, B8, B9 | ✅ 一致；Glossary 倍率口径冲突已并列标注 |
| release-date-platforms.md | 2026-11-11 6:00 AM PST、$12.99→$10.39（20%，end Jan 4）、24% launch discount to Nov 24、Win/mac/Linux、11 语言、三平台配置、11 个 category 无障碍项、demo appid 4762480、1e51 QE、EA 2–3 个月、500+ 小时、5,000 小时、无内购、Discord 6,000+、208 成就上限说明、73%/365 & 67%/149、10,000+ 玩家/160h/1.75M h、Steam Deck [Unconfirmed] | O1, O2, O3(10-16/10-29/11-04/12-08), O5, B1, B2, B5 | ✅ 一致 |

- **诚实标注**：未确认项一律 `[Unconfirmed]`（Steam Deck 评级、实时 CCU、DevTools password、Battle Speedup 充能速率/上限、部分未公开数值）；所有社区数字均标 Community / community-reported 或 "per community guides"；冲突项（PARAGONCARDPLEASE 条件、TGIFTIMETOGRIND Friday、Redraw 保留项、Feat Medals 56/58、Glossary 倍率）在正文并列说明而不是二选一。
- **内部一致性**：developer/publisher 全站统一 Kuzzi / KuzziGames；版本字段统一 `Early Access (December 2026)`；价格/评测/1e51/208 等关键数字在各页一致；无中英文混用。
- **反向虚构检查**：未声称联机/co-op/PvP（明确 single-player）；未编造 DLC、New Game+、未公布 Boss 数值、未编造兑换码。
- 复核中修正的措辞：`rejected-draft-codes.md` 删除无来源的"每 5 小时 1 个 Temporal Skip"、澄清 Escape 快捷键未确认发布、修正 Exclude from Leaderboards 表述；`feng-shui-medals.md` 删除无来源的 "Itchy Go" 名称变体并修正 Pocket Monsters 稀有度归属。

## 4. 基建检查

| 站点 | Lint | Residue | Build | SEO 本地 | SEO 线上 | Deploy | 线上 200/H1 | Dashboard | GA4 | GSC | Ad slots |
|---|---|---|---|---|---|---|---|---|---|---|
| rejecteddraftwiki | ✅ 0/0 | ✅ | ✅ 21/21 | ✅ ERROR 0/WARN 1 | ✅ ERROR 0/WARN 10 | ✅ | 16/16 路由 + 8 SVG | ✅ 本地注册 | ✅ G-1VVZPPW2JW | 验证文件在线；属性待建 | ⚠️ exit 1（空 zone 预期） |

## 5. 🟡 警告 / 待人工

1. **广告位（人工）**：`check-ad-slots.mjs rejecteddraftwiki --live` exit 1 —— `zone global/SocialBar 无广告 ID`、`zone guide/NativeBanner 无广告 ID`。预期：新站 zones 为空，待飞书「站点台账(人工)2026-12」填两列后 20:00 回填并重部署；未手改 `lib/adsterra-zones.ts`。
2. **Dashboard 线上生效**：`dashboard/lib/sites.ts` 已本地注册；需主 Agent commit + push，dashboard 部署后 `/api/traffic` 才显示新站（`check-new-sites` 报「看板线上未生效」）。
3. **GSC**：模板验证文件 `public/google12f8715471cef7b7.html` 在线 200；GSC 账号尚未建立/验证该站属性，待人工/主 Agent 按 profile 7 流程处理，随后 `gsc-submit-sitemaps.mjs` 自动提交 sitemap。
4. **SEO WARN（按 2026-10-29 决定不处理）**：静态页 canonical（S-CANONICAL-STATIC + L-CANONICAL×4）与 title/description 长度（L-TITLE-LEN×5，含模板追加站名）；`--live` exit 0。
5. **图标**：`public/icon.png` 仍为模板图标。
6. **Steam 新闻 URL 直连抽检**：本机抓取时 `store.steampowered.com/news/app/...` 超时（网络），gid 来自官方 ISteamNews API，链接格式与既有站一致；未作为死链判定。
7. **GA4 首建失败后重试成功**：`new-site.mjs` 首次调 GA4 返回 code 7（服务账号权限瞬时错误），立即手动重跑 `ga4-create-property.mjs --name ... --dir rejecteddraftwiki --siteurl rejecteddraftwiki.vercel.app` 成功（propertyId 571351920 / G-1VVZPPW2JW）。
