# QA Report — dragonswordwiki — 2027-01-01（quick）

## 执行摘要

- 模式: quick（仅新页 1 篇）
- 范围: 1 站 1 篇新增 guide（`voice-language-guide.md`）+ 1 个原创 SVG
- 结果: ✅ **PASS**（🔴 阻断 0，🟡 警告 0 新增）

## 审核对象

- 文件: `dragonswordwiki/content/guides/voice-language-guide.md`
- 标题: "DragonSword: Awakening Voice Language: How to Change the Dub"（60 字符，40–60）
- 描述: 154 字符（140–160）
- H1: 1 个（md `#` ×1；线上渲染 `<h1>` = 1）；H2 8 / H3 3（含模板相关推荐）
- 首段: 42 词（40–60，直接给答案）
- 正文: lint 口径 **1,288 词**（下限 1,200；无 `P-WORDS` WARN）
- 非文字元素: 原创 SVG `public/images/dragonsword-voice-language-flow.svg`（1200×760，英文，`<title>`/`<desc>`，xmllint 通过，6,554 bytes，0 CJK，Chrome headless getBBox 量测 36 个 text 无溢出 / 无贴边）+ 2 张数据表（表 1「Voice language / Status / Added in / Notes」头+4 数据行 = 5 `<tr>`；表 2「Setting / What it changes / Options」头+3 数据行 = 4 `<tr>`；合计 9 `<tr>`）
- `related`: 块状数组 6 个 slug，均已确认存在（hero-unlock-guide / faq / system-requirements / save-file-corrupted-fix / beginner-guide / dlc-addons-guide）
- `sources`: Official ×6、Community ×6、Editorial ×1（满足 ≥2 独立来源 + ≥1 官方）

## Phase 2 — 内容审查

### 2.1 虚构检测（引文核对）

逐项核对新页面用到的引文与事实，均可在 2027-01-01 抓取的 Steam News API / 公告页 / 商店 appdetails / Steam 讨论页 / SteamDeckHQ 原文中找到（本地抓取原件在 `/tmp/ds-20270101/`，`news.json` = News API 全量 106 条 / 官方 96 条，最新官方 2026-12-30 07:01 UTC）：

