# STAGE TOUR — 素材源（每页 ≥2 源、≥1 官方）

> 抓取日期统一：**2026-12-14**（除另注）。层级：**A 官方** / **B 社区** / **C 媒体**。
> 对应矩阵：`keyword-results/stagetour-matrix.md`（8 篇 P0 + `/tier-list` + `/faq`）。
> 重要：所有事实逐条附 URL + 抓取日期；拿不到或官方未公布的写 **[Unconfirmed]**（见文末「事实缺口清单」）。
> 口径冲突先记：Steam 商店 API `release_date` = **9 Dec, 2026**；官方 FAQ / 预购 QR 解锁时间 = **December 10, 2026**（12am ET）。写稿时以官方 FAQ 的 Dec 10 为主并并列注明 Steam 显示 9 Dec（可能时区/商店口径差异）。
> 社区源（B1 stagetour.wiki 是竞品攻略站，仅作社区线索/交叉核对；B2/B3 为 Steam 玩家评测/讨论）**不作官方事实依据**，正文引用须标 Community。stagetour.wiki 多数页面自述 last reviewed **2026-08-27（发售前）**，已过时处一律以 O1–O9 为准。

---

## 通用官方源（多页共用，A 级）

### O1：A 官方 — https://store.steampowered.com/app/4452700/ ；API：https://store.steampowered.com/api/appdetails?appids=4452700&l=english （另以 `cc=us` 复取美元价）
- 抓取日期：2026-12-14（本机直连 `store.steampowered.com` 需 `--resolve` 逐个试 IP；API 成功返回 `success:true`）
- 关键内容：
  - 名称 **STAGE TOUR**（steam_appid 4452700）；developer / publisher **RedOctane Games**；类型 game；非免费；controller_support = full。
  - `release_date`：**9 Dec, 2026**（coming_soon=false）。
  - `price_overview`：`cc=us` 为 **$39.99 USD**（initial=final=3999，discount_percent 0）；默认区（抓取出口）为 **¥ 170.00 CNY**。
  - 平台：`windows: true`、`linux: true`、`mac: false`。
  - `categories`：Single-player(2)、Multi-player(1)、PvP(49)、Online PvP(36)、Shared/Split Screen PvP(37)、Co-op(9)、Online Co-op(38)、Shared/Split Screen Co-op(39)、Shared/Split Screen(24)、Steam Achievements(22)、Full controller support(28)、DualSense Controller Support(57/58)、Steam Cloud(23)、Remote Play Together(44)、Family Sharing(62)。**未列 Steam Workshop**。
  - `genres`：Action；`recommendations.total`: **2,097**（2026-12-14 抓取）；`supported_languages`: English, French, Italian, German, Spanish - Spain, Portuguese - Brazil, Spanish - Latin America, Polish。
  - `short_description`："Build your band, hit the stage, and go on tour in Stage Tour, the next evolution of music rhythm games. Rock over 90 officially licensed tracks, unlock over 180 authentic Gibson®, Epiphone® and Kramer® guitars, and experience five game modes, including the all-new roguelite Tour Mode."
  - `about_the_game` 要点：90+ officially licensed songs spanning six decades（含 **Metallica、The Rolling Stones、Red Hot Chili Peppers、Olivia Rodrigo、blink-182、Paramore、Slipknot、Muse** 等）；180+ authentic in-game Gibson®, Epiphone®, Kramer® guitars；50+ unique bandmates；可玩 **Lead Guitar、Groove Guitar/Bass、Drums、Vocals、PC Keyboard 或 gamepad**，含 **4-Lane 与 5-Lane Arcade Mode**；难度 **Easy, Medium, Hard, Expert**，Drums 另有 **Expert Plus**；**roguelite Tour Mode**；单人/本地或在线合作（**including cross-platform play**），任意乐器组合；另有 **Quickplay、Practice and Judgements、Karaoke**；页面写 **LAUNCHING DECEMBER 10, 2026**。
  - `pc_requirements`：最低 OS Windows 10，Pentium Dual-Core G620 / FX-4100 X4，8 GB RAM，GeForce GTX 460 / Radeon HD 7770，15 GB 空间；推荐 OS Windows 10/11，Core i3-8100 / Ryzen 3 1200，8 GB RAM，GeForce GTX 1050 Ti / Radeon R9 380，15 GB 空间。

### O2：A 官方 — https://stagetour.com/pages/faq （Stage Tour 官方 FAQ）
- 抓取日期：2026-12-14
- 关键内容（按 FAQ 小标题归纳，数字/专名原样）：
  - **GAME**：发售 **December 10, 2026**；平台 **PC、PlayStation 5、Xbox Series X|S、Nintendo Switch 2**；数字版可在 **Steam、PlayStation 5、Xbox Series X|S、Epic Games Store** 预购；区域版 **ESRB (North American Region)** 与 **PEGI | USK | ACB (European & Oceania Region)**；首发 **95 songs** 跨 six decades，以 licensed Rock and Metal 为主，发售后继续 DLC。
  - 乐器：**Lead、Groove、Drums、Vocals、Arcade 4-Lane、Arcade 5-Lane**；每种可玩 **Easy、Medium、Hard、Expert**。Lead = 主旋律（通常 Guitar，也可 keys/synths/horns）；Groove = 伴奏/节奏（通常 Bass，也可 rhythm guitar/keys/synths）；Drums = **4 drum pads + kick pedal**，**Pro Drums** 引入 cymbal notes 需带镲片的鼓控制器，快速 double bass 曲目兼容 **Expert+**（需两个 kick pedals）；Vocals = 用麦克风唱，**pitch and timing** 计分；**Arcade 4-Lane** 用 Green/Red/Blue/Orange，**Arcade 5-Lane** 加 Yellow（两个不同按键）。
  - 模式：首发四个核心模式 **Quickplay、Judgements、Karaoke、Tour**，另有 **Practice Mode**。Quickplay = 经典模式，单人或 **up to four players locally or online**，90+ 曲目；Judgements = accuracy-based，**Perfect、Great、Good、Okay**，按 1,000,000 满分比例给分；Karaoke = 移除原唱人声、**不能 fail（cannot fail out）**、不判音准只判 timing；Tour = 单人 roguelite，**Effect Pedals** + **Stars** 购物升级，从小舞台到售罄 arena；**Practice Mode** 用于练曲。
  - **Tour Mode 细节**：单人；开始选 **Signature Effect**（全程保留并决定 **Tour Size** 难度）；**Stars** 为货币（表现 + **Crowd Goals** 获得）；商店买 **Effect Pedals** 和 **Consumable items**；完整 run = **15 songs**，**五组三首**，每组第三首是 **Stage Boss**（附加挑战/modifier）；一首歌失败整个 run 结束重开；可用 **Lead/Groove 或 Arcade 4-Lane/5-Lane** 玩；**首发不支持 Drums 与 Vocals**（官方解释聚焦吉他/控制器玩家，后续看反馈）。Pedal 例子：**Altered Path**（完成 Octane Phrases +25 Octane，-25 Octane Meter capacity）、**Strike Bowler**（每连续 10 notes +10 Streak；miss 扣 2x Crowd Energy）、**Gift Horse**（每首歌结束随机给 1 个 consumable）；Consumables 例子：**Green Charm**（Green Notes 永久 +25 score，另有 Red/Yellow/Blue/Orange Charms）、**Super Star**（Stage Power 永久 +0.1x）。Pedal 可影响 Multiplier、Octane、Crowd Energy、Streak、Score、Stars 等。
  - 联机：**online crossplay：Yes**，可与任何平台的人在线玩；**offline：Yes**（核心功能不受影响；在线多人、leaderboards 等部分功能需要联网）。
  - PC specs：Minimum Windows 10/11, Linux；Pentium Dual-Core G620 / FX-4100 X4；8GB RAM；GeForce GTX 460 / Radeon HD 7770；Recommended Core i3-8100 / Ryzen 3 1200；8GB RAM；GeForce GTX 1050 Ti / Radeon R9 380。
  - **HARDWARE**：官方有 **Kramer® Guitar Controller、Stage Tour Drum Kit、wired/wireless Microphones**，可单买或 bundles 折扣；Kramer dongle 藏在琴颈下方小槽（需拆下琴颈取出）；不用乐器控制器也能玩（Arcade 4-Lane / 5-Lane 用标准手柄和键盘）。**乐器跨平台**：all Xbox、PS5、Nintendo Switch 2 instruments also work on PC；PS5 instruments also work on PS4 and PS3；Xbox Series X|S instruments also work on Xbox One；PC instruments also work on PS3；**Microphones are not platform specific; they work everywhere**。**Stage Tour 控制器用于其他游戏**：PC 上吉他/鼓可用于 Fortnite Festival、Guitar Hero 3 & Aerosmith（guitar only）、Guitar Hero World Tour、Clone Hero、YARG 等，也可在 PS3 玩 legacy GH/RB；Xbox Series X|S 可用于 Rock Band 4、Fortnite Festival；PS5 可用于 Rock Band 4、Fortnite Festival（PS5/PS4）及 PS3 legacy GH/RB；Switch 2 可用于 Fortnite Festival on Nintendo Switch 2。
  - **PRE-ORDERS**：吉他上的 **QR code 是游戏专属下载码**（不丢不分享；扫描到 redemption page，**12am ET on December 10th** 解锁获取对应平台 key）；**PS5 game + hardware bundles 无 QR code，带光盘**；下单时即付款（not when ships）；pre-order 管理 portal **stgame.io/managepreorders**；多件不同发货日期结账时可选择分开发或合并晚发；其他零售商可预购 Game + Guitar bundle。
  - **MISC**：RedOctane Games 开发（成员来自原 RedOctane、前 Neversoft/Harmonix、社区开发者/领袖），**Third Kind Games** 与 **Eidos Montréal** 支持开发；社交账号 **@stagetourgame**。

