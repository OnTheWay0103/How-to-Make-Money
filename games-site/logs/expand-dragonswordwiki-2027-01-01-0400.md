# 扩充记录 — dragonswordwiki（2027-01-01 04:00 轮）

> 任务编号：expand-dragonswordwiki-2027-01-01-0400
> 站点：`dragonswordwiki`（DragonSword: Awakening，HOUND13，Steam appid 4570720；host dragonswordwiki.vercel.app）
> 结果：built（新增 1 页；站点 23 → 24 篇）
> 前置：`node scripts/expansion-targets.mjs --verify dragonswordwiki` → `✅ dragonswordwiki 在本轮可扩清单内：PV30=1009 状态=加码`（exit 0）

## 1. 选题依据

2027-01-01 抓取：Steam 讨论区 General 列表（`fp=0/15`，279 active topics）+ Bug Reports（/4）+ Guides & Tips（/2）+ FAQ（/7）+ Suggestions & Feedback（/6）各 1 页；Steam 讨论区搜索（本轮可用）跑 `voice` / `language` / `japanese` / `change language` / `difficulty` 5 个词；Steam News API 全量 106 条（官方 96 条，最新 2026-12-30 `[Sale] 500K Copies Celebration`）；Steam appdetails（appid 4570720，cc=us，l=english，2027-01-01 直抓）；Steam reviews 页面 mostrecent / toprated（各 10 条，JSON API 302 未用）；SteamDeckHQ / Noisy Pixel 报道（2027-01-01 直抓）；社区 wiki `dragonswordawakening.wiki`（/guides/ 列表 + launch-bugs 页，**无 voice 页**）；Reddit 本机 403 未用（WebSearch 可见 r/FuckTAA 的 TAA 帖等，仅作线索未写）；GSC 数据 `logs/gsc-raw.json`（窗口 2026-12-02→12-29，dragonswordwiki 300 queries）里**无 voice/language 查询**。

