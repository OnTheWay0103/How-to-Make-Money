# 扩充记录 — dragonswordwiki（2027-01-01 反馈驱动轮）

> 任务：为 dragonswordwiki 补 1 篇反馈驱动的新 guide（800–1,500 词）
> 站点：`dragonswordwiki`（DragonSword: Awakening，HOUND13，Steam appid 4570720，host dragonswordwiki.vercel.app）
> 结果：built（新增 1 页；站点 24 → 25 篇）
> 前置：`node scripts/expansion-targets.mjs --verify dragonswordwiki` → `✅ dragonswordwiki 在本轮可扩清单内：PV30=1026 状态=加码`（exit 0）

## 1. 选题依据（真实玩家反馈）

2027-01-01 抓取：Steam 讨论区 General 列表（置顶 + 最新页）+ 站内搜索（`karma` / `exclusive karma` / `ascension` / `crafting` / `materials` / `upgrade` / `skill`）；Steam News API 全量 106 条（含 2026-05-27 AMA 汇总、Update 1.2.0 / 1.1.2 / 1.1.0 / 1.0.9 官方补丁）；Steam 商店 appdetails；Steam 评测页（toprated）；多个社区/Karma 攻略 wiki。

**所选问题**：**「Karma 到底是什么、Basic 与 Exclusive 的区别、怎么升阶（Ascension）、怎么拿到 Exclusive Karma」**

证据强度：
- **高频 + 具体**：Steam 讨论区有专门帖 —— `Karma can only be leveled by cards?`（2026-12-22，3 回复）、`Exclusive Karma farm`（2026-08-02，8 回复）、`Exclusive Karmas`（2026-08-04，4 回复）；Steam 评测也把它当作「游戏里替代武器的东西」来讲。
- **站内完全未覆盖**：既有 24 篇里只有 `equipment-guide.md` / `endgame-guide.md` / `hero-builds-guide.md` 零星提到「Karma gear」，把它当成一个「高 endgame 装备层级」，**从未解释 Karma 是武器槽上的卡片系统、Basic vs Exclusive、Ascension 规则、材料获取路径**。
- **官方有锚点**：AMA 汇总（2026-05-27）官方确认「Tower content rewards include key materials that can be exchanged for exclusive Karma」；1.1.0 / 1.1.2 / 1.2.0 补丁点名 Ryza / Jerome / Veronica / Logan 的 Exclusive Karma「available at the Exchange」，并确认有 Karma screen / Karma replacement window。
- **社区有实操细节**：fan wiki（dragonswordawakening.com、ds-guides.wiki、dragonswordawakening-wiki.wiki、dragonswordawakening.wiki）与玩家帖给了 Shanoa 配方（1 Whirling Thoughts + 100 Fragments of Memory + 100,000 Gold → 1 Fragment of Afterimage）、Tower 3 段 30 层 / 星数里程碑、World Boss 掉复制卡、Hero Quest 送 Exclusive Karma、Rank VI 上限。**重复卡数量有冲突（5 vs 6）——正文写为「disputed / unconfirmed」，两说并列。**

**剔除的其它候选**：
- 语音语言（voice language）—— 2027-01-01 04:00 轮已建 `voice-language-guide`，不重复。
- `Rune nerf?`（2026-12-31 新帖，6 回复）—— rune 主题，与 Karma 接近但证据偏薄（仅 1 帖 + 官方 1.1.0 crit rework 提及），本轮在 Karma 页里以「Crit 旧建议已过时」小节引用，不单独开页。
- `anyone else having freezing issues?`（5 回复）/ `Will my old gtx 1060 mobile be able to run this game?`（2 回复）—— `system-requirements` 已覆盖。
- `please add more male characters!`（88 回复，愿望帖）、`hope new dlc pricing wont be the standard`（16 回复，观点帖）—— 非可确认问题，`dlc-addons-guide` 已有 DLC 主题。
- Quest 45 Bug、Crafting Icon Stuck 等 —— 0 回复单帖、无官方回应，且 `quest-guide` 邻近。

**查重**：全部 24 篇 slugs 已读/扫；`karma` 只出现在 `equipment-guide.md`（1 处，称「Karma gear」）、`endgame-guide.md`、`hero-builds-guide.md`、`hero-unlock-guide.md`；无一篇讲 Karma 卡片系统 / Ascension / 材料路径。新页 `karma-guide` 不重复任何一篇。

## 2. 新页规格