### O3：A 官方 — https://stgame.io/gameguide （Official Stage Tour Game Guide，PDF，LAUNCH EDITION V1.0，28 页；`https://stagetour.com/blogs/newsroom/stage-tour-community-update-december-9-2026` 链接为官方游戏指南）
- 抓取日期：2026-12-14（PDF 18 MB，文本逐页抽取核对节标题/页码；引用页码以 PDF 内页码为准）
- 关键内容：
  - **Getting Started / 03**：连接控制器按任意键加入，本地多人连额外控制器按玩家面板提示键加入；**Calibration** 有 Audio 和 Video 校准数值，校准菜单内可实时用示例谱面测试；设置里建议新手开 **No Fail**；**Modifiers** 在 Quickplay/Judgements 选歌后出现，可改变音符谱面，含加速/减速歌曲；**Tutorials** 覆盖通用与各乐器 basic/advanced/pro；在 Settings 创建 **Stage Tour account** 才能在线上玩与上传 leaderboards；**player panel** 可改 **Highway speed**、**Lefty Flip** 等个人设置。
  - **How to Play / 04–05**：Note highway 元素：Score、Note Streak、**Multiplier（连续命中 10 个音符 +1，最高 4x）**、**Crowd Energy**（命中升/漏掉降，耗尽 fail）、**Octane Meter**（上限 100 units；至少 50 units 可激活 **Stage Power**，当前倍率翻倍并增加命中获得的 Crowd Energy）、Notification Panel；蓝色光晕音符为 **Octane Phrase**，全连得 **25 units Octane**。Note types：Arcade（直接按键）、Chord、Sustain、Extended Sustain；Drums：Drum Pad Note、Kick、Cymbal（**仅 Pro Drums**，必须打对应颜色镲片，不能打鼓垫）、Flam（1/64 双击同一 pad，可选双打或单击）；Lead/Groove：Strum、**HOPO**（不需拨弦，若前一个音符命中；也可拨弦无惩罚）、**Tap**（任何情况不需拨弦，不需前音命中）、Sustain、Chord、Extended Sustain。
  - **Ways to Play / 06–11**：**Arcade 4-Lane**（G/R/B/O；左手 Green+Red、右手 Blue+Orange；比 5-Lane 简单，官方推荐新手先玩 4-Lane 再试 5-Lane；无需 strum）；**Arcade 5-Lane**（加 Yellow，Yellow 有两个按键绑定，需看上下文左右手选择，6 键 5 音符更复杂）；**Modifiers & song speed** 0.75x–1.25x，Drums 有 **No Kick** modifier；**Legacy hardware**：PC 原生支持最广；**Kramer Guitar Controller**：hall-effect strum system + clicky switches、silicon frets，可在 Stage Tour app 自定义设置，控制钮在 strum bar 上方 hub，全平台无线，dongle 藏于可拆琴颈；**Microphone**：标准 USB 麦克风，有线/无线两种，全平台通用；**Drum Kit**：modular，含 drum base、4 drum pads、kick pedal、drum brain、stand；pad 可按底部按钮拆下，颜色环须与游戏一致；选配 **cymbals attachments** 解锁 **Pro Drums**，可选第二 kick pedal 玩 **Expert+**；页脚注 **`*Switch 2 drums releasing after launch`**；**Drums**：Pro Drums (3 cymbals) 区分 pad/cymbal，打错算 miss；**Expert+ (second kick pedal)** 把快速 double bass 每个 kick 都排上；**MIDI Drum Support**：PC 支持 direct MIDI，主机需 adapter；**Stage Tour Roadie MIDI Adapter** 接 Drum Brain 背面（MIDI IN / USB MIDI IN）；**Drum Tap Mode** 用 drum brain 上 5 个按钮代打 pad。**Vocals**：需标准控制器或键盘 + microphone（任何 USB 麦或手柄内置麦）；独立 note highway（Note、Lyric、Arrow、Multiplier 最高 4x、Phrase Progress Ring、Score、Crowd Energy、Octane、Activation Window）；Stage Power 可对麦大声或按控制器/键盘激活键。
  - **Game Modes / 12–17**：
    - **Quickplay**：选歌/乐器/难度即玩；**solo 或 up to four players locally or online**，任意乐器组合；**crossplay enabled**：任何平台的朋友都能一起玩；**Intensity Radars** 显示歌曲考验的技能（如 Chords）；可按 decade、各乐器 intensity、genre、length、artist 筛选与排序；Crowd Energy 耗尽 fail；10 连击 +1 倍率至 4x；Octane Phrase 全连 +25 Octane，50 开 Stage Power 双倍倍率与加成 Crowd Energy。
    - **Judgements**：纯 accuracy 计分，无 multiplier/Octane/Stage Power；每曲满分 1,000,000；评语 **Perfect / Great / Good / Okay**；评级表：**1M = 1,000,000；S+ ≥990,000；S ≥970,000；A+ ≥940,000；A ≥900,000；B+ ≥860,000；B ≥820,000；C ≥750,000；D <750,000**；命中窗口表：Lead/Groove Perfect <35ms、Great 35–50ms、Good 50–65ms、Okay 65–100ms、Miss >100ms；Arcade 4L/5L Perfect <35ms、Great 35–45ms、Good 45–60ms、Okay 60–90ms、Miss >90ms；Drums Perfect <30ms、Great 30–45ms、Good 45–60ms、Okay 60–70ms、Miss >70ms；Vocals Perfect >95%、Great 75–95%、Good 50–75%、Okay 25–50%、Miss <25%。
    - **Tour**：roguelite；每 run 独特；失败即回到起点；Stars 货币；商店买 Effect Pedals / Consumables 构建 build；Crowd Goals；从地下 skatepark 到 sold-out arenas。**How Runs Work / 15**：1 Difficulty（Easy/Medium/Hard/Expert，难度影响 Stars 赚取率）；2 Choose a Song（随机三选一，歌池随进度变难）；3 Gameplay（表现赚 Stars）；4 Crowd Goals（奖励 Stars，高 Tour Size 未完成有惩罚）；5 The Shop（Stars 买 pedals/consumables）；**Signature Effect**（全程保留、不能在 shop 卖；完成后解锁更大 Tour Size）；**Tour Size**（难度，受 Signature Effect 影响）；**Tour the Stages**：每 run **5 Stages，每 Stage 3 gigs，第三个是 Boss gig**；**Final Boss**：到第 5 关第三个 gig 击败 Final Boss 获胜并解锁当前 Effect Pedals 进一步进度。
    - **Tour Strategies / 16**：官方三套组合（原文）：Multiplier Build = **Altered Path + Forward Thinking + Less Is More**（Altered Path：Octane Phrases +25 more Octane，-25 capacity；Forward Thinking：满 Octane Meter 激活 Stage Power 消耗 meter，永久 +0.2 Multiplier range，Note Streak 归 0；Less Is More：Stage Power 期间 +2 bonus Score Multiplier，Octane Meter capacity -25）；Crowd Energy Build = **Beyond Capacity + Popularity Contest + Triple Threat**（Beyond Capacity：max Crowd Energy 时每个 Note +1 Score per 2 units Crowd Energy；Popularity Contest：Crowd Energy capacity +100；Triple Threat：bonus Score Multiplier +3，但漏一个 Note 计三次 miss）；Note Streak Build = **Buffoonery + Double Time + Last Digit Trick**（Buffoonery：miss 永久把该颜色 Note 分数增加破连时 streak 的一半；Double Time：每个 Note 使 Note Streak +1；Last Digit Trick：streak 偶数下一 Note 2x Score，奇数下一 Note 3x Crowd Energy）；另提到 **Yet Another Clone** 可复制上一张 pedal。
    - **Karaoke / 17**：最多 4 人；不判音准只判 timing；移除歌曲 vocal stem；不会 fail。
  - **The World of Stage Tour / 18–23**：**7 venues at launch**：Blacktop House（Baltimore, Maryland）、The Cinder Tap（Detroit, Michigan）、Electric Nave（Pittsburgh, Pennsylvania）、Berth Nine（Long Beach, California）、Valleyglow Festival（Palm Springs, California）、Crestline Arena（Chicago, Illinois）、Gibson Garage（Nashville, Tennessee）；Tour 旅程从 skatepark → dive bar → shipping yard → converted cathedral → sold-out arena。**Bandmates**：50+ different bandmates，各有 backstory/style；解锁方式：level up profile、complete challenges、cosmetic tokens in Collections menu；可解锁 alternate styles；点名的 10 位：**Rex Vandal、Dahlia Raze、Magnus Draegor、Declan Kerr、Naomi Caldera、Orion Blaze、Lilith Hex、Nero Kaine、Graven Holt、June Kincaid**。**Guitars & Basses**：Gibson 合作，**over 180 iconic Gibson, Epiphone, and Kramer guitars and basses**；在 Collections menu 通过升级、挑战、cosmetic tokens 解锁；示例型号/漆色：Les Paul Blueberry Burst、SG Copper Iridescent、Flying V Silverburst、Explorer Cobra Burst、Firebird VII Silver Mist Poly、'84 Purple Splatter、Pacer Orange Tiger、Wilshire White、EB-3 Bass Cherry、Classic IV Bass Satin Natural、Voyager Black Lightning、Sheraton Cherry Red、Grabber Bass Natural、Thunderbird IV Bass Sunburst。
  - **The Launch Setlist / 24–27**：**95 songs at launch**，跨六个年代 **1970s–2020s**；年代数量：**1970s 3、1980s 6、1990s 10、2000s 11、2010s 14、2020s 51**；Top 40 artists 列表含 BOSTON "Smokin'"、DEF LEPPARD "Photograph"、RADIOHEAD "Just"、ALTER BRIDGE "Metalingus"、PARAMORE "For A Pessimist, I'm Pretty Optimistic"、MASTODON "The Motherload"、AVRIL LAVIGNE "Bite Me"、POLYPHIA FEAT. SOPHIA BLACK "ABC"、"RATATATA"、ZZ TOP "Sharp Dressed Man"、MÖTLEY CRÜE "Kickstart my Heart"、JEFF BUCKLEY "Grace"、THE DARKNESS "I Believe in a Thing Called Love"、RED HOT CHILI PEPPERS "Dani California"、VOLBEAT "Lola Montez"、RISE AGAINST "Broken Dreams, Inc"、"Lux Æterna"、BLINK-182 "MORE THAN YOU KNOW"、THE ROLLING STONES "In The Stars"、DURAN DURAN "Rio"、THE CURE "Just Like Heaven"、BLUR "Parklife"、WEEZER "Island in the Sun"、MUSE "Starlight"、KASABIAN "Fire"、GHOST "Square Hammer"、ED SHEERAN FT. BRING ME THE HORIZON "Bad Habits"、OLIVIA RODRIGO "ballad of a homeschooled girl"、TENACIOUS D "…Baby One More Time"、THE CLASH "I Fought The Law"、GENESIS "Land of Confusion"、DREAM THEATER "Under a Glass Moon"、SMASH MOUTH "All Star"、BLACK EYED PEAS "Pump It"、SLIPKNOT "Psychosocial"、SABATON "Night Witches"、BAD OMENS "Just Pretend"、FALL OUT BOY "Heartbreak Feels So Good"、SUM 41 "You Wanted War"；按年代完整列表见 p.24–27（如 1970s：The Clash "I Fought The Law"、Boston "Smokin'"、Status Quo "Whatever You Want"；1980s：Duran Duran "Rio"、Genesis "Land of Confusion"、ZZ Top "Sharp Dressed Man"、The Cure "Just Like Heaven"、Def Leppard "Photograph"、Mötley Crüe "Kickstart my Heart"；1990s：Extreme "Get the Funk Out"、Blur "Parklife"、Spacehog "In The Meantime"、Smash Mouth "All Star"、"Tornado of Souls"、Jeff Buckley "Grace"、Sixpence None the Richer "Kiss Me"、Dream Theater "Under a Glass Moon"、Radiohead "Just"、Powerman 5000 "When Worlds Collide"；2010s：Two Door Cinema Club "What You Know"、Sabaton "Night Witches"、The Midnight "Sunset"、KNOWER "Overtime (live band sesh)"、Moron Police "The Phantom Below"、Volbeat "Lola Montez"、Walk the Moon "Shut up and Dance"、Wolfmother "Victorious"、Trivium "The Heart From Your Hate"、Shadowstrike "The Fiery Seas And Icy Winds"、Mastodon "The Motherload"、Ghost "Square Hammer"、Beast in Black "Blind and Frozen"、The Long Faces "Jane!"；2020s 51 首亦含 Polyphia、Olivia Rodrigo、Blink-182、Paramore、Slipknot、Muse、Leon Thomas "Baccarat"、The Paradox、Alien Ant Farm "Gaslighter"、Honey Revenge "Airhead"、Castle Rat "SIREN"、Mammoth "The End"、Jfarrari "The Unknowing"、Silverstein "Negative Space"、12 Stones "Golden Child" 等）；**2027 年起以 DLC packs 和 Events 扩充**。
  - 官方指南开头：DLC packs and content updates 持续扩平台。