| 面 | 层级 | URL | 抓取日期 | 关键内容 |
|---|---|---|---|---|
| Steam 公告 — `Update Notes 1.2.0`（app 4570720，2026-12-17 02:00 UTC） | Official | https://store.steampowered.com/news/app/4570720/view/671762808035082377 | 2026-12-17 发布；2027-01-01 经 ISteamNews 读取 | `■ New Voice Languages / [Voice Language] Added English and Chinese voice-overs / When launching the game for the first time after the update, you can choose Korean, English, or Chinese as your voice language / Voice language can be changed in [Options]`；`■ Localization / [Text Language] Improved awkward translations based on new content translations and player reports / Added Italian text support, which can be selected in [Options]`；Bug Fixes 含 `Theresia's grilling voice line did not play`、`adjusted the volume of Ryza's cooking sounds`、`Fixed an issue where some hero voice lines played even when the volume was turned off` |
| Steam 公告 — `English & Chinese Voice-Overs Now Available`（2026-12-18 00:05 UTC） | Official | https://store.steampowered.com/news/app/4570720/view/661629802033185234 | 2026-12-18 发布；2027-01-01 直抓公告页 + News API | `English and Chinese voice-overs have been added with Update 1.2! Frequently requested since launch...`；`■ How to Change Voice Language ... you can change it anytime in Options → Voice Language.`；`The English voice-over was recorded based on our newly improved English translation.`；`A Japanese re-translation and Japanese voice-over are currently in the works, and we'll share more as soon as they're ready.` |
| Steam 公告 — `Thank You for 500,000 Copies Sold`（2026-12-29 09:28 UTC） | Official | https://store.steampowered.com/news/app/4570720/view/1852363463774138 | 2026-12-29 发布；2027-01-01 经 ISteamNews 读取 | CEO Ropie（Park Jungsic）年终信：`We will also deliver the results of the Japanese voice-over and re-translation we promised.`；同信确认 500,000 copies sold 与 PS5 / Switch 2 版本准备中 |
| Steam appdetails（appid 4570720） | Official | https://store.steampowered.com/app/4570720/ | 2027-01-01 直抓（cc=us, l=english） | `supported_languages`: `English*, Japanese, Korean*, Simplified Chinese*, Traditional Chinese*, French, German, Spanish - Spain, Russian, Thai, Portuguese - Brazil, Italian` + `*languages with full audio support` → 全语音：English / Korean / Simplified Chinese / Traditional Chinese；文本语言 11 个 |
| Steam 公告 — `Post-Launch Roadmap & Q&A — Stream #4 Recap`（2026-06-19） | Official | https://store.steampowered.com/news/app/4570720/view/1835871199306222 | 2026-06-19 发布；2027-01-01 经 ISteamNews 读取 | `Q. Will Japanese voice-over be added? We'd love to, but due to cost and time constraints we couldn't include it at launch. If results allow after release, we'd like to prepare it — though we can't make a firm commitment at this point.` |
| Steam 公告 — `DragonSword : Awakening — Answering Your Questions! [FAQ]`（2026-04-13） | Official | https://store.steampowered.com/news/app/4570720/view/1829528821314974 | 2026-04-13 发布；2027-01-01 经 ISteamNews 读取 | `Is Korean the only voiced language? Currently, only Korean voice acting is supported. We are reviewing the possibility of adding additional voice language support in the future.` |
| Steam 讨论（置顶）— `Languages for voiceovers?`（General，244 回复） | Community | https://steamcommunity.com/app/4570720/discussions/0/802344445710316488/ | 首条回复 2026-04-10，末条 2026-06-10；2027-01-01 抓取 | OP 问是否只会有韩语、会不会加英/中/日；staff 回复 `Unfortunately, as for voice support, we only have plans to provide Korean dubbing.`；回复有 `Please add English VA`、`JP if possible please.`、`add every possible language known to humans` |
| Steam 讨论 — `Why do English speakers want a Japanese dub?`（General，33 回复） | Community | https://steamcommunity.com/app/4570720/discussions/0/738188080312315016/ | 首条回复 2026-11-15，末条 2026-12-09；2027-01-01 抓取 | 玩家讨论为何大量英文用户要日语配音（`Japanese just sounds better, probably from watching so much anime`） |
| Steam 讨论 — `Terrible voices!`（General，5 回复） | Community | https://steamcommunity.com/app/4570720/discussions/0/743820756921709890/ | 首条回复 2026-12-20，末条 2026-12-21；2027-01-01 抓取 | OP 静音全部语音，称 `the English version—which is the only one that's even remotely passable—is still really bad`；回复指出 `they've tied the vocal effort for the character's attacks to the same volume control as the dialogue` |
| Steam 讨论 — `Title: Dialogue voices suddenly stopped working`（General，3 回复） | Community | https://steamcommunity.com/app/4570720/discussions/0/743820496266826475/ | 首条回复 2026-12-19；2027-01-01 抓取 | OP：`I suddenly lost all dialogue voices... Music and sound effects still work. Character voices during combat still work. NPC dialogue and cutscene voices are completely silent.`；回复 `Because not all scenes and interactions are voiced.`、`only main story scenes are fully voiced`；OP 自解 `i had to turn off the option too hear sound if i tab out of the game` |
| Steam 讨论 — `Changing Voiceover`（General，0 回复） | Community | https://steamcommunity.com/app/4570720/discussions/0/582804934666335429/ | 2026-08-09 发帖；2027-01-01 抓取 | OP：`When the game booted i got a menu popup saying something about language/voice, The game was unfocused so i pressed the game window and the box disappeared, Anyone know how i can open it again?` |
| SteamDeckHQ 报道 | Community（媒体） | https://steamdeckhq.com/news/dragonsword-awakening-1-2-update-3-new-heroes/ | 2026-12-18 发布（datePublished 2026-12-18T09:09:45-06:00）；2027-01-01 抓取 | `The game was released with only Korean voices, and I thought it would stay this way.`；`the biggest surprise with this update comes from the new voiceovers` |
| Noisy Pixel 报道 | Community（媒体） | https://noisypixel.net/dragonsword-awakening-update-1-2-0-new-characters-english-voice-acting-patch-notes/ | 2026-12-16 发布；2027-01-01 抓取 | 引 1.2.0 补丁全文，含 New Voice Languages 段（交叉核对用） |
| Steam reviews（mostrecent / toprated 各 10 条，英文） | Community | https://steamcommunity.com/app/4570720/reviews/ | 2027-01-01 抓取 | mostrecent 含 12-31 评论提语音质量（`what you hear and what you read`）；12-30 负评提主线性任务难度与 AI 翻译等（与 voice 无关） |
| 社区 wiki `dragonswordawakening.wiki` | Community | https://dragonswordawakening.wiki/guides/ | 2027-01-01 抓取 | /guides/ 列表 75 条路径，无 voice / language 页；launch-bugs 页 `voice` 0 命中 |
| GSC（`logs/gsc-raw.json`，窗口 2026-12-02→12-29） | 站内数据 | — | 2027-01-01 读取 | dragonswordwiki（16012 曝光 / 592 点击）300 queries 中无 voice/language/dub/audio 查询；本轮依据为**官方 1.2 新功能（12-17）+ 244/33 回复高频讨论 + 站内 0 覆盖**，非 GSC gap |