- 文件：`dragonswordwiki/content/guides/karma-guide.md`
- title（56 字符）：`DragonSword: Awakening Karma Guide: How Karma Cards Work`
- description（157 字符）：`DragonSword: Awakening Karma are weapon-slot cards. Learn Basic vs Exclusive Karma, element matching, Ascension to Rank VI, and how to craft Exclusive Karma.`
- updated / date：`2027-01-01`
- H1：1 个（`# DragonSword: Awakening Karma Guide`）
- 首段：54 词（40–60，直答）
- 正文：lint 口径 **1,477 词**（800–1,500 区间内，无 `length` WARN）
- 非文字元素：
  1. 原创 SVG：`dragonswordwiki/public/images/dragonsword-karma-system-flow.svg`（1200×820，英文，`<title>`/`<desc>`，xmllint 通过，0 CJK，程序化检查文字未溢出盒/画布）+ 正文以 `![alt](/images/dragonsword-karma-system-flow.svg)` 嵌入 + 图注
  2. JSON 数据表 1：Basic vs Exclusive Karma（表头 + 2 数据行）
  3. JSON 数据表 2：Karma 材料来源（表头 + 5 数据行 = 6 `<tr>`）
- `related`：块状数组 6 个（equipment-guide / endgame-guide / hero-builds-guide / hero-unlock-guide / team-compositions / faq），均存在
- `sources`：Official ×5、Community ×8、Editorial ×1（满足 ≥2 独立来源 + ≥1 官方）

## 3. 校验结果

| 检查 | 结果 |
|---|---|
| `node scripts/expansion-targets.mjs --verify dragonswordwiki` | ✅ exit 0（PV30=1026 状态=加码） |
| `node scripts/lint-guides.mjs dragonswordwiki` | ✅ exit 0（0 ERROR；karma-guide 无 WARN） |
| `node scripts/seo-check.mjs --site dragonswordwiki --live --report logs/seo-fix-dragonswordwiki.md` | ✅ exit 0（ERROR 0 / WARN 64，与基线同；karma-guide 0 WARN） |
| `node scripts/check-ad-slots.mjs dragonswordwiki --live` | ✅ exit 0 |
| `cd dragonswordwiki && pnpm install && pnpm build` | ✅ 成功（`/guides/karma-guide` 生成） |
| `zsh deploy-wiki-site.sh dragonswordwiki` | ✅ 首次 `fetch failed`（本机 DNS 污染 api.vercel.com），用 `/tmp/vercel-dns-patch.cjs` preload + `vercel whoami` 后重试成功 |
| 线上 `GET /guides/karma-guide` | ✅ 200，`<h1>` = 1，SVG 已嵌入（`/images/dragonsword-karma-system-flow.svg` 200，`image/svg+xml`） |
| 线上 `/sitemap.xml` | ✅ 含 `karma-guide`（33 loc） |
| 线上 ad container | ✅ `container-…` 出现在页面（check-ad-slots --live 通过） |

## 5. QA（quick，仅新页）

- **虚构检测**：正文 26 条引文逐条在 2027-01-01 抓取原件中命中（Steam News API 全量 106 条、Steam 讨论页 HTML、评测页 HTML、fan wiki HTML）。官方原句（`the Karma screen of the Hero menu` → 1.1.0；`Karma replacement confirmation window` → 1.2.0；`Holy Cross twice in a row` → 1.1.2；`Tower content rewards include key materials that can be exchanged for exclusive Karma.` → AMA 汇总）；`critical hits now occur exactly at your Critical Rate` / `monsters' critical resistance has been removed entirely.` → 1.1.0。无编造数值/日期。无 🔴。
- **一致性**：与 `equipment-guide` / `endgame-guide` 原有的「Karma gear 高层级」说法不冲突，但在页内显式注明「some earlier guides call Karma an endgame gear tier — the sources describe it as a weapon-slot card system」并回链。`hero-unlock-guide` 的 Ryza Exclusive Karma `The Scar Lightning Left Behind` 与本页一致。重复卡数量冲突（5 vs 6）两说并列写为 disputed。
- **诚实标注**：fan wiki / 玩家帖来源全部标为 community-reported；官方只确认了 Tower 换 Exclusive Karma 和「available at the Exchange」，其余数字标注 community 来源；`unconfirmed` 1 处（Ascension 复制卡数量）。全页 0 个汉字。
- **模板残留**：无 TODO/FIXME/TBD；related 为块状数组；`node scripts/check-site-residue.mjs dragonswordwiki` 由 deploy 脚本门禁跑过 exit 0（部署前）。
- **非文字元素**：原创 SVG + 2 张数据表（一张 5 数据行）。
- **结论：PASS**（0 阻断 / 0 警告）

## 4. 提交

- `git add dragonswordwiki/content/guides/karma-guide.md dragonswordwiki/public/images/dragonsword-karma-system-flow.svg logs/expand-dragonswordwiki-2027-01-01.md logs/seo-fix-dragonswordwiki.md logs/deploy-log.jsonl`
- commit：`feat(expand): dragonswordwiki +1 karma-guide (feedback-driven)`
- 未 push；未动 `lib/seo-config.ts` / `lib/adsterra-zones.ts`；未动其它站点；未回退 faq.md 修改。