### O4：A 官方 — https://stagetour.com/pages/hardware-compatibility （Stage Tour Legacy Hardware Compatibility）
- 抓取日期：2026-12-14
- 关键内容：
  - 页面标题 **Stage Tour Legacy Hardware Compatibility**；说明"Stage Tour supports a wide range of legacy instrument controllers, with the broadest compatibility available on PC"；"Hardware not listed may be unsupported or still awaiting confirmation"；列表 work in progress；`*` 需要 official dongle，`**` 可能需要 adapter。
  - **PC Supported Legacy Guitars**：CRKD Gibson Les Paul Guitar Controller (Xbox/PC) — Olive Drab | Blueberry Burst | Black Tribal；CRKD Gibson Les Paul (Multi-platform) — Alpine White | Ebony | Cherry Sunburst | Blueberry Burst | Black Tribal；CRKD Gibson SG (PS5/PS4/PC) — Black | Cherry；PDP Riffmaster — Xbox* | PlayStation*；Guitar Hero Xplorer — Xbox 360；Guitar Hero Les Paul — Xbox 360** | PS3* | Wii**；Guitar Hero World Tour guitar — Xbox 360** | PS3* | PS2* | Wii** | PC*；Guitar Hero 5 / Band Hero guitar — Xbox 360** | PS3/PS2* | Wii**；Guitar Hero Warriors of Rock guitar — Xbox 360** | PS3* | Wii**；Rock Band 1/2/3 Stratocaster — Xbox 360 (wired/wireless**) | PS3/PS2* | Wii*；Rock Band 4 Stratocaster — Xbox One** | PS4；Rock Band 4 Jaguar — Xbox One** | PS4；Rock Band Telecaster — Xbox 360 | PS3* | Wii*；Rock Band Precision Bass — Xbox 360 (wired/wireless**) | PS3* | Wii*；The Beatles Rock Band Hofner / Gretsch / Rickenbacker — Xbox 360** | PS3* | Wii*；Santroller firmware guitars。
  - **PC Supported Legacy Drums**：Rock Band 4 Wireless Drum Kit (Mad Catz, PDP) — Xbox One**、PS4；Rock Band Wireless Drum Kit — Xbox 360** | PS3 | Wii；Rock Band Wired Drum Kit — Xbox 360 | PS3/PS2 | Wii；ION Drum Rocker — Xbox 360 | PS3 | Wii；Mad Catz MIDI Pro-Adapter (with any MIDI e-drum kit) — Xbox 360 | PS3 | Wii；Santroller firmware drums。
  - **PS5**：Guitars — CRKD Gibson SG (PS5/PS4/PC) Black | Cherry；PDP Riffmaster — PlayStation*；Rock Band Stratocaster — PS4；Rock Band Jaguar — PS4。Drums — Rock Band 4 Wireless Drum Kit (Mad Catz, PDP) — PS4。
  - **Xbox Series X|S**：Guitars — CRKD Gibson Les Paul (Xbox/PC) Olive Drab | Blueberry Burst | Black Tribal；PDP Riffmaster — Xbox*；Rock Band Stratocaster — Xbox One；Rock Band Jaguar — Xbox One。Drums — Rock Band 4 Wireless Drum Kit (Mad Catz, PDP) — Xbox One。
  - **Nintendo Switch 2**：Guitars — PDP Riffmaster — Switch。Drums — "No legacy drum kits are currently listed as confirmed for Nintendo Switch 2."

### O5：A 官方 — https://stagetour.com/blogs/newsroom/launch-update （"Launch Update: An Update On Shipping, Reported Game Issues & Patches"，页面日期 2026-12-11；Steam 新闻同步帖 2026-12-12 02:01 UTC）
- 抓取日期：2026-12-14
- 关键内容：RedOctane 队向等待乐器和遇到 bug 的玩家致歉；列出正在调查修复的 **Bugs**：Various Tour Mode bugs；**Calibration not saving**；**HOPO and Tap notes being too punishing when strummed**；**Online play instability and related bugs**；**Instrument Support unreliability on Linux**。**QOL/Polish**：Performance issues；Menu & UI feedback；characters/animations/environments/highway animations 改进；**note type readability on Lead/Groove & Drums**；Vocals engine performance；keyboard input performance；leaderboard reliability；audio mixing feedback。**Features**：**Custom button bindings**（因认证/完成度问题在发售前移除，官方为未提前沟通道歉；"Custom button bindings will be coming in a future update patch. This is one of our top priorities."）。反馈渠道 **Backstage Hub**；团队正在做 update patch，发布后分享修复细节；署名 The RedOctane Games Team，Written by Jack Guinchard。

### O6：A 官方 — https://stagetour.com/blogs/newsroom/shipping-update-12-9-26 （"Stage Tour Shipping Update: 12/9/26"，2026-12-09）
- 抓取日期：2026-12-14
- 关键内容：订单积压远超计划；**demand higher than forecasted across every SKU at stagetour.com and with retail partners**；港口/假期货运拥堵；first wave 计划 bulk 在 **December 1 to 10** 发出，鼓/pro cymbals 等大件可能 12/10 后几天；发货前会收到两封邮件（processing + tracking）；官网订单可在 **Purple Dot pre-order management portal** 查（需 Purple Dot pre-order number + email）；开放 **full band bundles 新 waitlist，estimated delivery January 28 to February 11**（仅新订单）；game + guitar bundles 给零售伙伴补货，美国包括 **Amazon、Best Buy、GameStop、Target、Walmart**；支持许多 **legacy guitar controllers and drum kits**；数字版平台 **PlayStation 5、Xbox Series X|S、PC via Steam or Epic Games Store、Nintendo Switch 2 via Nintendo eShop**；可用 **Arcade instrument types using a standard controller or gaming keyboard**。

