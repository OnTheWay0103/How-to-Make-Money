# 扩充记录 — dragonswordwiki（2027-01-02 反馈驱动轮）

> 任务：为 dragonswordwiki 补 1 篇反馈驱动的新 guide（800–1,500 词）
> 站点：`dragonswordwiki`（DragonSword : Awakening，HOUND13 Inc.，Steam appid 4570720，host dragonswordwiki.vercel.app）
> 结果：built（新增 1 页；站点 25 → 26 篇）
> 前置：`node scripts/expansion-targets.mjs --verify dragonswordwiki` → `✅ dragonswordwiki 在本轮可扩清单内：PV30=1025 状态=加码`（exit 0）

## 1. 选题依据（真实玩家反馈）

2027-01-02 抓取（原件存 `/tmp/dragonsword-expand-2027-01-02/`）：Steam Community General 讨论区 19 页 / 279 个主题全表（`topics_all.txt`）+ 30+ 个主题帖全文（`threads/`、`threads_dump.json`）+ 讨论区关键词搜索（crit / defense / rune / stats / gear）+ Steam News API 全量 106 条（含 Update 1.1.0 / 1.1.2 / 1.2.0 / 1.2.1、AMA 汇总）+ Steam appdetails + 最新 100 条英文评测（`reviews/`）+ 4 个 fan wiki 页（dragonswordawakening.com、dragonswordawakening.wiki、dragonswordawakening-wiki.wiki、ds-guides.wiki）。Reddit 未取到（没找到可用入口），不走 Reddit。

**所选问题**：**「1.1.0 之后该堆什么属性？Crit Rate 重做、Defense Ignore 改动后，老配装/YouTube 视频为何对不上，用什么测」**

证据强度：
- **高频 + 具体**：
  - `Equipment stats (Crit Rate, etc.) halved after the latest update?`（2026-10-15，15 回复）—— 玩家贴出 +15 护甲 Crit Rate 从约 33% 掉到 15%，帖内有人给出完整结论：「Basically every single one so far is: %attack main stat on all gear, 2 crit rate runes, 3 crit damage runes」。
  - `Nerfed Game`（2026-10-23，12 回复）—— 「I've looked for guides on YouTube, but they're outdated and no longer apply following the latest update」；另一位玩家列出了自己的 1.1.0 后配装。
  - `Defense Ignore still the best stat to focus on in the game?`（2027-01-01，3 回复）—— 当天仍在问「旧 YouTube 视频都过时了」。
  - `Rune nerf?`（2026-12-31，6 回复）—— 新玩家发现「perfect」符文只有 5% crit（旧视频 20%），回帖确认 crit 已重做。
  - `Is crit broken?`（2026-12-21，3 回复）、`Based on the latest adjustment, is 100% crit now better than defense ignore?`（2026-11-28）、`What Karma for Othello now since Defense Ignore was removed from Cerese's`（2026-10-16）、`Rune nerf?` 同源 —— 10 月中到 1 月 1 日持续出现，跨 3 个月。
- **站内完全未覆盖**：25 篇里没有任何一篇讲「属性优先级 / crit 重做 / Defense Ignore 改动 / rune 属性」；只有 `karma-guide.md` 末尾 1 段名为「Crit — a note on older advice」提到 1.1.0 crit rework（2 句话），`kalsion-guide.md` 仍写 1.1.0 前的「Ignore Defense > Attack > Crit Rate > …」优先级，`hero-builds-guide.md` 的 Charlotte 表仍用旧的 80% Crit Rate / 150% Crit DMG 基准（2026-12-20 更新时未改）。
- **官方有锚点**：Update 1.1.0 官方补丁（2026-10-15）写明 crit 公式重做（「critical hits now occur exactly at your Critical Rate」「monsters' critical resistance has been removed entirely」）、装备/技能/其他 Sub-Option 的 crit 数值全面下调、Defense Ignore 作用方式改变（「actual time-to-kill remains largely unchanged」）、怪物 Max HP 按防御下调最多 44%、新增 Sub-Option「Status Effect Additional Attack Power Increase」、Eileen/Sion 的 crit buff 下调；同版还新增 Training Ground（Edric 入口、Ogre 木人桩、显示 total damage 与 DPS）。AMA 汇总（2026-05-27）确认装备/符文的主/副选项随机、数值按 grade/slot 固定、可 reroll；1.1.2（2026-10-27）提到 Forging Mold 与 Equipment Crafting 的 Main Option。
- **社区有实操细节**：上列 Steam 帖的玩家实测结论（ATK% 主属性、2 Crit Rate + 3 Crit DMG 符文、2 元素 + 3 Earthshatterer 套装、Defense Ignore 仍有争议）；1.1.0 后「Crit Rate 就是字面概率」。