**所选问题**：**「DragonSword: Awakening 的语音语言（voice language）怎么改、有哪些配音、日语配音什么时候来」** —— 证据强度：
- **官方（Official）**：6 条官方源 —— 1.2.0 补丁 + 12-18 语音公告（`Options → Voice Language` 原话）+ 12-29 500K 信（日语配音仍在 promise）+ 商店语言列表 + 6-19 Stream #4 Recap 与 4-13 FAQ（日语/韩语语音历史）；另 1.2.1（12-23）只提 `Removed the 'Scenario Cutscene' setting from Options → Graphics`，不说 voice。
- **社区（Community）**：12-18 起 5 个讨论帖（244 回复的 pinned 置顶、33 回复的日配讨论、5 回复的 `Terrible voices!`、3 回复的 dialogue 失声、0 回复的 `Changing Voiceover`）+ SteamDeckHQ 报道 + Steam reviews —— ≥6 个独立社区来源。
- **为什么选它**：**高频**（244 + 33 回复两帖，且 1.2.0 公告称 `frequently requested since launch`）、**具体**（是一个能逐条回答的操作问题：菜单路径、可选语言、日语进度）、**站内完全未覆盖**（既有 23 篇 guide 全站 grep `voice|voiceover|dub|subtitle|language|japanese` 0 命中；`korean` 仅 2 处在 `beginner-guide` / `faq` 作「South Korean studio」；`hero-unlock-guide` 仅提 1.2.0 新英雄，不涉及语音）、**有实操信息**（`Options → Voice Language`、首次启动弹窗、文本语言独立、主线性剧情才配音、静音/失声的 community 修复）。
- **剔除的其它候选**：
  - 「Why do English speakers want a Japanese dub?」（33 回复）—— 与本页同主题，作为来源引用，不单独开页。
  - 「Eona's Legacy Bug」「anyone else having freezing issues?」「Screen freezes after playing for about an hour」—— 12-28~12-31 新帖，0–4 回复，无官方回应，单帖太薄。
  - 「Gradual FPS drop to 30 and below inside the Esc menu across all tabs」（2 回复，12-25）—— 单帖，`system-requirements` 已覆盖性能话题；无官方源。
  - 「[Bug] Logan's Response Skill B deals lower damage than expected」（0 回复，12-29）、「In current patch, 2 different Electric Karmas have exact same Trait Effect」（0 回复，12-28）—— 1.2 新英雄数值 bug，0 回复，无官方回应，单帖。
  - 「Ryza Hero Quest」「[Bug] Ryza Hero Quest」「World Boss Bug - Unplayable」—— 0 回复，单帖，`hero-unlock-guide` / `quest-guide` 邻近。
  - 「please add more male characters!」（88 回复，12-31）—— 愿望帖（feature request），无官方回应，不是可确认的「问题」。
  - 「hope new dlc pricing wont be the standard」（8 回复，12-31）—— 观点帖，`dlc-addons-guide` 已有 DLC 主题。
  - 「Will my old gtx 1060 mobile be able to run this game?」（2 回复，12-31）—— `system-requirements` 已覆盖。
  - 「Firefly Forest puzzle?」（5 回复，12-29）—— 单帖小谜题，无官方源。
  - 「Seeking a Hero: Proceed with the Hero's Trial」（2 回复，12-29，OP 自己解决）—— 单帖，与 `hero-unlock-guide` 邻近。
  - 「Texture / motion blur / TAA」（WebSearch 见 r/FuckTAA 帖）—— 未取得可直接引用的原始页（Reddit 403），且无官方源，不写。
  - 「difficulty / nightmare bosses」（12-30 负评）—— 与 `boss-guide` / `endgame-guide` 邻近，且单条评论。
  - 「English dub in 2026?」（243 回复，7-21 发帖）—— 已由 1.2.0 实现（E 文公告），是历史背景，可作为来源不单独成页（本页未收它，避免与 244 帖重复）。