### O7：A 官方 — https://stagetour.com/blogs/newsroom/stage-tour-community-update-december-9-2026 （2026-12-09）
- 抓取日期：2026-12-14
- 关键内容：**Stage Tour Companion App** 免费上线 Apple App Store / Google Play；**Backstage Hub** 在 StageTour.com 上线（反馈/suggestion/bug report/music suggestion for future DLC）；App 内含 **Official Game Guide**、**Stage Tour TV**、**Gear**（连接 Stage Tour Kramer guitar controller 或 drum kit，更新 firmware、调整设置）；**Drum Tuning Suite**：在 App Gear 里通过 Bluetooth 连鼓调 pad sensitivity，Windows 版稍后在 Support → Drum Tuner 下载；**Official Stage Tour Game Guide** 在 StageTour.com 可读；感谢自 **June Alpha** 起的 community testers。

### O8：A 官方 — https://stagetour.com/ （Stage Tour 官网首页/商店，Shopify 店铺产品卡）
- 抓取日期：2026-12-14（注意：Shopify `/products.json` 与产品页对本机返回 `local_rate_limited`，但首页 HTML 正常并含产品卡价格；价格是美区 2026-12-14 抓取快照，促销价可能变动）
- 关键内容（首页产品卡，原样价格）：
  - **Stage Tour Game + Kramer Wireless Guitar Controller Bundle** — Sale price **$129.99**，Regular price **$149.98**（Save $19.99）
  - **Stage Tour Game + Duo Kramer Wireless Guitar Controller Bundle** — Sale price **$199.99**，Regular price **$259.97**（Save $59.98）
  - **Stage Tour Game + Band Kit Bundle** — Sale price **$299.99**，Regular price **$369.96**（Save $69.97）
  - **Stage Tour Game + Pro Band Kit Bundle** — Sale price **$349.99**，Regular price **$469.94**（Save $119.95）
  - **Stage Tour Kramer Wireless Guitar Controller** — **$109.99**
  - **Stage Tour Drum Kit** — **$199.99**
  - **Stage Tour Microphone** — **From $19.99**
  - **CRKD Gibson Explorer Guitar Controller 20th Anniversary Edition (Multi-platform)** — **$129.99**；**CRKD Gibson SG Guitar Controller Midnight Blue Edition for PS5/PS4/PC** — **$129.99**；**CRKD Gibson Les Paul Guitar Controller Oxblood Edition** — **From $119.99**
  - **Stage Tour Pro Cymbal Expansion Kit** — **$59.99**；**Stage Tour Kick Pedal** — **$29.99**；**Drum Hub with Midi Roadie Adaptor (Multi-platform)** — **$69.99**；**Midi Roadie Adaptor** — **$24.99**
  - 产品 handles 确认：kramer-guitar-controller-and-game-bundle、stage-tour-game-duo-kramer-guitar-controller-us、stage-tour-game-band-kit-bundle-us、stage-tour-game-pro-band-kit-bundle-us、kramer-guitar-controller、drum-controller、stage-tour-microphone、stage-tour-drums-pro-cymbals-add-on、stage-tour-drums-pedal-add-on、midi-roadie-adaptor、drum-brain-with-midi-roadie-adaptor 等。

### O9：A 官方 — Steam News「Stage Tour Setlist Reveal #17」（2026-11-25 17:05 UTC）：https://steamcommunity.com/games/4452700/announcements/detail/1850460852982065 ；原始拉取：https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=4452700&count=20&maxlength=0&format=json
- 抓取日期：2026-12-14（本机 `storage` API 可达；Steam 新闻列表 20 条含 #4–#17 setlist reveals 与官方公告）
- 关键内容：
  - #17（2026-11-25）："Stage Tour will be launching with **95 songs** spanning six decades of music, making it the **biggest launch setlist in five-fret rhythm gaming history**." #17 新增四首：Polyphia feat. Sophia Black "ABC"、Sixpence None the Richer、Two Door Cinema Club、Boston；"With today's reveal, **77 of the 95 launch tracks** have now been revealed"；"**December 10 is just the beginning, with more music coming to Stage Tour through DLC in 2027.**" 并提到 YouTube Stage Tour Deepest Dive 展示 Tour Mode 等。
  - Steam 新闻列表其他官方公告：#10（2026-09-16）页面列 Current Confirmed Stage Tour Setlist (51 Songs)；#9（2026-09-09）48 Songs；#7（2026-08-12）25 Songs；September 22, 2026 "Stage Tour Closed Beta"（Closed Beta 推迟到临近发售，更新 FAQ 含 Tour Mode 信息）；PlayGround.ru 新闻为外部媒体供稿（C 级，不是官方事实源）。

---

## 通用社区源（B 级，仅作社区线索/交叉核对，不作官方事实依据）

### B1：B Community — https://stagetour.wiki/ （独立 Stage Tour Wiki；非官方，页面自述不是 RedOctane 附属；多个页面 last reviewed **2026-08-27**，发售前快照）
- 抓取日期：2026-12-14
- 关键子页（URL + 要点）：
  - `https://stagetour.wiki/faq`：release December 10, 2026；launch setlist advertised as 90+ licensed songs，截至 2026-08-12 公开 25 首；platforms PC / PlayStation 5 / Xbox Series X|S / Nintendo Switch 2；local, online and cross-platform cooperative play officially announced；instruments Lead Guitar, Groove Guitar/Bass, Drums, Vocals, PC Keyboard and gamepad；Tour Mode roguelite。页面底部 Facts last reviewed 2026-08-27。
  - `https://stagetour.wiki/guides/platforms`：四平台；平台格式差异（Steam code for PC；PS5 disc still requires an internet download；digital codes for Xbox and Switch 2）；"Nintendo Switch 2 drum hardware will not be available at launch, although drum charts can be played with Joy-Con 2 or the Switch 2 Pro Controller"（社区页面说法，官方 FAQ/Game Guide 无此细节 → 写稿标 Community/[Unconfirmed]）；account-linking/friend systems/subscriptions not detailed。
  - `https://stagetour.wiki/guides/release-date`：official Stage Tour site and product pages list December 10, 2026；页面写 "Steam currently displays the broader year 2026"（2026-08-27 时点；与 2026-12-14 O1 的 9 Dec 2026 不同，已过时）。
  - `https://stagetour.wiki/guides/controller-guide`：Kramer guitar controller **$109.99 US**，Hall Effect click strum bar、rubber membrane frets、low-latency dongle；PC supports **500Hz wireless or 1kHz wired polling**；Drum Kit **$199.99 US**，4 removable velocity-sensitive pads、adjustable stand、kick pedal、sticks、wireless dongle，cymbals and second kick pedal optional add-ons；wired/wireless microphones **start at $19.99**；PC Keyboard & gamepad for 4-Lane and 5-Lane Arcade Mode。
  - `https://stagetour.wiki/hardware`：tracked catalog contains **13** core products/bundles/accessories，prices checked **August 27, 2026**：Kramer Wireless Guitar Controller $109.99；Stage Tour Drum Kit $199.99；Stage Tour Microphone From $19.99；Game + Kramer Guitar Bundle $129.99；Stage Tour Band Kit $299.99；Stage Tour Pro Band Kit $349.99；Game + Duo Kramer Guitar Bundle $199.99；CRKD Gibson Les Paul Oxblood Controller $119.99；Stage Tour Pro Cymbal Expansion Kit $59.99；Stage Tour Kick Pedal $29.99；MIDI Roadie Adapter $24.99；Drum Hub + MIDI Roadie Adapter $69.99；Guitar Controller Backpack $49.99。
  - `https://stagetour.wiki/guides/beginner-guide`：四 band roles、inputs（official guitar/drum/mic hardware, PC Keyboard/gamepad for Arcade）、4-Lane & 5-Lane Arcade Mode、Easy–Expert（Expert Plus for Drums）；as of Aug 27 per-song difficulty and chart data not public；calibration/scoring/progression details under wraps（已过时，现以 O3 为准）。
  - `https://stagetour.wiki/guides/difficulty`：Easy/Medium/Hard/Expert officially confirmed；Expert Plus confirmed specifically for Drums；no song-level difficulty tiers or instrument chart ratings published（2026-08-27）；double-kick hardware available；calibration/assist options not announced then。
  - `https://stagetour.wiki/guides/multiplayer`：solo + cooperative local or online multiplayer including cross-platform；mix instruments in any combination；Steam references up to four players；final per-mode local/online limits recheck at launch（2026-08-27）。
  - `https://stagetour.wiki/modes/tour`：Tour Mode replayable roguelite campaign；as of 2026-08-27 no official source defines map nodes, currencies, failure conditions, route risk, reward tables, bandmate bonuses, unlock requirements（现以 O2/O3 为准）。
  - `https://stagetour.wiki/bandmates`：50+ unique bandmates officially included；complete roster, personalities and unlock conditions not publicly named as of 2026-08-27；页面明确不编造名字/立绘。
  - `https://stagetour.wiki/songs`、`https://stagetour.wiki/setlist`：25 song titles officially confirmed across seven reveal waves as of 2026-08-12（列表：RATATATA — BABYMETAL & Electric Callboy；Get The Funk Out — Extreme；Square Hammer — Ghost；Mimi's Delivery Service — Good Kid；Dani California — Red Hot Chili Peppers；Terminator Oscillator — Static-X；Island In The Sun — Weezer；Bite Me — Avril Lavigne；Airhead — Honey Revenge；For A Pessimist, I'm Pretty Optimistic — Paramore；Do Me Like That — The Paradox；Jane! — The Long Faces；The Unknowing — Jfarrari；Siren — Castle Rat；Broken Dreams, Inc. — Rise Against；Psychosocial — Slipknot；The Motherload — Mastodon；The End — Mammoth；Blind and Frozen — Beast In Black；Just Like Heaven — The Cure；Just — Radiohead；Just Pretend — Bad Omens；In the Stars — The Rolling Stones；All Star — Smash Mouth；Starlight — Muse）；per-song difficulty/instrument charts not announced then（现以 O3 95 首与 O9 为准）。