| 断言 | 判定 | 依据 |
|---|---|---|
| 「Update 1.2.0 (December 17, 2026) added English and Chinese voice-overs」 | ✅ 官方原文 | News API `Update Notes 1.2.0`（2026-12-17 02:00 UTC）`■ New Voice Languages / [Voice Language] Added English and Chinese voice-overs` |
| 「When launching the game for the first time after the update, you can choose Korean, English, or Chinese as your voice language」 | ✅ 逐字命中 | 同上；亦见 `English & Chinese Voice-Overs Now Available` 公告 |
| 「Voice language can be changed in [Options]」/「you can change it anytime in Options → Voice Language」 | ✅ 逐字命中 | 1.2.0 公告原文 + 12-18 公告 `How to Change Voice Language` 段 |
| 「frequently requested since launch」 | ✅ 逐字命中 | `English & Chinese Voice-Overs Now Available`（2026-12-18 00:05 UTC） |
| 「the English voice-over was recorded based on our newly improved English translation」 | ✅ 逐字命中 | 同上（页面引作 "newly improved English translation"） |
| 「A Japanese re-translation and Japanese voice-over are currently in the works」 | ✅ 逐字命中 | 同上 |
| 「We will also deliver the results of the Japanese voice-over and re-translation we promised.」 | ✅ 逐字命中 | `Thank You for 500,000 Copies Sold`（2026-12-29 09:28 UTC，CEO Ropie / Park Jungsic 信） |
| 「Currently, only Korean voice acting is supported.」 | ✅ 逐字命中 | `Answering Your Questions! [FAQ]`（2026-04-13，News API） |
| 「couldn't include it at launch」 | ✅ 逐字命中（子串） | `Post-Launch Roadmap & Q&A — Stream #4 Recap`（2026-06-19）：`due to cost and time constraints we couldn't include it at launch` |
| 「English, Korean, Simplified Chinese and Traditional Chinese carry the asterisk for 'languages with full audio support'」 | ✅ 官方数据 | appdetails `supported_languages`：`English*, Japanese, Korean*, Simplified Chinese*, Traditional Chinese*, French, German, Spanish - Spain, Russian, Thai, Portuguese - Brazil, Italian` + `*languages with full audio support` |
| 「Improved awkward translations based on new content translations and player reports」 | ✅ 逐字命中 | 1.2.0 公告 `■ Localization / [Text Language]` |
| 「Added Italian text support, which can be selected in [Options]」 | ✅ 逐字命中 | 同上（1.2.0 公告页） |
| 「Theresia's grilling voice line did not play」「adjusted the volume of Ryza's cooking sounds」 | ✅ 逐字命中 | 1.2.0 公告 Bug Fixes 段 |
| 「Fixed an issue where some hero voice lines played even when the volume was turned off」 | ✅ 逐字命中 | 同上 |
| 讨论帖「Languages for voiceovers?」244 回复 + staff 回复 `we only have plans to provide Korean dubbing` | ✅ 逐字命中 | `discussions/0/802344445710316488/`（pinned；`total_count:244`；staff 回复原文 `Unfortunately, as for voice support, we only have plans to provide Korean dubbing.`） |
| 讨论帖「Why do English speakers want a Japanese dub?」33 回复 | ✅ 核对 | `discussions/0/738188080312315016/`（`total_count:33`；首条回复 2026-11-15，末条 2026-12-09） |
| 讨论帖「Terrible voices!」5 回复；OP「the English version—which is the only one that's even remotely passable—is still really bad」；回复「tied the vocal effort for the character's attacks to the same volume control as the dialogue」 | ✅ 逐字命中 | `discussions/0/743820756921709890/`（首条回复 2026-12-20，末条 2026-12-21；`total_count:5`） |
| 讨论帖「Dialogue voices suddenly stopped working」3 回复；回复「Because not all scenes and interactions are voiced.」「only main story scenes are fully voiced」；OP fix「i had to turn off the option too hear sound if i tab out of the game」 | ✅ 逐字命中 | `discussions/0/743820496266826475/`（`total_count:3`；首条回复 2026-12-19） |
| 讨论帖「Changing Voiceover」（2026-08-09）「the box disappeared」 | ✅ 逐字命中 | `discussions/0/582804934666335429/`（OP 原文「the box disappeared」） |
| SteamDeckHQ「The game was released with only Korean voices」 | ✅ 逐字命中 | steamdeckhq.com 文章（datePublished 2026-12-18T09:09:45-06:00） |
| 1 条 late-December Steam review 「what you hear and what you read」 | ✅ 逐字命中 | Steam reviews mostrecent 页（Posted: 31 December，46.8 hrs） |

- **未点名任何玩家 ID**；未编造开发者回复（staff 回复只引讨论区原文一句）。
- **社区说法已标**：main story voiced / side not voiced、volume slider 抱怨、dialogue silent 的 tab-out 修复——正文中明确写成「players report」「One reply in that thread flags」等 community-reported 口径；官方部分逐字引公告。
- 无编造角色 / 武器 / 数值；无「已修复」断言（1.2.1 仅修「Removed the 'Scenario Cutscene' setting from Options → Graphics」与对话场景动画问题，本页未声称修复了 voice 问题）。

### 2.2 模板残留

- `node scripts/check-site-residue.mjs dragonswordwiki` → `✓ dragonswordwiki 无模板残留`，exit 0
- 新 md / SVG 0 CJK 字符；无 TODO/FIXME/lorem/TBD；无 Hugo shortcode；未引用他站游戏名或域名
- `node scripts/lint-guides.mjs dragonswordwiki --changed` → exit 0，`全部通过 ✅`

### 2.3 内部一致性

- 与 `hero-unlock-guide`（Update 1.2.0 = December 17, 2026，Jerome/Veronica/Logan）一致，日期未冲突
- 与 `faq`（Steam buy-to-play、$29.99 等）不发散；本页只写 voice 主题
- 与 `system-requirements` 无冲突（本页仅回链）
- 站内没有其它页写过 voice / language（全站 grep `voice` / `voiceover` / `dub` / `subtitle` / `language` / `japanese` 0 命中；`korean` 仅 `beginner-guide` / `faq` 的「South Korean studio」2 处），无重复意图

### 2.4 诚实标注

- 「main story only voiced」「volume slider tied」→ 写作 `players report` / `One reply ... flags`（Community）
- 「As of January 1, 2027, no release date has been published」→ 明写日期 + 检查依据（Steam announcements）
- 「check the official Steam announcements」→ 指路，不编造时间
- 「attack voice lines share the dialogue volume slider」→ 依据 5 回复的 thread，写作 `One reply in that thread flags ...; that thread points to no separate slider for combat shouts`（限定在该 thread 的社区观察，未写成官方事实）
- 「the existing Japanese text is being redone」→ 依据 12-18 公告 `A Japanese re-translation ... in the works`，措辞为 re-translation 改写，不引申为「原文不是日文」
- 「frequently requested since launch」为 12-18 公告原句，正文写作 `most frequently requested missing language` 属其同义转述

### 2.5 写作规格

| 项 | 值 | 判定 |
|---|---|---|
| title | 60 字符（40–60） | ✅ |
| description | 154 字符（140–160） | ✅ |
| H1 | md `#` ×1；渲染 `<h1>` ×1 | ✅ |
| H2 / H3 | 8 / 3（无跳级） | ✅ |
| 首段 | 42 词（40–60） | ✅ |
| 正文词数 | 1,288（lint 口径，≥1,200） | ✅ |
| 表格 | 2 张（5 + 4 `<tr>`，共 9 `<tr>`） | ✅ |
| 非文字元素 | 原创 SVG + 2 表 | ✅ |
| 内链 | 3 条 / 3 个落点（hero-unlock-guide、faq、system-requirements） | ✅ |
| related | 6 个存在 slug，块状数组 | ✅ |
| 批量痕迹 | 单篇新稿，非模板复制 | ✅ |

## 检查结果

| 检查 | 结果 |
|---|---|
| `node scripts/lint-guides.mjs dragonswordwiki --changed` | exit 0，0 ERROR / 0 WARN |
| `node scripts/check-site-residue.mjs dragonswordwiki` | exit 0，无模板残留 |
| `node scripts/seo-check.mjs --site dragonswordwiki`（本地） | exit 0，ERROR 0 / WARN 51（均存量） |
| `cd dragonswordwiki && pnpm build` | exit 0，37 静态页，含 `/guides/voice-language-guide`；sitemap 32 `<loc>` 含新 slug |
| `node scripts/check-ad-slots.mjs dragonswordwiki`（本地） | exit 0 |
| `node scripts/seo-check.mjs --site dragonswordwiki --live --report logs/seo-fix-dragonswordwiki.md` | exit 0，ERROR 0 / WARN 64（均存量；新页 0 条 WARN） |
| `node scripts/check-ad-slots.mjs dragonswordwiki --live` | exit 0，通过 1 / 失败 0 |

## 结论

**PASS**（无 ERROR、无虚构、无模板残留、无 CJK）。线上验证：`/guides/voice-language-guide` HTTP 200（64.29.17.195 / 216.198.79.195 双 IP），H1=1，canonical 自指，广告 `container-` ×2，sitemap 含 slug，SVG 200 且与本地 diff 一致。