**查重**（站内 23 篇，全站 grep `voice` / `voiceover` / `dub` / `subtitle` / `language` / `japanese` 在 content/, app/, components/, lib/ 全部 0 命中；`korean` 只在 `beginner-guide` / `faq` 作「South Korean studio」出现 2 处，与语音无关）：
- `hero-unlock-guide`：只写 1.2.0 的 Jerome / Veronica / Logan 解锁与 Ryza Hero Quest，**无** voice 内容。
- `faq`：game basics / heroes / combat / familiars / multiplayer / technical，无 voice/language 条目。
- `system-requirements`：PC 配置与性能，无 voice。
- 新页只回答 voice language（有什么配音、在哪改、日语进度、哪些场景有配音、音量/失声 community 现象），不重复任何既有页；正文回链 `hero-unlock-guide` / `faq` / `system-requirements`，`related` 6 个。

## 2. 新页规格

- 文件：`dragonswordwiki/content/guides/voice-language-guide.md`
- title（60 字符）：`DragonSword: Awakening Voice Language: How to Change the Dub`
- description（154 字符）：`DragonSword: Awakening added English and Chinese voice-overs in Update 1.2. How to change the voice language in Options and when the Japanese dub arrives.`
- 字数：lint 口径 **1,288 词**（≥1,200）；首段 **42 词**（40–60）。
- H1：正文 1 个 markdown `#`；线上渲染 H1 = 1；H2 8 / H3 3（含模板 Related Guides / Verification / On this page 的 h3 与 h2，无跳级）。
- 非文字元素：原创 SVG `public/images/dragonsword-voice-language-flow.svg`（1200×760，英文，`<title>`/`<desc>`，0 CJK，xmllint OK，6,554 bytes，Chrome headless getBBox 量测 36 个 text 无溢出/无贴边）+ 2 张数据表（表 1「Voice language / Status / Added in / Notes」头+4 数据行=5 `<tr>`；表 2「Setting / What it changes / Options」头+3 数据行=4 `<tr>`；合计 9 `<tr>`）；无竞品截图、无 AI 假游戏画面。
- related（块状数组，6 个均存在）：`hero-unlock-guide` / `faq` / `system-requirements` / `save-file-corrupted-fix` / `beginner-guide` / `dlc-addons-guide`
- 正文站内链接：3 处 / 3 个落点（`hero-unlock-guide`、`faq`、`system-requirements`，均存在）
- 未改任何既有页（无 related 回填）

