# REJECTED DRAFT — 素材源（每页 ≥2 源、≥1 官方）

> 抓取日期统一：**2026-12-22**（除另注）。层级：**A 官方**（O1–O6） / **B 社区**（B1–B9）。
> 对应矩阵：`keyword-results/rejecteddraft-matrix.md`（8 篇 P0 guide + `/faq` + `/tier-list`）。
> 所有事实逐条附 URL + 抓取日期；拿不到或官方未公布的写 **[Unconfirmed]**（见文末「事实缺口清单」）。
> 口径说明：Steam appdetails 用 `l=english&cc=us` 抓美元价与英文描述；Steam News 用 ISteamNews API（主 appid 4574820 全量 5 条；Demo appid 4762480 全量 0 条）；商店页 HTML 抓评测汇总、tag 票数、EA Q&A。
> 竞品/攻略站正文不作为事实来源（`docs/STRATEGY-内容生产.md` 3.1）：社区攻略站（B1/B2/B3/B4/B7/B8/B9）只用于「社区口径交叉核验」，与官方冲突时以官方为准；官方没有的精确数字在正文标 community-reported 或 [Unconfirmed]。

---

## 通用官方源（多页共用，A 级）

### O1：A 官方 — Steam 商店页 + appdetails API + EA Q&A
- URL：https://store.steampowered.com/api/appdetails?appids=4574820&l=english&cc=us ；https://store.steampowered.com/app/4574820/ ；Demo appid 4762480：`https://store.steampowered.com/api/appdetails?appids=4762480&l=english&cc=us`
- 抓取日期：2026-12-22（curl exit 0，HTTP 200；API `success: true`）
- 关键内容（字段原样摘录）：
  - `name`: **Rejected Draft**；`steam_appid`: **4574820**；`type`: game；`is_free`: false；`coming_soon`: false。
  - `developers`: ["**Kuzzi**"]；`publishers`: ["**KuzziGames**"]（自研自发同一人/品牌）。
  - `release_date`: {"coming_soon": false, "date": "**Nov 11, 2026**"}；genres 含 **Early Access**。
  - `price_overview`（US，2026-12-22）：`initial` **$12.99**（1299），`final` **$10.39**（1039），`discount_percent` **20**；商店页 HTML 显示 "SPECIAL PROMOTION! Offer ends 4 January"（20% off）；2026-10-29 官方公告写首发基础价 **$12.99 USD，24% launch discount running through November 24**；2026-11-15 第三方记录折后 $9.87（rejecteddraft.org）。
  - `platforms`: {"windows": true, "mac": true, "linux": true}。
  - `genres`: Casual, Indie, RPG, Simulation, Strategy, Early Access。
  - `categories`: Single-player; Steam Achievements; Adjustable Text Size; Camera Comfort; Color Alternatives; contrast controls; Custom Volume Controls; Mouse Only Option; Playable at Your Own Pace; Playable without Timed Input; Save Anytime; Touch Only Option; Steam Cloud; Steam Leaderboards; Family Sharing。**无 Multi-player / Co-op / Steam Workshop**。
  - `supported_languages`: English, German, Japanese, Polish, Russian, Simplified Chinese, Korean, Spanish - Latin America, French, Portuguese - Brazil, Italian（**11 种**；页面没有标 full audio）。
  - `recommendations.total`: **365**。
  - `demos`: [{"appid": **4762480**, "description": ""}]；`dlc`: [4762480]（Demo 独立 app 也在 dlc 字段列出；Demo 全量公告 0 条）。
  - `website`: **https://kuzzigames.com/**。
  - `short_description`: "Climb out of the trash and fight your way back to the artist who rejected you. Defeat sketches, steal their strengths, and begin a months-long incremental journey through an ever-growing web of stats, upgrades, prestige layers, automation, and absurd numbers. Easy to start, hard to master."
  - `pc_requirements.minimum`：OS Windows 7 or higher；Processor 1.1GHz；Memory 2 GB RAM；Graphics Any integrated graphics card with WebGL support；Storage 1 GB available space。`recommended`：Processor 2GHz；Memory 4 GB RAM；Storage 1 GB available space。
  - `mac_requirements.minimum`：macOS 10.15 (Catalina) or later；1.1GHz；2 GB RAM；Metal capable GPU；1 GB。recommended：2GHz；4 GB RAM；1 GB。
  - `linux_requirements.minimum`：Ubuntu 20.04 LTS；1.1GHz；2 GB RAM；OpenGL 3.0+ compatible；1 GB。recommended：4 GB RAM；1 GB。
  - 商店页 "About This Game" 要点（原文摘录）："YOU DIDN'T MAKE THE CUT / Your creator took one look at you and threw you in the wastebasket... Rough sketches, finished pieces, historical portraits, and masterpieces far stronger than the little doodle that just crawled out of the trash."；"long-form incremental autobattler"；"One purchase gets you the full experience. No microtransactions, paid boosts, or premium currency."；"more than **60 battle stats**, enormous skill trees, multiple currencies, enemy abilities, prestige mechanics, multiplicative bonuses, automation"；"Compete across **50 leaderboards**, with no paid advantages."；"Every sketch in Rejected Draft comes from a real person... Contributors are credited directly in the in-game Glossary"；"Some sketches are polished. Some are rough... Many sketches have multiple versions made by different artists"；"build as a months-long progression journey"。
  - 商店页 Early Access Q&A（原文摘录）：Why EA — "already fully playable, with roughly **500 hours** of polished progression... refine very late-game balance, improve translations, and complete Steam achievement support. Steam initially limits new games to **100 achievements** until they qualify for expanded Profile Features; because Rejected Draft has more than 100 achievements... the remaining achievements will be added once that limit is lifted."；EA 时长 — "approximately **2–3 months**"；正式版差异 — late-game balance、translations、bug fixes、UI/QoL；当前 EA 状态 — "fully playable from the beginning through the current endgame and contains more than 500 hours of progression and content"；价格 — "We do not currently plan to change the price when Rejected Draft leaves Early Access."；社区 — "active Discord community of **more than 6,000 members**"、closed-beta testers。
  - 商店页评测汇总（HTML，2026-12-22）：All Reviews **Mostly Positive — 73% of the 365 user reviews are positive**；Recent Reviews（last 30 days）**Mixed — 67% of the 149 user reviews are positive**；"12 Curators have reviewed this product"。
  - 商店页 popular user-defined tags（票数）：RPG 138, Incremental 131, Idler 124, Roguelite 122, Resource Management 116, Automation 110, Nonlinear 108, Hand-drawn 103, Simulation 102, Auto Battler 95, Strategy 90, Minimalist 88, Singleplayer 86, Loot 84, PvE 81, Collectathon 78, Strategy RPG 73, Indie 69, Early Access 68, Text-Based 55。
  - 商店页底部分类列表另显示：Single-player、Steam Achievements、Steam Cloud、Steam Leaderboards、Family Sharing（与 API categories 一致）。