### B2：B Community — https://steamcommunity.com/app/4452700/reviews/?browsefilter=toprated （Steam 用户评测，当前最高赞页，评测 Posted 9–11 December 2026）
- 抓取日期：2026-12-14
- 关键内容（玩家评测，非官方口径；正文引用标 Community）：
  - Posted 10 December（Not Recommended，10.7 hrs）："I can't in good conscience recommend the game in its current state, at least on PC... a lot of great original ideas... too undercooked"；希望加入 more competitive modes、UI pass、playlist creation、drop-in/drop-out。
  - Posted 10 December：花 45 分钟让 Wii guitar controller 工作（"Which they said WOULD work"）未果，只能用手柄；之后玩得开心；觉得 setlist 可辨识曲目比预期少。
  - Posted 9 December：发售时没有 key rebindings，"when asked on discord they said early new year is when they'll add that functionality"（社区说法，以 O5 官方"future update patch，无日期"为准）。
  - Posted 9 December：使用 MIDI e-kit，"none of the mappings were right... there's NO REMAPPING"；devs 说支持 E-Kits 但无法正确设置控制（社区经验，对照 O3 MIDI 支持与 O5 custom bindings 待更新）。
  - Posted 9/10 December：缺 custom binds 等 QoL/settings；Arcade charting "unique and interesting" 玩得开心。
  - Posted 11 December（20+ 年 5-fret 玩家）：无 custom keybindings；hit detection wonky，有报告引擎丢输入；hit feedback 几乎缺失；strum 和 HOPO notes 看起来太像。
  - Posted 9 December：澳洲价 **$63 AUD**；键盘默认 1–5 品、Enter strum、Backspace star power，无自定义键位。
  - Posted 9 December：认为应做 closed beta；Tour Mode "interesting concept but underbaked"。

### B3：B Community — https://steamcommunity.com/app/4452700/discussions/ （Steam Community 讨论区，2026-12-14 抓取时 General Discussions 首页）
- 抓取日期：2026-12-14
- 关键内容（讨论帖标题，反映玩家问题与长尾）：`do you guys think that Stage Tour should've been early access?`；`Greedy`；`can't even close the game bro`；`this is absurd`；`Fixing Linux PS4/PS5 riffmaster blue and yellow flipped`；`edrums crashing the game`；`Anyone else having performance issues?`；`Is this game too hard?`；`ST Kramer Guitar disconnects`；`expert vocals, bad charting, needs work`；`Riffmaster has crazy motion controls`；`What song do you miss the most notes during because you are singing along?`；`Steam Deck and Xbox Riffmaster help?`；`Tour Mode`；`How do I change instruments?`。这些是社区信号，不作为官方事实断言；对应官方问题见 O5 launch update 与 O7 Drum Tuning Suite。

---

## 单页素材分节（P0 8 页，每页 ≥2 源且 ≥1 官方）

## release-date-platforms（目标词：stage tour release date / stage tour platforms / stage tour ps5 / stage tour xbox / stage tour switch 2）

### 来源 1：A 官方 — https://store.steampowered.com/api/appdetails?appids=4452700&l=english （Steam 商店页 https://store.steampowered.com/app/4452700/）
- 抓取日期：2026-12-14
- 关键内容：Steam `release_date` = **9 Dec, 2026**；平台 `windows: true / linux: true / mac: false`；`about_the_game` 写 "LAUNCHING DECEMBER 10, 2026"；PC 最低/推荐配置（见 O1 明细）；supported_languages 8 种（English, French, Italian, German, Spanish - Spain, Portuguese - Brazil, Spanish - Latin America, Polish）；categories 含 Full controller support、DualSense Controller Support、Steam Cloud、Remote Play Together、Family Sharing。

### 来源 2：A 官方 — https://stagetour.com/pages/faq
- 抓取日期：2026-12-14
- 关键内容：**December 10, 2026** 发售；平台 **PC、PlayStation 5、Xbox Series X|S、Nintendo Switch 2**；数字版可预购 **Steam、PlayStation 5、Xbox Series X|S、Epic Games Store**；区域版 **ESRB (North America)** / **PEGI | USK | ACB (Europe & Oceania)**；offline 可玩，在线多人/leaderboards 需联网；PC 最低/推荐 specs 含 Windows 10/11、Linux。

### 来源 3：B 社区 — https://stagetour.wiki/guides/platforms 与 https://stagetour.wiki/guides/release-date
- 抓取日期：2026-12-14（页面自述 last reviewed 2026-08-27）
- 关键内容：四平台 PC/PS5/Xbox Series X|S/Switch 2；社区页面称平台格式不同（PC Steam code；PS5 disc 仍需联网下载；Xbox/Switch 2 digital codes）；称 Switch 2 鼓硬件首发不提供、鼓谱可用 **Joy-Con 2 或 Switch 2 Pro Controller** 玩（[Unconfirmed]，官方 O2/O3 未证实）。**总站提示**：写稿以 O1+O2 为准，社区平台细节标 Community/[Unconfirmed]。

## price-bundles-editions（目标词：stage tour price / stage tour bundle / stage tour game bundle / stage tour discount code）

### 来源 1：A 官方 — https://stagetour.com/ （官方 Shop 首页，产品卡价格）
- 抓取日期：2026-12-14
- 关键内容：Game + Kramer Wireless Guitar Controller Bundle **$129.99**（Regular $149.98）；Game + Duo Kramer Wireless Guitar Controller Bundle **$199.99**（Regular $259.97）；Game + Band Kit Bundle **$299.99**（Regular $369.96）；Game + Pro Band Kit Bundle **$349.99**（Regular $469.94）；Kramer Wireless Guitar Controller **$109.99**；Drum Kit **$199.99**；Microphone **From $19.99**；CRKD Gibson Explorer 20th Anniversary (Multi-platform) **$129.99**；CRKD Gibson SG Midnight Blue (PS5/PS4/PC) **$129.99**；CRKD Gibson Les Paul Oxblood **From $119.99**；Pro Cymbal Expansion Kit **$59.99**；Kick Pedal **$29.99**；Drum Hub with Midi Roadie Adaptor **$69.99**；Midi Roadie Adaptor **$24.99**。价格是美区 2026-12-14 首页快照，写稿须标日期与"以商店页为准"。

### 来源 2：A 官方 — https://stagetour.com/pages/faq （HARDWARE / PRE-ORDERS）
- 抓取日期：2026-12-14
- 关键内容：官方硬件 **Kramer Guitar Controller、Stage Tour Drum Kit、wired/wireless Microphones**，可单买，也有 **bundle options with discounts**；**QR code attached to the guitar is your unique download code for the game**，扫描到 redemption page，**12am ET on December 10th** 解锁获得对应平台 key；**PS5 game + hardware bundles 带光盘（无 QR code）**；pre-order 下单时扣款（not when ships）；多件可选分开发货或合并晚发；管理 pre-order portal **stgame.io/managepreorders**；Game + Guitar bundle 可经其他零售商预购。

### 来源 3：A 官方 — https://store.steampowered.com/api/appdetails?appids=4452700&l=english （cc=us）
- 抓取日期：2026-12-14
- 关键内容：游戏本体数字版 Steam **$39.99 USD**（`price_overview.initial=final=3999`）；抓取出口区域显示 **¥ 170.00 CNY**。其他区域价（AUD/CAD/NZD/UK 等）本次未抓取 → [Unconfirmed]。

### 来源 4：A 官方 — https://stagetour.com/blogs/newsroom/shipping-update-12-9-26
- 抓取日期：2026-12-14（文章日期 2026-12-09）
- 关键内容：需求高于预期，积压严重；first wave 计划 bulk 12/1–12/10 发出，drums / pro cymbals 等大件可能延后；官网订单通过 Purple Dot 管理；**full band bundles 新 waitlist 预计 delivery January 28 to February 11**（新订单）；美国零售伙伴包括 **Amazon、Best Buy、GameStop、Target、Walmart**；支持 legacy guitar/drum controllers；数字版平台 PS5/Xbox/Steam/Epic/Switch 2 eShop。

### 来源 5：B 社区 — https://stagetour.wiki/hardware 与 https://stagetour.wiki/guides/controller-guide
- 抓取日期：2026-12-14（price snapshot 2026-08-27）
- 关键内容：13 个核心产品价格快照（与 O8 基本一致，另列 Guitar Controller Backpack $49.99；Pro Band Kit $349.99；Duo Kramer $199.99；Band Kit $299.99）；Kramer $109.99、Drum Kit $199.99、mic from $19.99。

**无 codes 说明**：O1/O2/O8 均无游戏内兑换码体系；`stage tour code` / `discount code` 类词只能回答“买断制、无兑换码；官方商店/零售折扣以当期页面为准；未发现官方 military discount 说明 → [Unconfirmed]”，禁止编造码。

## controllers-compatibility（目标词：stage tour guitar controller / stage tour controller / stage tour microphone）

### 来源 1：A 官方 — https://stagetour.com/pages/hardware-compatibility
- 抓取日期：2026-12-14
- 关键内容：PC 支持 legacy 吉他/鼓列表（CRKD Les Paul/SG、PDP Riffmaster、Guitar Hero Xplorer/Les Paul/World Tour/5/Band Hero/Warriors of Rock、Rock Band Stratocaster/Jaguar/Telecaster/Precision Bass、Beatles Hofner/Gretsch/Rickenbacker、Santroller；鼓：Rock Band 4 Wireless Drum Kit、Rock Band Wireless/Wired Drum Kit、ION Drum Rocker、Mad Catz MIDI Pro-Adapter、Santroller drums）；PS5 / Xbox Series X|S / Switch 2 短名单；`*` official dongle required、`**` adapter may be required；列表 work in progress、未列可能不支持或待确认；Switch 2 无 legacy 鼓确认。