## 3. 来源清单（frontmatter `sources` 13 条 = Official 6 + Community 6 + Editorial 1）

- **Official ×6**：Steam 公告 `Update Notes 1.2.0`（12-17）；`English & Chinese Voice-Overs Now Available`（12-18）；`Thank You for 500,000 Copies Sold`（12-29）；Steam appdetails 语言列表（2027-01-01 直抓）；`Post-Launch Roadmap & Q&A — Stream #4 Recap`（06-19）；`Answering Your Questions! [FAQ]`（04-13）。
- **Community ×6**：Steam 讨论 `Languages for voiceovers?`（244 回复，pinned）；`Why do English speakers want a Japanese dub?`（33 回复）；`Terrible voices!`（5 回复）；`Title: Dialogue voices suddenly stopped working`（3 回复）；`Changing Voiceover`（0 回复，2026-08-09）；SteamDeckHQ 报道（12-18）。
- **Editorial ×1**：汇总、两张表、SVG 与 FAQ 综合。
- **引文核对**：本地抓取原件（`/tmp/ds-20270101/`：`news.json` 106 条、`appdetails.json`、`ann_voice.html`、`ann_120_en.html`、`t_voiceover.html`、`t_jp_dub_why.html`、`t_terrible_voices.html`、`t_dialogue_stopped.html`、`t_changing_vo.html`、`sdhq.html`、`reviews_mostrecent.html` 等）逐条核对（见 `logs/qa-dragonswordwiki-quick.md` §2.1 的 21 项表），全部命中；未点名任何玩家 ID，未编造开发者回复。

## 4. 验证结果