### O2：A 官方 — Demo app（appid 4762480）
- URL：https://store.steampowered.com/api/appdetails?appids=4762480&l=english&cc=us ；新闻 API：https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=4762480&count=60&maxlength=0&format=json
- 抓取日期：2026-12-22
- 关键内容：Demo 为独立 appid **4762480**；ISteamNews 返回 `count: 0`（无公告）。商店页主 app 提供 "Download Rejected Draft Demo" 按钮。Demo 存档可导入 Steam 完整版（见 O3 2026-11-04 公告）。

### O3：A 官方 — Steam News / 官方公告（appid 4574820，全量 5 条）
- URL：`https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=4574820&count=60&maxlength=0&format=json`（抓取 2026-12-22，count 5）；单条规范链接 `https://store.steampowered.com/news/app/4574820/view/<gid>`
- 抓取日期：2026-12-22
- 关键条目：
  - **Two Centuries of Playtime in 25 Days - Thank You & Happy Holidays!**（2026-12-08，gid **1851095567589949**）：launch 25 天内 **10,000+ players**、median playtime **nearly 100 hours**、average **160 hours**、**2,000 players exceeding 330 hours**、**1.75 MILLION hours** played in EA version；**12 updates in first 25 days**；"The final **5 Universes** and the ultimate ending will all be added to the base game at no additional cost before its **1.0** release."；dev hiatus for next few weeks、likely no further updates until **January**；"Rejected Draft will continue making **offline progress**."；Holiday Secret Codes：**MERRYCHRISTMASREJECTS**（Requires 1 Universe clear）、**BADSANTA**（Requires 4 Universe clears）、**GOODSANTA**（Requires 8 Universe clears）、**GOODPLUSBADEQUALSEPIC**（Requires a special condition. A little holiday puzzle）；署名 – Kuzzi。
  - **Rejected Draft for the "Defies Description" Award!**（2026-11-24，gid **1849827110444963**）：genre parody list（"Too active for Idler... Too much gameplay for Art Gallery"）；请玩家在 2026 Steam Awards 提名 Defies Description Award。
  - **One Week Until Launch: Reincarnation, Brushes, Cards & More!**（2026-11-04，gid **1848557880481178**）：**Multiversal Reincarnation** — "Defeating the Artist is only the beginning!... start over in alternate universes, each with its own challenges, difficulties, and rewards."；**Artists' Brushes** — "equippable items that provide significant bonuses... Each time you defeat The Artist, you get their Brush."；**Cards Collection** — "passive collectibles that permanently increase both the stat and currency rewards earned from their corresponding sketches. Completing universes grants a number of cards that scales with difficulty."；**Steam Achievements & Leaderboards** at launch；"**The web version and Steam version are completely separate games**. Web saves are not compatible with Steam."；"**Steam demo progress will seamlessly carry over into the full game!** The previously announced carryover cap of **1e51 Quintessence** still applies."；**Secret Codes** — "All codes will be given out in public announcements - never hidden private distributions. Here's the second one ever revealed: **IJUSTWANTADECENTBRUSH**"（+20x Graphite rewards、20x Quintessence gain，prerequisite: cleared **3 universes**）；launch **November 11 at 6:00 AM PST**。
  - **Rejected Draft Launches November 11!**（2026-10-29，gid **1847920302233366**）：Steam Early Access **November 11, 2026**；base price **$12.99 USD**, **24% launch discount** through **November 24**；regional pricing；"the free demo is still available with **over 100 hours of content**"；预览视频 `previewyoutube="uoXSpGm7ymA"`；署名 – Kuzzi。
  - **Rejected Draft Has Grown — Development Update**（2026-10-16，gid **1846651706680239**）："Kuzzi here, the **solo developer** of Rejected Draft"；originally planned for August；scope expanded（equipment, collectibles, challenges weren't in original plan）；players spent **well over 1 MILLION hours** across web versions and Steam demo；"full game is now on track to offer **5,000 hours** of progression for the most dedicated players"；free Steam demo **100+ hours**；"browser/web version and Steam version separate"；未在公告提及其他 appid 公告（Demo appid 4762480 count 0）。