### 来源 2：A 官方 — https://stagetour.com/pages/faq （HARDWARE）
- 抓取日期：2026-12-14
- 关键内容：Kramer® Guitar Controller、Stage Tour Drum Kit、wired/wireless Microphones；Kramer dongle 在琴颈下方槽内（需拆琴颈）；支持不用乐器控制器：Arcade 4-Lane / 5-Lane 设计给标准手柄/键盘；乐器跨平台：Xbox/PS5/Switch 2 instruments also work on PC；PS5 instruments also work on PS4/PS3；Xbox Series instruments also work on Xbox One；PC instruments also work on PS3；Microphones are not platform specific; they work everywhere；Stage Tour 控制器兼容其他游戏（PC：Fortnite Festival、GH3 & Aerosmith guitar only、GH World Tour、Clone Hero、YARG 等；Xbox Series：Rock Band 4、Fortnite Festival；PS5：Rock Band 4、Fortnite Festival PS5/PS4、legacy GH/RB on PS3；Switch 2：Fortnite Festival）。

### 来源 3：A 官方 — https://stgame.io/gameguide （Ways to Play / 06–11）
- 抓取日期：2026-12-14
- 关键内容：Kramer 特征（hall-effect strum system + clicky switches、silicon frets、Stage Tour app 自定义、控制 hub 在 strum bar 上方、全平台无线、dongle 内置可拆琴颈存储）；Microphone 标准 USB 麦、有线/无线、任何平台；Arcade 4-Lane 键位建议（G/R/B/O，left/right hand 分配）与 Arcade 5-Lane（Yellow 两个按键）；legacy hardware PC 最广；Modifiers/song speed 0.75x–1.25x；No Kick modifier。

### 来源 4：A 官方 — https://stagetour.com/blogs/newsroom/launch-update （2026-12-11）
- 抓取日期：2026-12-14
- 关键内容：**Custom button bindings** 为发售前移除功能，官方确认 "will be coming in a future update patch" 且 top priority；已知 **Instrument Support unreliability on Linux**、HOPO/Tap 过严、Calibration not saving。

### 来源 5：B 社区 — https://stagetour.wiki/guides/controller-guide ；https://steamcommunity.com/app/4452700/reviews/ ；https://steamcommunity.com/app/4452700/discussions/
- 抓取日期：2026-12-14
- 关键内容：wiki（2026-08-27）称 Kramer $109.99、Hall Effect click strum、rubber membrane frets、PC 500Hz wireless / 1kHz wired polling；Drum Kit $199.99 四 removable velocity-sensitive pads + stand + kick pedal + sticks + wireless dongle；mics from $19.99；Steam 评测与讨论反映：无自定义键位、Riffmaster/Wii 吉他兼容问题、E-kit MIDI mapping 问题、ST Kramer Guitar disconnects、Linux Riffmaster blue/yellow flipped（社区经验，非官方事实）。

## drums-guide（目标词：stage tour drums / stage tour drums gameplay / stage tour drums with cymbals / stage tour drums not registering hits）

### 来源 1：A 官方 — https://stgame.io/gameguide （Ways to Play / Drums / Note Types，p.05、10）
- 抓取日期：2026-12-14
- 关键内容：Drums = 4 drum pads + kick pedal；鼓垫按对应颜色敲，粗银色条是 kick；**Pro Drums (3 cymbals)** 是 alternate Drums instrument type，加入 cymbal notes，必须区分 pad vs cymbal（打错算 miss）；**Expert+ (second kick pedal)** 为快速 double bass sections 把每个 kick 都排上（Expert 默认假设单踏板）；**MIDI Drum Support**：PC 支持 direct MIDI，主机需 adapter；**Stage Tour Roadie MIDI Adapter** 接在 Stage Tour Drum Brain 背面（MIDI IN / USB MIDI IN）；**Drum Tap Mode** 用 drum brain 上 5 个按钮代替敲 pad；Stage Tour Drum Kit modular（drum base、4 pads、kick pedal、drum brain、stand，可加 cymbals / second kick pedal）；Switch 2 drums 标注 **releasing after launch**；Note types：Drum Pad Note、Kick、Cymbal（Pro Drums only）、Flam（同一 pad 约 1/64 双击，可选）；drums 有 **No Kick** modifier。

### 来源 2：A 官方 — https://stagetour.com/pages/faq
- 抓取日期：2026-12-14
- 关键内容：Drums = 4 drum pads + kick pedal；Pro Drums 引入 cymbal notes 需带 cymbal attachments；Expert+ 需 two kick pedals；**Tour Mode 首发不支持 Drums 和 Vocals**（官方解释：聚焦 guitar/controller）；快速 double bass 曲目兼容 Expert+。

### 来源 3：A 官方 — https://stagetour.com/pages/hardware-compatibility
- 抓取日期：2026-12-14
- 关键内容：legacy 鼓兼容——PC：Rock Band 4 Wireless Drum Kit (Mad Catz, PDP)、Rock Band Wireless/Wired Drum Kit、ION Drum Rocker、Mad Catz MIDI Pro-Adapter、Santroller drums；PS5：Rock Band 4 Wireless Drum Kit (PS4)；Xbox Series X|S：Rock Band 4 Wireless Drum Kit (Xbox One)；Switch 2：**No legacy drum kits confirmed**。

### 来源 4：A 官方 — https://stagetour.com/blogs/newsroom/stage-tour-community-update-december-9-2026 与 https://stagetour.com/blogs/newsroom/launch-update
- 抓取日期：2026-12-14
- 关键内容：**Drum Tuning Suite** 在 Companion App Gear 通过 Bluetooth 连鼓调 **pad sensitivity**，Windows 版在 Support → Drum Tuner 下载；O5 Launch Update 已知 bug 包含 **Calibration not saving**、**HOPO/Tap notes too punishing when strummed**、**note type readability on Lead/Groove & Drums**、Tour Mode bugs、Online play instability；Custom button bindings 未来补丁。

### 来源 5：B 社区 — https://steamcommunity.com/app/4452700/discussions/ 与 https://steamcommunity.com/app/4452700/reviews/?browsefilter=toprated
- 抓取日期：2026-12-14
- 关键内容：讨论区标题 `edrums crashing the game`；评测（Posted 9 Dec）称 MIDI e-kit mappings wrong 且无 remapping；另标题 `ST Kramer Guitar disconnects`、`expert vocals, bad charting, needs work`。写稿可引用为社区问题信号，答案落到 O3/O5/O7 官方能力与已知问题。

## beginner-guide（目标词：stage tour gameplay / stage tour suggestions / stage tour ps5 calibration）

### 来源 1：A 官方 — https://stgame.io/gameguide （Getting Started p.03；How to Play p.04–05；Ways to Play p.06–11；Game Modes p.12–17）
- 抓取日期：2026-12-14
- 关键内容：Calibration Audio/Video 数值 + 实时示例谱面；No Fail 推荐新手开；Modifiers 可改变谱面并 0.75x–1.25x 变速；Tutorials（general + instrument basic/advanced/pro）；Settings 创建 Stage Tour account；player panel 可改 Highway speed / Lefty Flip；Note highway 元素 Score/Streak/Multiplier（10 连击 +1 至 4x）/Crowd Energy（耗尽 fail）/Octane（上限 100，≥50 开 Stage Power 使倍率翻倍并提升 Crowd Energy）；Octane Phrase 全连 +25；Note types（Arcade、Chord、Sustain、Extended Sustain、Drums Pad/Kick/Cymbal/Flam、Lead/Groove Strum/HOPO/Tap/Sustain/Chord）；四种乐器 + Arcade 4/5-Lane；Arcade 4-Lane 官方推荐新手先玩；五种模式速览（Quickplay/Judgements/Tour/Karaoke/Practice）。

### 来源 2：A 官方 — https://stagetour.com/pages/faq
- 抓取日期：2026-12-14
- 关键内容：乐器与难度清单（Lead/Groove/Drums/Vocals/Arcade 4/5-Lane；Easy/Medium/Hard/Expert + Drums Expert+）；四核心模式 + Practice；Quickplay 最多 4 人本地/在线；Judgements 1,000,000 满分 accuracy；Karaoke 不清 fail、只判 timing；Tour roguelite 15 首 5 组 3 首、第三首 Stage Boss、失败重开、首发 Drums/Vocals 不支持；crossplay 与 offline 说明。

### 来源 3：B 社区 — https://stagetour.wiki/guides/beginner-guide 与 https://stagetour.wiki/guides/difficulty
- 抓取日期：2026-12-14（页面 last reviewed 2026-08-27，发售前）
- 关键内容：初学者可 Easy–Expert；四 band roles 与 inputs；4-Lane 4 键、5-Lane 加 Yellow；Drums Expert Plus；截至 2026-08-27 per-song difficulty/chart data 未公开（现以 O3/O2 为准）。

### 来源 4：B 社区 — https://steamcommunity.com/app/4452700/reviews/?browsefilter=toprated
- 抓取日期：2026-12-14
- 关键内容：玩家评测（Posted 9–11 Dec）提到首发无 custom keybindings、Calibration not saving（O5 官方亦确认）、HOPO/Strum 难分辨、hit detection 反馈弱等首周体验问题，可作为 beginner-guide「首发常见坑」段落的社区信号（标 Community，根因与修复状态引 O5）。

## multiplayer-crossplay（目标词：does stage tour have multiplayer / stage tour online crossplay / stage tour local multiplayer / stage tour 2 player）