**剔除的其它候选**：
- `Karma` 主题 —— 昨日（2027-01-01）已建 `karma-guide`，不重复；本页仅回链并在「Karma 属性行改动」里引用一句。
- 视角/锁定（`Auto-aim and target-locking system has not been fixed ?`、`Proposal to Improve the Lock-On System`、`Feedback : the camera and lock on is in this game is really bad...`、`Why is the camera lock on so low on enemies?`、`MEDIOCRE GAME AT BEST !`）—— 帖多但全部是「抱怨/提案」、无官方回应也无统一可写解法；`combat-guide` 偏向机制解释。证据偏意见，本轮不开新页；记入候选。
- 版本号/日期类、语音语言（昨日已建 `voice-language-guide`）、`system-requirements` / `save-file-corrupted-fix` 已有页 —— 不重复。
- `TRASH HERO QUEST!!!`（Ryza 最终 boss 难度）、`MEDIOCRE GAME AT BEST !` 等 —— 单帖/情绪贴，无稳定素材。
- 商店系统清单（system-inventory）：官方商店页未单列「属性/符文/重铸」系统；1.1.0 补丁的 Training Ground 与 Sub-Option 已写进本页。

**查重**：25 篇 slugs 全扫；`crit` / `crit rate` / `defense ignore` / `rune` / `stat priority` 只在 `karma-guide.md`（Crit 小注）、`kalsion-guide.md`（旧优先级）、`hero-builds-guide.md`（Charlotte 旧基准）、`save-file-corrupted-fix.md`（1.1.0 crit 改动 1 句）零星出现；无「属性优先级」独立页。新页 `stat-priority-guide` 不重复任何一篇。

## 2. 新页规格

- 文件：`dragonswordwiki/content/guides/stat-priority-guide.md`
- title（59 字符）：`DragonSword: Awakening What Stats to Stack After Update 1.1`
- description（151 字符）：`DragonSword: Awakening Update 1.1.0 reworked crit and Defense Ignore. See what stats to stack now, why old YouTube builds look wrong, and what to test.`
- updated / date：`2027-01-02`；version：`1.1`；category：`Equipment`
- H1：1 个（`# What Stats to Stack in DragonSword: Awakening After Update 1.1`）
- 首段：53 词（40–60，直答）
- 正文：lint 口径 **1,497 词**（800–1,500 区间内，无 `length` WARN）
- 非文字元素：
  1. 原创 SVG：`dragonswordwiki/public/images/dragonsword-stat-priority-1-1.svg`（1200×820，英文，`<title>`/`<desc>`，`xmllint --noout` 通过，0 CJK，程序化检查 0 行文字溢出盒/画布）+ 正文 `![alt](/images/dragonsword-stat-priority-1-1.svg)` + 图注
  2. 数据表：属性/堆叠建议 × 来源（表头 + 6 数据行）
- `related`：块状数组 6 个（equipment-guide / karma-guide / hero-builds-guide / endgame-guide / hero-unlock-guide / faq），均存在
- `sources`：Official ×5、Community ×9、Editorial ×1（满足 ≥2 独立来源 + ≥1 官方）
- internal links：equipment-guide / karma-guide / hero-builds-guide（3 条，存在）

## 3. 校验结果