### O4：A 官方 — Steam 讨论区开发者 Kuzzi 回复（公开兑换码清单）
- URL：https://steamcommunity.com/app/4574820/discussions/0/568176845289380449/ （标题 "What is the first secret code?"，2026-12 抓取；开发者账号 Kuzzi 回复）
- 抓取日期：2026-12-22
- 关键内容（Kuzzi 原文）："I shared this on discord so I will share it here too. Here are the secret codes announced so far: DOUBLEBATTLESPEEDPLEASE = +30min battle speedup; LAUNCHPARTYTIMEWARPS = +10 temporal skips; LAUNCHPARTYBATTLES = +60min battle speedup; FIRSTTHREESKETCHESOFTHEWEEK = 3 free cards; IJUSTWANTADECENTBRUSH = 1 free brush; PARAGONCARDPLEASE = 1 free card; TGIFTIMETOGRIND = +7 temporal skips"。
- 同帖玩家回复（B6 社区，非官方）：booksbooks 给兑换位置 "records & data section of the settings menu"；noobie 给片尾 credits 码 "KUZZICAREPACKAGE / READYFORBATTLE"；booksbooks 贴 Discord 的 MIDCLASSHEROSPECIAL 与感恩节码 HAPPYTURKEYDAY2020→+20 min … HAPPYTURKEYDAY2026→+26 min Battle Speedup（"All 7 codes can be redeemed throughout November! Outside November, each code also works on its corresponding day of the month (20th through 26th)"）；XrosstheRubicon 复贴 12-08 圣诞码。

### O5：A 官方 — 开发者官网 KuzziGames
- URL：https://kuzzigames.com/
- 抓取日期：2026-12-22
- 关键内容："KuzziGames | Strategic Incremental Games"；Rejected Draft 标签 "Incremental autobattler / Months of play"；"Every web version is 100% free to play. The full version of Rejected Draft will be sold on Steam; you can try the generously long demo there or play a modified version here for free."；"I'm Kuzzi. I build these games outside of my full-time job... This is a passion project, with no investors to answer to and zero pay-to-win."；页脚链接 Discord、Rejected Draft subreddit（r/RejectedDraft）；© KuzziGames。

### O6：A 官方 — Steam 讨论区其他开发者回复（已抓取页面中开发者参与的）
- URL：https://steamcommunity.com/app/4574820/discussions/0/568177389832564036/ （11/16 version 0.9634 feedback）：Kuzzi 回复 "PR-3 and PR-5 may have been a bit overbuffed. After collecting some data, future update will possibly tune them down slightly. PR-1 is intended to be difficult. Just curious, how many enhanced medals did you attempt PR-1 with?"；玩家回 "total 63/ 43 enhanced medals. i think may be at least 55 or 60 can try PR-1."
- URL：https://steamcommunity.com/app/4574820/discussions/0/568177389832568042/ （Showdown Practice）：玩家 booksbooks 指路 "settings -> help & community (last tab) -> minigame practice"；Osmium 说练习后仍宁愿 skip；booksbooks 说游戏不靠赢 minigame 平衡、有 10 free wins 与 5% 机率 roll 100 wins、有 Scrap Happens 勋章。
- URL：https://steamcommunity.com/app/4574820/discussions/0/569303665182115931/ （feng shui achievements）：booksbooks 贴 Discord 复制的 11 个 Feng Shui 条件；deluxson247 反馈默认 sort order 后再触发。

---

## 社区来源（B 级）