### 来源 1：A 官方 — https://store.steampowered.com/api/appdetails?appids=4452700&l=english
- 抓取日期：2026-12-14
- 关键内容：categories = Single-player；Multi-player；PvP；Online PvP；Shared/Split Screen PvP；Co-op；Online Co-op；Shared/Split Screen Co-op；Shared/Split Screen；Remote Play Together；Family Sharing；`about_the_game`："Take the stage solo or with a band in cooperative multiplayer with local or online play, including cross-platform play. Mix and match instruments in any combination."

### 来源 2：A 官方 — https://stagetour.com/pages/faq
- 抓取日期：2026-12-14
- 关键内容：**Does Stage Tour support online crossplay? Yes**, play online with other people on any platform；**Can Stage Tour be played offline? Yes**, core functionality unaffected; online multiplayer and leaderboards require connection；Quickplay 可与 **up to four players locally or online**；Karaoke 最多 4 人；Tour 单人；Judgements 与 Quickplay 类似（共享多数功能）。

### 来源 3：A 官方 — https://stgame.io/gameguide （Game Modes p.12–17）
- 抓取日期：2026-12-14
- 关键内容：Quickplay "jam solo or with up to four players locally or online with any combination of instruments... No matter which platform you and your friends play Stage Tour on, you can play together with crossplay enabled"；Karaoke solo 或 up to four people；Tour 单人（roguelite）；Settings 里创建 Stage Tour account 才能 online play / post leaderboards；本地多人 connect additional controllers and press platform button on player panel。

### 来源 4：B 社区 — https://stagetour.wiki/guides/multiplayer （页面 last reviewed 2026-08-27）
- 抓取日期：2026-12-14
- 关键内容：solo play + cooperative local or online multiplayer including cross-platform；lead/groove/drums/vocals 可任意组合；PC keyboard/gamepad 为 Arcade 输入；Steam references up to four players；final per-mode limits 建议发售时复查（现已由 O2/O3 确认 Quickplay/Karaoke 4 人）。

## setlist-songs（目标词：stage tour setlist / stage tour songs / stage tour song list / stage tour song list full / stage tour setlist reveal）

### 来源 1：A 官方 — https://stgame.io/gameguide （The Launch Setlist p.24–27）
- 抓取日期：2026-12-14
- 关键内容：**95 songs at launch**；跨六个年代 **1970s–2020s**；年代数量 **1970s 3 / 1980s 6 / 1990s 10 / 2000s 11 / 2010s 14 / 2020s 51**；文字称 "The Stage Tour setlist is vast and expansive, spanning six decades of music from artists of all sizes"；完整 95 首列表 p.24–27（含 The Clash "I Fought The Law"、Boston "Smokin'"、Status Quo "Whatever You Want"、Duran Duran "Rio"、Genesis "Land of Confusion"、ZZ Top "Sharp Dressed Man"、The Cure "Just Like Heaven"、Def Leppard "Photograph"、Mötley Crüe "Kickstart my Heart"、Extreme "Get the Funk Out"、Blur "Parklife"、Spacehog "In The Meantime"、Smash Mouth "All Star"、"Tornado of Souls"、Jeff Buckley "Grace"、Sixpence None the Richer "Kiss Me"、Dream Theater "Under a Glass Moon"、Radiohead "Just"、Powerman 5000 "When Worlds Collide"、Wheatus "Teenage Dirtbag"、Alter Bridge "Metalingus"、Muse "Starlight"、Slipknot "Psychosocial"、Biffy Clyro "Tiny Indoor Fireworks"、Rise Against "Broken Dreams, Inc"、Illuminati Hotties "Pool Hopping"、Avril Lavigne "Bite Me"、Weezer "Island in the Sun"、Black Eyed Peas "Pump It"、Red Hot Chili Peppers "Dani California"、Kasabian "Fire"、Driveways "October Forever"、Static-X "Terminator Oscillator"、Ankor "Prisoner"、Bad Omens "Just Pretend"、Polyphia feat. Sophia Black "ABC"、The Darkness "I Believe in a Thing Called Love"、Billy Talent "Red Flag"、Paramore "For A Pessimist, I'm Pretty Optimistic"、Jonathan Young ft. RichaadEB "Damage Done"、The Dust Coda "Limbo Man"、Arch Enemy "Handshake With Hell"、Ed Sheeran ft. Bring Me the Horizon "Bad Habits"、Fall Out Boy "Heartbreak Feels So Good"、Two Door Cinema Club "What You Know"、Sabaton "Night Witches"、The Midnight "Sunset"、KNOWER "Overtime (live band sesh)"、Moron Police "The Phantom Below"、Volbeat "Lola Montez"、Walk the Moon "Shut up and Dance"、Wolfmother "Victorious"、Trivium "The Heart From Your Hate"、Shadowstrike "The Fiery Seas And Icy Winds"、Mastodon "The Motherload"、Ghost "Square Hammer"、Beast in Black "Blind and Frozen"、The Long Faces "Jane!"、Good Kid "Mimi's Delivery Service"、Olivia Rodrigo "ballad of a homeschooled girl"、blink-182 "MORE THAN YOU KNOW"、RATATATA、PONY "Every Little Crumb"、Ben Quad "It's Just a Title"、FINALBOSSFIGHT! "I Have to Go Now (My Planet Needs Me)"、Leon Thomas "Baccarat"、The Paradox "Do Me Like That"、Alien Ant Farm "Gaslighter"、Ratboys "Anywhere"、Sylosis "The New Flesh"、Honey Revenge "Airhead"、The Bites "Do Me a Favor"、Ando San "Identify"、Bent Knee "Illiterate"、Sum 41 "You Wanted War"、Castle Rat "SIREN"、Joker's Republic "Panic! Panic! Panic!"、Mammoth "The End"、Upchuck "Forgotten Token"、False Advertising "Next Big Thing"、Snarls "No Lock, No Prayer"、The Karma Effect "Raised on Rock N Roll"、Jfarrari "The Unknowing"、Tiny Voices "Minnesota? Wild."、Atomic Guava "Shrimp Scampi"、Judge & Jury ft. Tyler Connolly "The Urge"、Tenacious D "…Baby One More Time"、Culture Wars "Bittersweet"、Kardi "Not But Disco"、Silverstein "Negative Space"、12 Stones "Golden Child" 等）；文末："Join us in 2027 as we continue to expand the Stage Tour platform's library through DLC packs and Events."

### 来源 2：A 官方 — https://steamcommunity.com/games/4452700/announcements/detail/1850460852982065 （Steam 新闻 Stage Tour Setlist Reveal #17，2026-11-25）
- 抓取日期：2026-12-14
- 关键内容：95 songs spanning six decades；**biggest launch setlist in five-fret rhythm gaming history**；#17 新增 Polyphia feat. Sophia Black "ABC"、Sixpence None the Richer、Two Door Cinema Club、Boston；截至 #17 已公布 **77 of the 95 launch tracks**；**more music coming through DLC in 2027**。

### 来源 3：A 官方 — https://stagetour.com/pages/faq
- 抓取日期：2026-12-14
- 关键内容：Stage Tour 首发 **95 songs**，跨 six decades；以 licensed Rock and Metal 为主，也有多种曲风；歌单发售后通过 **DLC** 继续增长。

### 来源 4：A 官方 — https://store.steampowered.com/api/appdetails?appids=4452700&l=english
- 抓取日期：2026-12-14
- 关键内容：Steam `about_the_game` 称 90+ officially licensed songs featuring **Metallica、The Rolling Stones、Red Hot Chili Peppers、Olivia Rodrigo、blink-182、Paramore、Slipknot、Muse** 等。**注意**：Metallica 在 O3 PDF 可抽取文本的 95 首年代列表/曲名中未检出 → [Unconfirmed]（可能 PDF 文本抽取漏字或商店文案口径；写稿前以游戏内曲目/官方页面复核）。

### 来源 5：B 社区 — https://stagetour.wiki/songs 与 https://stagetour.wiki/setlist
- 抓取日期：2026-12-14（页面 last reviewed 2026-08-27）
- 关键内容：截至 2026-08-12 已确认 **25 song titles** across 7 reveal waves（列表见 B1）；广告称 90+ licensed songs；页面未公布 per-song difficulty/instrument charts（已过时，现以 O3/O9 为准）。

## bandmates-characters（目标词：stage tour characters / stage tour character creation / stage tour character customization）

### 来源 1：A 官方 — https://stgame.io/gameguide （The World of Stage Tour / Bandmates p.20–21）
- 抓取日期：2026-12-14
- 关键内容："Stage Tour features **over 50 different bandmates**, each with their own backstory and unique style to build your band your way."；解锁："Level up your profile, complete challenges, or use **cosmetic tokens in the Collections menu** to unlock bandmates and **alternate styles** to customize your band even further."；"These are just 10 of the over 50 bandmates available in the game."；点名 10 位：**Rex Vandal、Dahlia Raze、Magnus Draegor、Declan Kerr、Naomi Caldera、Orion Blaze、Lilith Hex、Nero Kaine、Graven Holt、June Kincaid**（各附背景简介原文）。

### 来源 2：A 官方 — https://store.steampowered.com/api/appdetails?appids=4452700&l=english
- 抓取日期：2026-12-14
- 关键内容：short_description 与 about_the_game："**50+ bandmates**"；"**BUILD YOUR BAND**：Choose from **50+ unique bandmates** and build a lineup that reflects your style. Mix, match and make your band your own."；未提及自由角色创建器/捏脸系统。

### 来源 3：B 社区 — https://stagetour.wiki/bandmates （页面 last reviewed 2026-08-27）
- 抓取日期：2026-12-14
- 关键内容：官方确认更多 than **50 unique bandmates**；as of 2026-08-27 complete roster, personalities, unlock conditions not publicly named；页面不编造名字/立绘。写稿时用 O3 的 10 位官方点名角色 + O1 "50+ unique bandmates"；对 `character creation` 类词写“官方素材只说明选择/解锁 50+ 预设 bandmates 与 alternate styles，未公布自由创建器 → [Unconfirmed]”。