| 检查 | 结果 |
|---|---|
| `node scripts/expansion-targets.mjs --verify dragonswordwiki` | ✅ exit 0（PV30=1025 状态=加码） |
| `node scripts/lint-guides.mjs dragonswordwiki` | ✅ exit 0（0 ERROR / 50 WARN；stat-priority-guide 0 WARN） |
| `node scripts/check-site-residue.mjs dragonswordwiki` | ✅ exit 0（无模板残留） |
| `node scripts/seo-check.mjs --site dragonswordwiki` | ✅ exit 0（ERROR 0 / WARN 51，与基线同；stat-priority-guide 无 WARN） |
| `cd dragonswordwiki && pnpm install --silent` | ✅ exit 0（ignore-build-scripts 提示不影响） |
| `cd dragonswordwiki && pnpm build` | ✅ exit 0（`/guides/stat-priority-guide` 生成；prerender HTML H1=1，title 正确，SVG 被引用，sitemap.xml 含该 slug） |
| `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh ./deploy-wiki-site.sh dragonswordwiki` | ✅ exit 0（2 次部署：04:11 与 04:14；alias 检查报「未知」，按内容级复核） |
| `node scripts/seo-check.mjs --site dragonswordwiki --live --report logs/seo-fix-dragonswordwiki.md` | ✅ exit 0（ERROR 0 / WARN 64，与基线同；stat-priority-guide 无 WARN） |
| `node scripts/check-ad-slots.mjs dragonswordwiki --live` | ✅ exit 0（1 站通过） |
| 线上 `GET /guides/stat-priority-guide`（`dig +short @1.1.1.1` → `--resolve`） | ✅ HTTP 200，`<h1>` = 1，`<title>` = `DragonSword: Awakening What Stats to Stack After Update 1.1 · DragonSword Wiki`，新文案在页内、≥1 `<table>`、SVG 已嵌入 |
| 线上 `GET /images/dragonsword-stat-priority-1-1.svg` | ✅ HTTP 200，`image/svg+xml` |
| 线上 `GET /sitemap.xml` | ✅ 含 `https://dragonswordwiki.vercel.app/guides/stat-priority-guide`（34 loc） |

## 5. QA（quick，仅新页）

- **虚构检测**：正文 33 条引文逐条在 2027-01-02 抓取原件中命中（`news.json` 全量 106 条 Steam 公告、`threads/` 30+ 帖 HTML、`ama.txt`、`wiki_gear_karma.html`）。官方原句（`We've reworked the critical hit formula so that critical hits now occur exactly at your Critical Rate.`、`monsters' critical resistance has been removed entirely`、`As the way Defense Ignore applies to damage has changed…`、`Max HP reduced by up to 44%, based on giant boss monsters`、`Status Effect Additional Attack Power Increase`、`Eileen — Critical Damage buff obtainable via Vanguard Banner with Exclusive Karma equipped: 50% → 20%`、`Sion — Critical Rate buff obtainable via Justice Fall: 20% → 10%`、Training Ground 的 Edric / Ogre dummy / Backspace / LB+Menu 等）逐字命中 1.1.0 补丁。没有编造数值或日期。无 🔴。
- **初检抓到的 3 处「引文是转述而非逐字」已改回原文**（`had a 20% critical hit chance, whereas mine is only 5%`、`I dont change any gear or gem on old teams and they show themselves still good`、Katie 帖按原文用 `…` 断开），复检 0 处不符。
- **一致性**：明确写明 `kalsion-guide.md` 的旧优先级「written pre-1.1.0」、`karma-guide` 只有旧 crit 小注；不冲突。`hero-builds-guide` 的 Charlotte 80%/150% 基准仍是旧口径（未改，属既有页，按规则不动其它页）。
- **诚实标注**：属性优先级的每条社区结论均标 community-reported（「Steam Community threads, not from an official patch note」）；Defense Ignore 两派并列；官方未公布新优先级写进「What the Official Sources Do and Do Not Say」；无 `[Unconfirmed]` 需要（未用到该标记）；全页 0 个汉字。
- **模板残留**：无 TODO/FIXME/TBD；related 为块状数组；residue exit 0；正文无竞品截图/AI 假图（只有原创 SVG）。
- **非文字元素**：原创 SVG + 6 数据行表格。
- **结论：PASS**（0 阻断 / 0 警告）

## 4. 提交（交给主 Agent）

- 新文件：`dragonswordwiki/content/guides/stat-priority-guide.md`、`dragonswordwiki/public/images/dragonsword-stat-priority-1-1.svg`、`logs/expand-dragonswordwiki-2027-01-02.md`（`logs/seo-fix-dragonswordwiki.md` / `logs/deploy-log.jsonl` 由脚本写）
- 建议 commit：`feat(expand): dragonswordwiki +1 stat-priority-guide (feedback-driven)`
- 未 push；未动 `lib/seo-config.ts` / `lib/adsterra-zones.ts` / 其它站点 / 其它 guide 页 / `logs/expand-daily.json`；git add 时注意 `public/images/*.svg` 需 `git add -f`（全局 gitignore 的 `Public/` 规则）。

## 补充备注

- 第 3 节留空编号为沿用昨日记录结构（§3 校验 / §5 QA）。
- 首次部署后二次修改引文又重部署一次；两次 deploy-log 均 ok。
- 抓取原件临时目录：`/tmp/dragonsword-expand-2027-01-02/`（含 `topics_all.txt`、`threads_dump.json`、`news.json`、`ama.txt`、`reviews/`）。