### B1：B 社区 — rejecteddraft.wiki（独立粉丝 wiki，2026-11-13/15 更新）
- 抓取日期：2026-12-22
- 关键内容（按页）：
  - **/info/secret-codes**：7 个已知码表（FIRSTTHREESKETCHESOFTHEWEEK 3 Cards / clear first universe；IJUSTWANTADECENTBRUSH special Brush 20x Graphite & 20x QE / clear 3 universes；TGIFTIMETOGRIND +7 Temporal Skips / Friday only；DOUBLEBATTLESPEEDPLEASE +30 min Battle Speedup / no condition；LAUNCHPARTYBATTLES +60 min / none；LAUNCHPARTYTIMEWARPS +10 Temporal Skips / none；PARAGONCARDPLEASE 1 Card / none listed）；"Enter codes in the separate Secret Codes window, which was moved from its previous location."；"All codes are announced publicly"。
  - **/tips/when-to-redraw**：无固定数值阈值；卡关时 Redraw 并在 Masterpiece Archive 强化；保留 Glossary、Feat Medals、Masterpiece Archive、Graphite concept milestones 等（注意：该页一句话列表与 rejecteddraft.org 表格冲突，后者更细；正文采用 rejecteddraft.org + QuestHub 的「重置 run 内容、保留永久进度」口径并标注冲突）；玩家社区报告：hover QE tile 看 time to double / next softcap，有人约 30 分钟 doubling time 时 reset（标注 Reported by other guides, not verified）。
  - **/tips/priority**：开发者 Kuzzi 的粗略升级顺序：rarity chances → generators → ATK and min/max damage → time acceleration → decay factor → HP → currency exponents → free tools；"Always press NEW"（ALL BUY 会隐藏新解锁）；Six-Fingered Hand：~3,000 ATK reliably，1,000 rarely，1,500 occasionally；auto-buy toggle 在 Max 右侧；Portfolio Prioritizer up to 3 groups。
  - **/tips/stuck**：Flee → 打更弱 sketch；隐藏打不过的 sketch 让 Portfolio Review 跳过；Portfolio Prioritizer 3 组；Auto-Retry 适合低胜率（如 5%）；Armor 敌人要 penetration、回血敌人要 damage；Redraw 后买 Masterpiece Archive；"Leaving the game idle for 8 hours or more speeds up progress a lot" at max concept milestones。
  - **/sketches/sketch-names**：208 playable sketches 名单与稀有度（Scrap / Rough / Framed / Opus / Masterpiece；例：Stick Man Scrap、Smudge Scrap、Perspective Block Scrap、Danger Noodle Scrap、Stick Knight Scrap、Stick Ribs Scrap、Blunt Pencil Scrap、Bent Nail Scrap、Coffee Stain Scrap、Scribble Scrap、Ink Blot Scrap、Tangled Spider? （名单见页面，正文只用已核对项）、Duct-Taped Banana / Mobius Strip / Old Guitarist / Rose Window Masterpiece 等）。
  - **/feats/achievements**：Steam 列 **208 achievements**；Maximum Effort "Reach Maximum Victories on any sketch"；Steam 描述 "Finally, a finished piece. Sort of."。
  - **/feats/feat-medals**：**209 Feat Medals** 列表（General 37 条等；示例：Spider Squasher、Maximum Effort、Shelf of Almost-Finished、Blank Canvas、First Rough Sketch、Rough Landing、Strategic Retreat、Drawing Practice、Ten Thousand Cuts、Overkill、Unattainable Target、Frequent Flyer、Never Give Up、Nascent Paragon、Seven-Day Workweek、Rough Victory Master、Ego Trip、Eternal Return、Monthly Retainer、The Sequel Was Easier、Framed Victory Grandmaster、Scribble Swarm、Color me not impressed、Opus Victory Expert、Millennium Loop、Production Spiral、Gallery Opening、Symphony of Art、Nice Gallery、Eye Opener、Masterpiece Paragon、Overkill Master、Rush Hour、Professional Failure、Permanent Revision、Half-Year Residency、Fifty Billion Strokes、Louvre Rival、Loose Papers、Doodle Collector、Recycling Bin …）。
  - **/feats/true-feats**：56 True Feats（player-compiled list，last updated 2026-10-06）；示例：Scrap Happens、Credit Where Due、Name Drop、Favoritism、Wired for Failure（Settings 点 Buy Me a Coffee 两次）、Pacifist Run（0 victories 时 Redraw）、Glutton for Punishment、Close Call（≤0.01% Max HP 获胜）、Walk Away、No-Smudge Run、Flawless Masterpiece、Raw Talent、Excluded Evidence、Planned Reunion、Clean Sweep、Manual Override（6 Active Protocols 解锁但全关）、Revision Spiral、Barebones Blitz、No Notes、Adding Insult、Freehand Only …
  - **/info/save-transfer**：Web saves 不能进 Steam；Steam Demo 进度可进完整版，上限 **1e51 Quintessence**；Demo import 在 **New Game** 菜单（v0.9743 从 Select Save Slot 移出）；Steam 移除了 Settings 的 Hard Reset，改从 save selection 删除。
  - **/info/leaderboards**：**50 Steam leaderboards** = 7 general（Total Feats, Total Victories, Total Redraws, Glossary Multiplier, Best Brush, Cards Collected, Universe Clears）+ 3 minigame（Showdown, Meditation, Pop Critique）+ 38 universe（19 universes × fastest clear & highest QE）+ 2 modes（Speedrun, Madman）；Easy Mode 无排行榜/无成就/无最终 prestige；Speedrun 击败 Standard Artist 解锁、Madman 击败 10 个不同 Artists；可用 Exclude from Leaderboards。
  - **/progression/reincarnation**：19 universes；击败 The Artist 解锁 Multiversal Reincarnation；每宇宙有 first-clear 永久奖励与 repeat 奖励；首通示例 00-0000 = +0.1 Time Acceleration + Victory Lap +1、PA-2 = QE Gain x3、FA-3 = All Cull skills/settings preserved after reincarnation；Temporal Skip / Battle Speedup charges、Curator's Choice settings 保留；起始宇宙 Home。
  - **/progression/quintessence**：Redraw 给 Quintessence；首 Redraw 额外 +1,000；redraw 最短时间 5 秒（不是最低 QE）；Redraw Optimization 缩短；softcap 首 Redraw 后等于 exact lifetime QE；Steam 版 **Essence Refinement 上限 100 级**（web 1500）、约 **1e90 QE** 开新 prestige layer；Demo carryover cap 1e51；玩家报告称把大部分 QE 花在 medals base。
  - **/progression/masterpiece**：Masterpiece Archive 是 skill tree：victory reward decay、time acceleration、Rough sketch chance、HP、attack、starting tools/free tools。