## 模板路由 /tier-list 素材（非独立 P0 页；对应 matrix 的模板填实方案）

### 来源 1：A 官方 — https://stgame.io/gameguide （Ways to Play p.06–11；Tour Strategies p.15–16）
- 抓取日期：2026-12-14
- 关键内容：Arcade 4-Lane 更简单、官方建议新手先玩；Arcade 5-Lane 更复杂（Yellow 两键）；Lead/Groove 经典 5-fret（easy to jump in, hard to master，除 Karaoke 外全模式可用）；Drums 4 pad+kick、Pro Drums 3 cymbals、Expert+ 双踩；Vocals 独立 highway、Karaoke 不判音准。Tour 三套官方组合：Multiplier Build（Altered Path + Forward Thinking + Less Is More）、Crowd Energy Build（Beyond Capacity + Popularity Contest + Triple Threat）、Note Streak Build（Buffoonery + Double Time + Last Digit Trick），并给出每张 Pedal 的正负效果原文（见 O3 明细）。

### 来源 2：A 官方 — https://stagetour.com/pages/faq
- 抓取日期：2026-12-14
- 关键内容：Arcade 4-Lane 用 G/R/B/O、5-Lane 加 Yellow（两键）；Lead/Groove/Drums/Vocals/Arcade 定义；Tour Mode 首发不支持 Drums/Vocals；Effect Pedals 示例 Altered Path / Strike Bowler / Gift Horse、Consumables Green Charm / Super Star；Tour attributes 含 Multiplier、Octane、Crowd Energy、Streak、Score、Stars。

### 来源 3：B 社区 — https://stagetour.wiki/guides/difficulty
- 抓取日期：2026-12-14（页面 last reviewed 2026-08-27）
- 关键内容：无 per-song difficulty tiers / instrument chart ratings 公开发布（因此 `/tier-list` 不做歌曲难度排行，改做输入方式上手分级 + 官方 Tour builds）。

## 模板路由 /faq 素材（非独立 P0 页；对应 matrix 的 14 条 FAQ 方案）

### 来源 1：A 官方 — https://stagetour.com/pages/faq
- 抓取日期：2026-12-14
- 关键内容：release Dec 10 2026；platforms + Epic；regional versions ESRB/PEGI|USK|ACB；95 songs six decades + DLC；instruments + difficulties；Quickplay/Judgements/Karaoke/Tour (+Practice)；Tour single-player、15 songs、5 sets of 3、third Stage Boss、fail ends run、not Drums/Vocals at launch；crossplay yes；offline yes；PC specs；hardware dongle/bundles/compatibility/cross-platform instrument + other games；pre-order QR code 12am ET Dec 10；PS5 bundles disc；charge at order；manage preorders；RedOctane team + Third Kind Games + Eidos Montréal。

### 来源 2：A 官方 — https://store.steampowered.com/api/appdetails?appids=4452700&l=english
- 抓取日期：2026-12-14
- 关键内容：Steam release date 9 Dec 2026（与 O2 冲突，FAQ 需并列）；$39.99 USD / ¥170 CNY；Windows+Linux、无 macOS；categories（含 achievements、cloud、remote play together、multi-player/co-op/PvP、full controller support、DualSense）；recommendations 2,097；languages 8 种；未列 Steam Workshop / 未列 Demo。

### 来源 3：A 官方 — https://stagetour.com/blogs/newsroom/launch-update 与 https://stagetour.com/blogs/newsroom/stage-tour-community-update-december-9-2026
- 抓取日期：2026-12-14
- 关键内容：首周已知问题清单（Tour Mode bugs、Calibration not saving、HOPO/Tap 过严、Online play instability、Linux instrument support、performance、note readability 等）；Custom button bindings 未来补丁（无日期）；Companion App、Backstage Hub、Official Game Guide、Drum Tuning Suite 已上线。

### 来源 4：B 社区 — https://stagetour.wiki/faq 与 https://stagetour.wiki/guides/beginner-guide
- 抓取日期：2026-12-14（页面 last reviewed 2026-08-27）
- 关键内容：独立 wiki FAQ 摘要（release Dec 10 2026；90+ licensed songs；25 named as of Aug 12；PC/PS5/Xbox Series X|S/Switch 2；local/online/cross-platform coop；instruments；Tour Mode roguelite）；可作 FAQ 结构参考，事实以 O1–O9 为准。

---

## 事实缺口清单（[Unconfirmed] / 需复核）

1. **发售日口径冲突**：O1 Steam API `release_date` = **9 Dec, 2026**；O2 官方 FAQ = **December 10, 2026**（预购 QR 12am ET Dec 10 解锁）。两处均官方，写稿并列，不要擅自只写一个；具体解锁时刻/时区 **Unconfirmed**（仅 QR redemption 12am ET 提供线索）。
2. **区域定价**：仅抓到 Steam USD **$39.99**、CNY **¥170**（出口区域默认）与官网美区硬件价快照；AUD/CAD/NZD/UK/Canada/Australia 等 `stage tour price *` 词对应的区域价 **Unconfirmed**（未抓取各区域商店/PlayStation/Xbox/Switch 2 eShop 价格）。
3. **Metallica 曲目**：O1 Steam 商店 about_the_game 点名 Metallica，但 O3 Game Guide PDF 抽取文本的 95 首曲目列表未检出 "Metallica"（PDF 抽取中部分曲目艺人行缺失，如 "Lux Æterna"、"Tornado of Souls"、"RATATATA"，可能艺人 logo/排版未被文本层提取）→ **Unconfirmed**；写稿前需以游戏内/官方完整曲目表确认具体 Metallica 曲名（不要自行把 "Lux Æterna" 当既定事实归属，需复核）。
4. **角色创建器**：`stage tour character creation / creator / customization` 词条——官方 O1/O3/O2 只说明 **50+ preset bandmates + alternate styles**，没有宣布自由捏脸/角色创建器；"是否完全没有/以后会加" **Unconfirmed**（写“官方未公布/以选择预设 bandmates 为主”）。
5. **Demo**：Steam appdetails 无 demo appid/DLC 字段为空；官方 FAQ 未提 Demo；是否曾/将有 demo **Unconfirmed**。
6. **Steam Workshop / Mod**：O1 categories 无 Workshop；官方未宣布 mod 支持；`stage tour steam workshop` 只能答“未列出/未宣布”**[Unconfirmed]**。
7. **Steam Deck / Steam OS / Steam Machine 兼容性**：O1 appdetails 未返回 Steam Deck 兼容评级；未抓取 Deck 报告 → **Unconfirmed**（不能写 Verified/Playable）。
8. **Switch 2 鼓硬件与 Joy-Con 2/Pro Controller 鼓谱**：O3 只写 "`*Switch 2 drums releasing after launch`"；O4 说 Switch 2 无 legacy drum kits confirmed；B1 wiki 称 Switch 2 鼓硬件首发不提供、鼓谱可用 Joy-Con 2 或 Switch 2 Pro Controller → 后者为社区页面说法，官方 O1–O9 未证实 → **[Unconfirmed]**；具体发售日 **Unconfirmed**。
9. **平台表现/评价对比（Switch 2 vs PS5 等）**：无官方性能对比；B2/B3 仅为 PC 首周社区评测/讨论；`switch 2 vs ps5` 只可写已确认的硬件/功能差异（如 Switch 2 鼓硬件晚于发售、PC 支持 legacy 最广），性能帧数等 **[Unconfirmed]**。
10. **逐曲难度/歌曲 Tier 数据**：O2/O3 未公布逐曲难度评级或谱面 rating；B1（2026-08-27）也确认未发布 → 不做歌曲 tier 页，`/tier-list` 只做官方描述支撑的输入方式上手分级 + 官方 Tour builds。
11. **首发后补丁/更新状态**：截至 2026-12-14 抓到的最新官方公告是 O5（2026-12-11 launch update，正在做 update patch，未给日期/补丁号）；之后是否已发补丁、Custom button bindings 具体上线时间 **Unconfirmed**（O5 网页文案 vs Steam 同步 2026-12-12 02:01 UTC）。
12. **评测数口径**：任务简报写 1540 评测；O1 Steam API 2026-12-14 的 `recommendations.total` = **2,097**（随时间变化）；正文引用必须带抓取日期，勿把简报旧数当现值。
13. **"五 game modes" vs 四核心模式**：O1 写 five game modes；O2 列 four core modes (Quickplay, Judgements, Karaoke, Tour) + Practice Mode，合计 5；写稿按 Quickplay / Judgements / Tour / Karaoke / Practice 解释并注明官方口径。
14. **PS5 光盘版仍需联网下载 / 平台版格式差异**：仅 B1 wiki 社区页面所述，官方 O2 只说 PS5 硬件套装带光盘、区域版本 ESRB/PEGI；具体是否需要联网下载 **[Unconfirmed]**（除非官方后续确认）。
15. **硬件套装当前库存/发货日期**：O6（12/9）为 2026-12-14 前最新；full band bundle 新 waitlist 的 Jan 28–Feb 11 未写年份，写作时按上下文 "January 28 to February 11（2027）" 并标“官方原文未写年份，按 2026-12 发稿推断”。零售补货日期 **Unconfirmed**。
16. **其他**：`stage tour drums demo` / `stage tour game demo` 无 Demo 证据；`stage tour ps5 crashing` / `drums not registering hits` 为社区报告问题（B2/B3），O5 官方仅列官方已知问题清单（含 Calibration not saving、HOPO/Tap、Tour Mode bugs、Online instability、Linux instrument support 等），具体“drums not registering hits”的官方修复状态 **Unconfirmed**。