| 项 | 命令 | 结果 |
|----|------|------|
| 前置 verify | `node scripts/expansion-targets.mjs --verify dragonswordwiki` | ✅ exit 0，`PV30=1009 状态=加码` |
| lint（改动页） | `node scripts/lint-guides.mjs dragonswordwiki --changed` | ✅ exit 0，`1 篇（本次改动）`，`全部通过 ✅`（0 ERROR / 0 WARN） |
| 模板残留 | `node scripts/check-site-residue.mjs dragonswordwiki` | ✅ `✓ dragonswordwiki 无模板残留`，exit 0 |
| 本地 seo-check | `node scripts/seo-check.mjs --site dragonswordwiki` | ✅ exit 0，ERROR 0 / WARN 51（均存量；新页 0 条） |
| 本地广告位 | `node scripts/check-ad-slots.mjs dragonswordwiki` | ✅ exit 0，通过 1 / 失败 0 |
| 本地 build | `cd dragonswordwiki && pnpm build` | ✅ exit 0，37 个静态页，含 `/guides/voice-language-guide`；`.next/server/app/guides/voice-language-guide.html`（72,633 bytes）h1=1、h2=8、h3=3、table=2、tr=9、SVG 引用 2、`container-` 2、canonical 指向自身；sitemap.xml.body 32 条 `<loc>` 含该 slug |
| 部署（第 1 次） | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh ./deploy-wiki-site.sh dragonswordwiki` | ✅ exit 0，`dragonswordwiki-og1dxlkhf-zhaoq0103s-projects.vercel.app`；`logs/deploy-log.jsonl` 04:16:20 `status:"ok"`；`vercel inspect` 三次取不到 alias（并发部署已知现象），按内容级验证补证 |
| 部署（第 2 次，正文 4 处措辞精修后：`re-translation` 不引申「原文不是日文」、音量 slider 限定为 thread 观察、`most frequently requested`、`pre-launch FAQ`） | 同上 | ✅ exit 0，`dragonswordwiki-ltee1f5j7-zhaoq0103s-projects.vercel.app`；04:18:37 `status:"ok"`；线上复核新措辞 4/4 命中（`existing Japanese text is being redone` / `that thread points to no separate slider` / `pre-launch FAQ` / `most frequently requested missing language`），页面 72,996 bytes 双 IP 200 |
| 线上验证（新页） | `dig +short @1.1.1.1 dragonswordwiki.vercel.app`（64.29.17.195 / 216.198.79.195）+ `curl --resolve ... /guides/voice-language-guide` | ✅ HTTP 200（72,998 bytes，双 IP 均 200）；`<title>` = `DragonSword: Awakening Voice Language: How to Change the Dub · DragonSword Wiki`；description 154 字符；H1=1；H2=8；H3=3；table=2；`<tr>`=9；SVG 引用 2；`container-` 2；canonical = `https://dragonswordwiki.vercel.app/guides/voice-language-guide`；正文含 `Options → Voice Language`、`in the works`、`newly improved English translation`、`main story scenes are fully voiced`、`frequently requested since launch` |
| 线上验证（SVG） | 同上抓 `/images/dragonsword-voice-language-flow.svg` | ✅ HTTP 200，`image/svg+xml`，6,554 bytes，与本地文件 diff 一致 |
| sitemap | 生产域 `/sitemap.xml` | ✅ HTTP 200，5,447 bytes，32 条 `<loc>`，含 `/guides/voice-language-guide` |
| /guides 列表 | 生产域 `/guides` | ✅ HTTP 200（84,084 bytes），含 `voice-language-guide` |
| 首页 | 生产域 `/` | ✅ HTTP 200 |
| seo-check（线上） | `node scripts/seo-check.mjs --site dragonswordwiki --live --report logs/seo-fix-dragonswordwiki.md` | ✅ **exit 0**，ERROR 0 / WARN 64（均存量：P-DESC-LEN×20、P-WORDS×18、P-TITLE-LEN×6、L-TITLE-LEN×5、P-LEAD-LEN×4、L-DESC-LEN×4、L-CANONICAL×4、P-INTERNAL×2、S-CANONICAL-STATIC×1；新页 0 条 WARN / 0 条 ERROR）；无结构层 ERROR；报告头日期为脚本 UTC 输出 `2026-12-31` |
| 广告位（线上） | `node scripts/check-ad-slots.mjs dragonswordwiki --live` | ✅ exit 0，`共 1 站，通过 1，失败 0` |
| SVG 文本溢出量测 | Chrome headless getBBox 逐 text 量测（36 个 text） | ✅ 0 处溢出/贴边（max right 1166 / max bottom 705，全部在 1200×760 内，且各 text 均在所属容器框内） |
| 字数 / 首段 | lint 公式 | ✅ 1,288 词；首段 42 词 |

## 5. QA（quick，仅新页）

- 见 `logs/qa-dragonswordwiki-quick.md`：**PASS**，0 🔴 阻断。
- **虚构检测**：新页 21 项断言逐条在抓取原件命中（1.2.0 补丁 New Voice Languages 段、12-18 公告 `Options → Voice Language` 与日语段、12-29 CEO 信的日语承诺、商店 `supported_languages` 全语音星标、4-13 FAQ 韩语只有、6-19 Stream #4 的日语未上线、244 回复 pinned 帖 staff 回复、33 回复日配帖、5 回复 Terrible voices!、3 回复 dialogue 失声帖、Changing Voiceover 的「box disappeared」、SteamDeckHQ 与 reviews 引文）—— 无编造角色/数值/开发者回复。
- **一致性**：Update 1.2.0 日期（December 17, 2026）与 `hero-unlock-guide` 一致；全站 23 篇无 voice/language 覆盖 → 新页无重复意图。
- **诚实标注**：Community 说法（main story only voiced、attack voice 与 dialogue 共用音量滑块、tab-out 修复）明写 community-reported；「As of January 1, 2027, no release date has been published」带日期；未写「已修复」。
- **模板残留**：`check-site-residue` exit 0；无 TODO/FIXME/TBD；无 Hugo shortcode；related 块状；0 CJK。

## 6. 备注 / 待主 Agent 处理