### B2：B 社区 — rejecteddraft.org（独立编辑向指南，v0.9773/EA 标注，2026-11-15）
- 抓取日期：2026-12-22
- 关键内容：
  - **/**（首页）：默认索引 **208 sketches**（开 spoilers **232**）；Feat Medals **209**（spoiler 视图；默认 181）；Steam achievements **208**；11 languages；2026-11-15 EV 记录 EA 11 Nov 2026、Win/macOS/Linux、list $12.99、launch discount to $9.87；官方 web build 在 kuzzigames.com/rejected_draft/；Reddit r/RejectedDraft；YouTube 12 Nov 2026 stream "Finally Steam for REJECTED DRAFT!"；no phone app / Switch listed。
  - **/codes/**：2026-11-15 七个公开码（FIRSTTHREESKETCHESOFTHEWEEK 3 Cards / clear first universe；IJUSTWANTADECENTBRUSH special Brush / clear 3 universes；TGIFTIMETOGRIND +7 Temporal Skips / Friday；DOUBLEBATTLESPEEDPLEASE +30 min；LAUNCHPARTYBATTLES +60 min；LAUNCHPARTYTIMEWARPS +10 Temporal Skips；PARAGONCARDPLEASE 1 Card — 官方 client 要求 clear 5 universes，wiki 无 condition，冲突记录在案）；兑换路径 "Settings, then Secret Codes, then Redeem"；无公开码有 expiry；client 另有 6 seasonal reward records 未公开 code 串。
  - **/feat-medals/**：209 medals（181 default / 209 spoilers）；Feat Mult 在 exponents 之前乘所有 currency rewards；enhance 只能在 **universe 00-0000**；Easy Mode 免费 auto-enhance、per 4 Nov sneak peek 禁用 Steam achievements；**Wired for Failure** 是 209 中唯一没有 Steam achievement 的（解释 209 vs 208）；7 categories = General / Glossary / Shop / Specs / Feng Shui / True Feats / Multiversal；True Feats 一 wiki 说 56、官方分类支持 58（冲突保留）；client locale 216 条名字记录、7 条无公开任务。
  - **/tier-list/**（Editorial analysis v0.9763，2026-11-15）：无官方 tier list；**Guarantee**（5 个默认 Masterpiece：Duct-Taped Banana、Mobius Strip、Old Guitarist、Rose Window、Vitruvian Man）；**Farm**（Opus 例：Abe Linkin、Ceezar、Cleopattern、Bama）；**Codex-once**（Scrap 例：Stick Man、Blunt Pencil、Bent Nail、Accessory Assassin）；属性缩写表（ABS/ACC/APN/ARM/ATK/BAL/BFM/BLA/BLD/BLK/BNN/BRD/BRK/BRN/BTL/CRC/CRD/CRS/CTR/DDG/ELC…；ATK 解释 "Baseline damage dealt per attack before multipliers, variance, and damage reduction"；ARM "Flat damage subtracted from every incoming hit after all other calculations. Reduced by the attacker's Armor Penetration."；APN "Flat amount of the target's Armor ignored…"；DDG "Percent chance to completely avoid an incoming attack… Countered by attacker's Accuracy"；ACC "Percent chance to bypass a successful Dodge or Parry… +50% damage"；CRD base 1.5×）。
  - **/progression/**：长阶 Redraw → Masterpiece Archive → 4 Paragon encounters → The Artist → Multiversal Reincarnation；**Redraw** 表：resets **current run: Gallery progress, Shop tools and upgrades, other Conceptual Synthesizer content, currencies, stats and victories**；keeps **Glossary unlocks, Feat Medals, Masterpiece Archive, Graphite Concept Milestones**；Paragon = Nascent, Awakened, Transcendent, False Paragon（不是 reset；training 最多 10 attempts 给临时 ATK/HP）；Reincarnation resources/QE/Redraws/enemy progress/shop tools 等重置，保留 Temporal Skip & Battle Speedup charges、Curator's Choice、FA-3 Cull；`Magnum Opus` 在 v0.632（2026-04-15）改名 **Paragon**。

### B3：B 社区 — howtovideogame.com（Rejected Draft 专题页）
- 抓取日期：2026-12-22
- /rejected-draft-feat-medals/ ：Feat Mult 乘所有 currency rewards **before exponents**；earned starts at **10% power**；enhanced gives full Feat Medal Base；unenhanced gives `1 + (Feat Medal Base – 1) / 10`；三个 economy skills 提 Feat Medal Base：**Investment Plan (+0.0001)、Venture Capital (+0.001)、Market Dominance (+0.005)**；每 enhance 涨价（triangular exponent scaling）；"You always pay with the currency you have the most of"；只在 **universe 00-0000** enhance（但 achievement 可在任意 universe 达成）；medals 跨 reincarnation 保留（与 Cards、Brushes）；Multiversal medals 自动 fully enhanced、不抬后续 costs；7 categories；**Medal X-Ray**（Shop）揭示 Feng Shui / Specs / True Feats 的隐藏任务文字；Credit Where Due 是某个 secret code 条件；Easy Mode 自动免费 enhance（代价：禁 Steam achievements/leaderboards，永久）；Demo 导入不携带 medals & Masterpiece Archive（重置）；208 Steam achievements 与 Feat Medals 同名（Standard Mode）。
- /rejected-draft-when-to-redraw/ ：first Redraw 几乎立刻做（bonus **1,000 Quintessence**）；教程原话 "It's probably worth it to Redraw right away, unless you have some easy undefeated sketches that can boost your Glossary multiplier."；Quintessence 只在 Redraw 时领取（Pending → claim）；花在 **Masterpiece Archive** 技能树；部分技能（Rarities）只在 Redraw 后生效；limited tools（Reward Booster）Redraw 时补满；softcap 第一个阈值 **1,000 Pending**，首 Redraw 后阈值 = **Lifetime Quintessence**，past threshold production 每翻倍减半，每第 10 层更陡（Softcap 10/20…）；教程称 "a soft cap, not a wall"；scrap 常在、高稀有度只在每次 Redraw 有机会出现；每 sketch 现在上限 **10 victories**、重复奖励递减，早期打到满 "VERY inefficient"；**Targeted Redraw**（rarity sliders 设每稀有度最低数量）、**Exploratory Redraw**（只找未进 Glossary 的 sketch）、**Auto-Redraw**（softcap tier / 时间（active+offline）/ 新 sketch 稀有度条件，可配合 ALL MAX；Redraws 不做离线模拟）；Reincarnation 在 Redraw 之上，重置 Redraws & Quintessence 但保留 Feat Medals、Cards、Brushes。

### B4：B 社区 — gamehandbooks.com（Rejected Draft 指南）
- 抓取日期：2026-12-22
- /guides/feng-shui/ ：11 个 Feng Shui 勋章与完整组合表（Stick Army: Stick Man, Stick Knight, Stick Ribs；Two Hearts: Clockwork Heart, Petrified Heart；Workspace Disaster: Smudge, Scribble, Coffee Stain, Eraser Dust Bunny, Blunt Pencil；Frutchy Five: 任意 5 个 current art by Frutchy；Flight Risk: V-Wing Bat, Rorschach Bat, Flying Reptile, Vintage Biplane, Omen Bird, Birb；Staring Contest: Floating Eye, Hyper Focus Eye, Lash-Bug Eye；Plus Eight: 任意 8 个 current art by Stickman with a plus；Soul Reaper Society: Eye Zen, Patchy Ken, Itchygo；Pocket Monsters: Bikachu, Tall Squirt, Charry Czar；Wraeclast Exile: Artziri, Kit on Lava, Sharper；Defense of the Canvas: Miranara, Floodseeker, Tockies, Crustal Maiden, Imp Joker）；条件为 contiguously 相邻（顺序不指定），中间夹别的 sketch 会断；Frutchy Five / Plus Eight 看当前艺术版本的画家署名；来源：Kuzzi's Rejected Draft Index（Steam selected, full-version spoilers, reference **0.9762**）。
- /guides/feat-medals/ ：Artist challenge medals：**Manual Universe**（整轮当前 universe 不激活任何 Active Protocol）、**One-Draft Wonder**（当前 universe 恰好 1 次 Redraw 再击败 Artist）、**Never Smudged**（当前 universe 不死亡）、**Balanced Portfolio**（Proximal 与 Parallax 通关数相同且各 ≥10）、**Rough Victory Master**（解锁 Rough Victory Study 后 100,000 Rough 胜）、**Perfect Brush**（单个 Brush 掷出总数 ≥25,000）；reference v0.9762。
- /guides/automation-controls/ ：Stat Upgrades 里每个 upgrade 的 Max 右侧是自动控制；**Auto-Challenge / Auto-Retry 在 battle interface 右侧 Protocols 栏**；Number Notation 在 Settings → Appearance；demo 的 late-release speed box 被 **charge-based Battle Speedup** 取代，dev 11-13 解释 charge 随时间 recharge 且最终比 demo 2× 快；DOUBLEBATTLESPEEDPLEASE +30 min、LAUNCHPARTYBATTLES +60 min 是 charge 不是永久解锁；audio 设置从左上 Settings 进。
- /guides/reincarnation/ ：击败 The Artist 开启 Multiversal Reincarnation；Orthogonal 宇宙条件示例（更强 sketch HP、buffs/debuffs、更强 softcap penalty、减少 currency rewards、**no Stat Upgrade purchases**）；first-clear vs repeat-clear 分开（示例 Ambidextrous = 可双持 Brushes；repeat 改 Teal Meditation、Essence Refinement、Wax Resonance 上限）；离开时机（未到 Artist 前离开只有部分 repeat reward + 有机会而不是保证 Cards；教程给一次性随机 Scrap Card 安慰奖）；击败 Artists 给 Brushes、完成 universes 给 Cards（数量随难度）；IJUSTWANTADECENTBRUSH 需 3 universe clears；demo 进度可经 New Game → Standard Mode 导入；Reincarnating 结束 Artist's Golden Meditation buff；reference v0.9771。
- /guides/showdown-practice/ ：Settings → Help & Community → Minigame Practice；Erased Face 官方 Rough 预览 4 个绿点 + 1 个红 ×；Showdown 即使无 victory message 也给 victory rewards（dev 确认）；可 Skip；remaining victories 规则（Opus 一半、Masterpiece 四分之一，向下取整）；v0.977 计划可选 pause（默认不暂停）。

### B5：B 社区 — Steam 用户评测（top-rated 快照）
- URL：https://steamcommunity.com/app/4574820/reviews/?browsefilter=toprated&l=english
- 抓取日期：2026-12-22（前 10 条标题与 3 条正文）
- 关键内容：
  - Galaus（629.5 hrs，Not Recommended，2026-11-18，41 helpful）：一笔更新给 brush 系统加了 effect floor 与早期 modifier 定向；批评 brushes RNG、宇宙重复刷（如 PR3 50+ 次）、Cards 只给随机 sketch +10% 掉落且重复收益约 1/1000、universe repeat rewards 较弱；"the demo (and web version) are nothing like the gameplay loop in universes"。
  - Eunoshin（23.6 hrs，Not Recommended，2026-11-14，34 helpful）："The progression loop hasn't felt satisfying, and all of the various combat stats feel like a bunch of noise at the start when you don't gain enough for them to be noticeable."
  - Syraniss（759.9 hrs，Recommended，2026-11-11，29 helpful）：8.5/10；"Demo gave you permanent 2x speed and the game felt better at that speed which it then promptly removes when going to live version and instead offers you 1 minute of speedup every hour or something ridiculous."，后编辑说适应后 8.5。
  - 总体口径（O1）：365 篇 73% 好评；近 30 天 149 篇 67%。

### B6：B 社区 — Steam 讨论区（已抓取 9 帖）
- 抓取日期：2026-12-22
- 关键内容：
  - **What is the first secret code?**（/discussions/0/568176845289380449/）：Kuzzi 贴 7 码（见 O4）；booksbooks 说兑换在 Settings → Records & Data；noobie 贴片尾 credits 码 **KUZZICAREPACKAGE**、**READYFORBATTLE**；booksbooks 贴 **MIDCLASSHEROSPECIAL** 与 **HAPPYTURKEYDAY2020–2026**（+20…+26 min Battle Speedup，11 月整月可兑，其他月份对应 20–26 日）；XrosstheRubicon 复贴 12-08 圣诞 4 码；booksbooks 提醒 battle time 用了不能暂停、>10 min 时 +1 min 有 bug（add all 正常，下个更新修）。
  - **feng shui achievements**（/discussions/0/569303665182115931/）：booksbooks 贴 Discord 版 11 个组合（与 B4 一致）；deluxson247 默认排序后触发；Question Mall 说隐藏无关 sketch 后即可；rhylser 指向 rejecteddraft.org/feat-medals/。
  - **How do Advanced Brush Settings work?**（/discussions/0/358762988944099989/）：右键 brush preset 打开自动切换框；最左 preset 优先；可设按敌人 reward 资源切换；开发者当月休假。
  - **Showdown Practice**（/discussions/0/568177389832568042/）：见 O6。
  - **11/16 version 0.9634 feedback**（/discussions/0/568177389832564036/）：见 O6。
  - **PA-N307**（/discussions/0/358762728126598232/）：booksbooks 说 PA 宇宙最快、PR 之后宇宙变化较小；建议 guarantee miranara 或 ink son 取 charcoal concept、redraw 至出 xerox 加 guarantee 拿 wax milestone。
  - **Disable ink drying circle?** / **Minor Annoyance Request** / **Shop Tab improvements**：UI/设置讨论（无关键数值）。

### B7：B 社区 — questhub.uk/guides/rejected-draft（2026-12-08 校对）
- 抓取日期：2026-12-22
- 关键内容：起始流程（Gallery inspect → Challenge → 自动战斗；比较 Rewards；Shop Tools/Stat Upgrades；Protocols 面板启用；Combat Log）；Redraw 保留/重置（web confirmation：保留 Glossary unlocks、Feat Medals、Masterpiece Archive progression、Graphite Concept milestones；重置 Gallery progress、Shop tools and upgrades、other Conceptual Synthesizer content）；Feat Medal achieved vs enhanced（自 v0.965 起 achieved 即给 1/10，例 1.10× → 1.01×，enhance 后 1.10×）；Unscramble（Glossary → Encountered sketch、Solve Name、每词内打乱、case-insensitive；解开标记 Unscrambled，不给战斗奖励与胜利；guarantee 是独立控件）；存档备份（Settings → Records & Data → Export File/Clipboard、Import；web 本地存档）；版本区分（Web v0.973 检查于 2026-10-26；Steam Demo；Steam EA 2026-11-11；developer index v0.9773 于 2026-12-08）；圣诞 4 码（同 O3）；"Steam players report entering codes under Settings → Records & Data"。

### B8：B 社区 — grindnstrat.com/rejected-draft-beginner-guide
- 抓取日期：2026-12-22
- 关键内容：早期三基础属性 HP / Attack（每击 ±25% variance）/ Speed（ms 延迟，越低越快）；Stickman 给 Attack & Graphite、Smudge 给 HP、Perspective Block 给 Attack+HP；重复击杀奖励立即降到 50%、initial cap 10 胜；输掉 10 秒恢复、手动 Flee 5 秒；非线性：跳过 Perspective Block 去 farm Bats（降 attack delay）再回头；Stick Knight 给 Armor（flat 减伤）；Top Heavy Brute 需 Contrast Crusher 的 Armor Penetration；Danger Noodle crit、Scribble & Tangled Spider regen、Gas Line 33% dodge、Margin Goblin Dodge+Speed；状态：Frailty（Stick Ribs）每 stack +1% final damage、>100% chance 可一的多层；Counter Chance（Coffee Stain）；Execution Chance（Mannequin）目标 <30% max HP 时加伤；Plague（Adorable Rodent）每 stack 1 dmg/s、每 stack 10%/s 扩散；Accuracy & Glancing Blow（Floating Eye）；货币：Graphite → Thick Paper +6% HP/lv、Bold Lines +5% ATK & +1% Speed/lv；Wax → Wax Seal 等；Charcoal → Thick Shading +5% HP/lv、Soft Eraser 减 Graphite 升级成本 50%；Ink 高级升级；Coffee → Reward Booster 本轮剩余 +50% sketch rewards；自动化：Auto Challenge、Auto Retry、Portfolio Review、Sketch Hiding、Max Buy（Ink）；Graphite Pump 0.5 Graphite/sec；Glossary 倍率 Scrap 1%、Rough 3% 起；Conceptual Synthesizer 里程碑（Graphite → Golden Ratio 概念、Wax → 第二层）；Quintessence soft cap Tier 1 50% / Tier 2 25% / Tier 3 12%；Alternate art / 隐藏成就示例（选三个最爱 sketch version、Flee 25 场 Strategic Retreat、在收藏版 sketch 一刀可杀前 Flee）。

### B9：B 社区 — enhypenescape.net/games/rejected-draft（2026-10-23 校对）
- 抓取日期：2026-12-22
- 关键内容：官方 browser 开局前 3 张卡（2026-10-23 检查）：**Stick Man ATK +1 · GRA +2**；**Smudge HP +6 · GRA +6**；**Perspective Block HP +9 · ATK +0.9 · GRA +9**；web v0.97（2026-10-21）加 player death/flee 动画、new Rough sketch、更多 sketch versions、mobile layout/save recovery；v0.9696（2026-10-14）加 X priority sketch selection、Glossary shortcut from Gallery、two sketches；v0.962（2026-09-23）加 two Scrap sketches、ten sketch versions、37 Feat Medals；Web 与 Steam 是不同版本（web 免费；Steam demo；Steam full EA）。

---

## 每页来源对照（≥2 源且 ≥1 官方）

| 页面 | 官方源 | 社区源 | 满足 |
|---|---|---|---|
| rejected-draft-codes | O1, O3（11-04、12-08）, O4 | B1, B2, B6 | ✅ |
| beginner-guide | O1, O3（10-16、11-04） | B1, B2, B8, B9 | ✅ |
| redraw-guide | O1, O3（11-04、12-08） | B1, B2, B3, B4 | ✅ |
| feat-medals-guide | O1, O3（11-04）, O6 | B1, B2, B3, B4, B6 | ✅ |
| feng-shui-medals | O1 | B1, B2, B4, B6 | ✅ |
| automation-idle-guide | O1, O3（12-08） | B1, B2, B4, B5, B6 | ✅ |
| unscramble-guide | O1, O3（11-04） | B1, B2, B7, B8 | ✅ |
| release-date-platforms | O1, O2, O3（10-29、11-04、12-08）, O5 | B1, B2, B5 | ✅ |
| faq（/faq） | O1, O3, O5 | B1, B2, B5 | ✅ |
| /tier-list（路由） | O1, O3 | B1, B2, B3 | ✅ |

## 事实冲突与缺口清单（写作时按此降级）

1. **PARAGONCARDPLEASE 兑换条件冲突**：rejecteddraft.org（引官方 client reward record）说需 clear 5 universes；rejecteddraft.wiki 说无 condition。正文两说并列，不择一当定论。
2. **TGIFTIMETOGRIND 条件**：Kuzzi 论坛清单只给 "+7 temporal skips" 未写条件；rejecteddraft.wiki / rejecteddraft.org 说 Friday only。正文标 community-reported。
3. **Redraw 保留项口径冲突**：rejecteddraft.wiki「when-to-redraw」一句列举把 Gallery progress / shop tools 也写成保留；rejecteddraft.org 的 Redraw 表与 QuestHub（web 游戏确认画面）说它们重置、只保留 Glossary unlocks / Feat Medals / Masterpiece Archive / Graphite Concept Milestones。正文采用后者并注明前者表述冲突。
4. **Feat Medals / 成就数量**：Steam 列 208 achievements；社区索引 209 Feat Medals（差异归因于 Wired for Failure 无对应 Steam 成就，见 rejecteddraft.org）；rejecteddraft.org 首页 header 写 "211 STEAM ACHIEVEMENTS" 与其正文 208 自相矛盾 → 不采用 211。True Feats 数量 56（wiki）vs 58（rejecteddraft.org 分类）→ 正文写「community lists put it at 56–58」。
5. **Steam Deck**：官方未给 Deck 评级（商店页 HTML 抓取无 bSteamDeck 结论）；标 **[Unconfirmed]**。
6. **Metacritic**：appdetails 无 metacritic 字段；不写评分。
7. **在线同时人数**：SteamDB/Steam Charts 实时未核（未抓取）；只写官方公告 "10,000+ players in 25 days"（accumulated，非 CCU）与评测数；不写 concurrent 数字。
8. **Steam 评测标签**：All Reviews 73%/365（Mostly Positive）与 recent 149/67%（Mixed）分开写，不与英文池混用。
9. **Kuzzi 命名**：appdetails `developers: ["Kuzzi"]`、`publishers: ["KuzziGames"]`；简报写 "KuzziGames/Kuzzi" 与字段一致（方向相反）；正文按 appdetails 写 developer Kuzzi、publisher KuzziGames。
10. **Demo 公告流**：Demo appid 4762480 的 ISteamNews count 0（没有独立公告）；不以「漏查 Demo 公告」误判。
11. **DevTools password / cheats**：只有社区攻略站说存在 DevTools password 输入框且未公开、无 cheat menu；无官方来源 → `[Unconfirmed]`，正文不写密码。
12. **具体版本号**：官方公告未写当前 EA 版本号（12-08 公告仅说 25 天内 12 次更新）；社区页写官方 index v0.9773 / web v0.9763 等，正文用「Early Access (December 2026)」并标社区记录版本。
13. **奖励具体数值（早期 sketch 奖励等）**：除 O1/O3 外来自社区（B8/B9/B1），正文一律加 community-reported 标注；官方商店页只给「60+ battle stats」「50 leaderboards」「500+ 小时」等范围值。