- **未 git commit / push**（按任务要求，主 Agent 统一提交）。本次新增工作区文件：`dragonswordwiki/content/guides/voice-language-guide.md`（新）、`dragonswordwiki/public/images/dragonsword-voice-language-flow.svg`（新，目录 `public/images/` 新建）、`logs/expand-dragonswordwiki-2027-01-01-0400.md`（本文件）、`logs/qa-dragonswordwiki-quick.md`（新）。
- **`public/images/` 新目录需一并提交**：`git check-ignore -v dragonswordwiki/public/images/dragonsword-voice-language-flow.svg` → exit 1（未被忽略，与 `godzillameleewiki/public/images/*.svg` 同情况，已跟踪）；`git status` 显示 `?? games-site/dragonswordwiki/public/images/`，主 Agent 提交时把该目录加入暂存即可（与既有 `public/*.svg` 同规则）。
- **工具顺带改动的 logs/**：`logs/deploy-log.jsonl` 追加 2 行（04:16:20、04:18:37 dragonswordwiki `status:"ok"`）；`logs/seo-fix-dragonswordwiki.md` 被 `--report` 重写（日期 2026-12-31，ERROR 0 / WARN 64，无新页条目，与 git 原版不同处仅是 WARN 计数/日期）。
- **并发进程动过的文件（非本轮）**：`keyword-results/*`、`logs/daily-scan-*`、`logs/seo-fix-cpm2wiki.md`、`logs/seo-fix-shiftatmidnightwiki.md`、`logs/ledger-sync-log.jsonl`、其它站的 `expand-*` / `qa-*` —— 都不属本轮，未触碰。
- **未触碰**：`lib/seo-config.ts`、`lib/adsterra-zones.ts`、`dashboard/lib/sites.ts`、其他站点目录、`keyword-results/*`、`CANDIDATE-POOL.md`、`logs/expand-daily.json`、`STATS-游戏站点统计.md`、`build-history.json`、`logs/qa-report.md`；未改任何既有攻略页。
- **网络**：store.steampowered.com 经 `--resolve 23.193.226.117` 可达（appdetails 200、news view 200）；api.steampowered.com 经 `23.44.5.16` 可达（ISteamNews 200）；steamcommunity.com 经 `23.193.225.9` 可达（讨论区 200、搜索 200、公告页 200、reviews 页 200）；Steam reviews JSON API（appreviews）302 未用；Reddit JSON 403 未用；`dragonsword-awakening.hound13.com` 官方站 200（韩文 1.2.0 新闻 /news/9/ 可读）；SteamDeckHQ / Noisy Pixel / `dragonswordawakening.wiki` 200；4gamers 超时未用。
- **本轮抓取原件在 `/tmp/ds-20270101/`**（仓库外临时目录，未删）。
- **部署 2 次**：第 1 次 04:16:20（初版）、第 2 次 04:18:37（正文 4 处措辞精修后），均 `status:"ok"`；`vercel inspect` 三次取不到 alias（本轮多站并发部署的已知现象），按内容级验证补证：双 IP 新页 200 + H1=1 + canonical 自指 + SVG diff 一致 + sitemap/guides 含 slug；第 2 次后复核线上新措辞 4/4 命中，并复跑 `seo-check --live` exit 0（ERROR 0 / WARN 64）、`check-ad-slots --live` exit 0、sitemap 32 条含 slug、SVG 200。
- **潜在双向内链**：新页回链 `hero-unlock-guide` / `faq` / `system-requirements` 3 页；未改既有页（按「只新增，不改既有页」）。若主 Agent 想加速，可在 `faq` 的 Technical 段或 `hero-unlock-guide` 的 1.2.0 段加一条链到新页。
- **未发现结构层 ERROR**。`logs/seo-fix-dragonswordwiki.md` 由 `--report` 覆盖生成（日期 2026-12-31，ERROR 0 / WARN 64，无新页条目）。
