# Professor Layton and the New World of Steam — 素材源（每页 ≥2 源、≥1 官方）

> 抓取日期统一：**2026-12-31**（除另注）。层级：**A 官方**（O1–O11） / **B 社区**（C1–C3）。
> 对应矩阵：`keyword-results/professorlaytonandthenewworldofsteam-matrix.md`（8 篇 P0 guide + `/faq` + `/tier-list`）。
> 所有事实逐条附 URL + 抓取日期；拿不到或官方未公布的写 **[Unconfirmed]**。
> 口径说明：
> - Steam appdetails 用 `l=english`（默认区 CN → ¥268）与 `cc=us`（$64.99）各抓一次；本机 DNS 污染，`dscacheutil` + `dig @1.1.1.1/8.8.8.8/9.9.9.9/223.6.6.6/208.67.222.222` 取 IP 后逐 IP `curl --resolve store.steampowered.com:443:<ip>`（成功 IP：2.19.229.190 / 23.217.66.123）。
> - `store.steampowered.com/appreviews/3384600?json=1…` 端点 302 回首页（多次试 IP 均同），评测汇总改取商店页 HTML 内嵌 `71% of the 672 user reviews for this game are positive.` 与 `game_review_summary = Mostly Positive`；单条评测正文**未取到**（标「未取到」）。
> - Steam News 用 ISteamNews API（appid 3384600，`ISteamNews/GetNewsForApp/v2`）：`steam_community_announcements` 4 条（2026-12-08、12-09×2、12-10）；另有第三方转帖 PlayGround.ru 2 条、GamingOnLinux 1 条（不计官方）。
> - 官方站：**layton.jp/jouki/**（日文正文；英文版 `en-us/`、`en-gb/`），抓取 `/jouki/` 首页、`/jouki/game/`、`/jouki/game/#minigames`、`/jouki/product/`、`/jouki/guide/faq/`、`/jouki/guide/cross-save/`、`/jouki/guideline/`（日/英各一份）、`/jouki/patchnote/ver_1_0_3/`、`ver_1_0_2/`、`ver_1_0_2_ps5/`、`ver_1_0_2_sw/`、`261207/`、`/jouki/topics/261210/`、`/jouki/premiere/report/`。
> - **社区抓不到的部分（诚实记「未取到」）**：Reddit（`reddit.com` 403 / `old.reddit.com` Blocked）；Steam Community 攻略区/讨论区（`steamcommunity.com` DNS 污染且 IP 均连接超时 000）；Steam 评测正文（appreviews JSON 302）。**竞对攻略站正文不引用**（Ludo.guide / GameWalkthrough / IGN 等一律未用作事实来源；仅 WebSearch 标题中出现，用于确认「该游戏有活跃攻略生态」，不作数据引用）。
> - 媒体评测（C 级）只引用 WebSearch 返回的标题/摘要层信息并标「Editorial — 未逐篇打开原文」；未打开原文的评测数字标 [Unconfirmed] 或不写。

---

## 通用官方源（多页共用，A 级）

### O1：A 官方 — Steam appdetails API（EN，CN 区）
- URL：https://store.steampowered.com/api/appdetails?appids=3384600&l=english
- 抓取日期：2026-12-31（`success: true`，26,295 字节）
- 关键内容（字段原样）：
  - `name`: **Professor Layton and the New World of Steam**；`steam_appid`: **3384600**；`type`: game；`is_free`: false；`required_age`: 0
  - `developers`: ["**LEVEL5 Inc.**"]；`publishers`: ["**LEVEL5 Inc.**"]；`website`: https://www.layton.jp/jouki/
  - `release_date`: {"coming_soon": false, "date": "9 Dec, 2026"}（CN 区）；US 区 `cc=us` 同 appid 为 "Dec 9, 2026"
  - `price_overview`（CN 区）：currency CNY，initial/final **26800（¥268.00）**，discount 0；US 区 `cc=us`：currency USD，initial **6499（$64.99）**
  - `platforms`: windows true / mac false / linux false
  - `categories`: Single-player, Steam Achievements, Steam Trading Cards, DualShock Controller Support, DualSense Controller Support, Steam Input API Support, Partial Controller Support, Steam Cloud, HDR available, Family Sharing
  - `genres`: [Adventure]；**无 metacritic 字段（未取到）**
  - `recommendations`: {"total": **672**}
  - `achievements`: {"total": **43**}（highlighted 前 10 条：A True Gentleman / Welcome to Steam Bison / First Puzzle / The Art of Deduction / Collectible Found / Collection Expert / A New Adventure Begins / A Moment's Rest / The Phantom Gunman [hidden] / Through the Maze [hidden]）
  - `screenshots`: 9；`movies`: 2；`dlc`: []；`content_descriptors`: ids []
  - `supported_languages`: English*, French*, Italian*, German*, Spanish - Spain*, Simplified Chinese*, Traditional Chinese, Japanese*, Korean*（* = full audio support）
  - `short_description`: "A new adventure in Professor Layton, the puzzle-filled fantasy adventure series that has sold over 20 million copies worldwide. Professor Layton and Luke find themselves drawn into a mysterious case in Steam Bison, a remarkable town of invention powered by steam engine technology."
  - `detailed_description`（要点原文）："Set in America after the end of the Wild West era, this new adventure takes place in Steam Bison, a remarkable town of invention transformed by rapid advances in steam technology." / "Features the Most Puzzles in the Series, Designed by QuizKnock — QuizKnock, the intellectual entertainment group led by quiz champion Takushi Izawa, is behind the puzzles in this latest adventure." / "An Intuitive, Hands-On Puzzle-Solving Experience — Steam Deck™ supports touchscreen controls." / "A Cast of Familiar and New Voices — Layton and Luke return alongside a colorful cast of new characters. Both familiar and new voice actors lend their talents to this new adventure." / "A Completely Revamped Exploration System — Enjoy a smoother exploration experience with new features unique to this title, including fast travel and Coindar, a robot that can detect hidden hint coins. Of course, you can also take your time exploring the streets of Steam Bison, uncover hidden puzzles, and chat with the townspeople along the way." / "Puzzles Meet Town Development — As you progress through the story, you'll encounter puzzles that contribute to Steam Bison's development. Solve them to upgrade the town's facilities and watch the town flourish." / "Daily Puzzles: A New Puzzle Every Day — New puzzles will be added daily for over a year following launch, letting you enjoy the game long after you've completed the story." / "Theme Song by Joe Hisaishi & Lilas — the game's theme song features a special collaboration between Joe Hisaishi, who composed the music, and Lilas, who wrote the lyrics and performed the song." / "Solve Puzzles Together — Whether you prefer to take your time solving puzzles on your own or gather around a big screen with family and friends to work them out together, that's all part of the fun of the Layton series."
  - `pc_requirements.minimum`: "Requires a 64-bit processor and operating system / OS: Windows 11 64bit / Processor: Intel(R) Core(TM) i3-10100F CPU @ 3.60GHz / AMD Ryzen 3 3100 / Memory: 8 GB RAM / Graphics: NVIDIA GeForce GTX1050Ti / Radeon RX 570 / DirectX: Version 12 / Storage: 22 GB available space / Sound Card: DirectX compatible soundcard / Onboard chipset / Additional Notes: Estimated performance: 1920x1080@30fps with graphics preset settings at 'Low'."

### O2：A 官方 — Steam 商店页 HTML（app/3384600，l=english&cc=us）
- URL：https://store.steampowered.com/app/3384600/
- 抓取日期：2026-12-31（165,901 字节）
- 关键内容：
  - 评测汇总：`71% of the 672 user reviews for this game are positive.`；`game_review_summary` = **Mostly Positive**
  - Steam Deck 兼容：`steam_deck` resolved_category = 3（Playable 级，本地化 token：`SteamDeckVerified_TestResult_DefaultControllerConfigFullyFunctional`、`SteamDeckVerified_TestResult_ControllerGlyphsMatchDeckDevice`、`SteamDeckVerified_TestResult_InterfaceTextIsLegible`、`SteamDeckVerified_TestResult_DefaultConfigurationIsPerformant`）；SteamOS 类别 `SteamOS_TestResult_GameStartupFunctional`
  - 社区标签（20 个）：Artificial Intelligence, Puzzle, Mystery, Fantasy, Adventure, Family Friendly, Dialogue Heavy, Singleplayer, Exploration, Anime, Steampunk, Point & Click, Story Rich, Detective, Investigation, Atmospheric, Colorful, Robots, Emotional, Visual Novel
  - 无 DLC、无 demo appid 出现在 appdetails（`dlc: []`）

### O3：A 官方 — Steam News（ISteamNews `steam_community_announcements`，4 条）
- URL：https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3384600&count=100&maxlength=0&format=json ；公告列表页 https://store.steampowered.com/news/app/3384600
- 抓取日期：2026-12-31
- 关键内容（时间 UTC / 原文要点）：
  - **2026-12-10 14:13Z 「Ver. 1.0.1a Update Notice」**："Ver. 1.0.1a of Professor Layton and the New World of Steam was released on Steam on Thursday, December 10 (JST). ■ Update Details ● Fixed an issue that could prevent players from downloading Daily Puzzles or using the cross-save feature."
  - **2026-12-09 15:28Z 「Professor Layton and the New World of Steam Out Now!」**："Featuring more puzzles than ever before in the series, this latest installment is just as fun to play on your own as it is with family and friends! Set off on a brand-new adventure with Professor Layton and Luke today!"
  - **2026-12-09 10:35Z 「Last Chance to Get the Digital Pre-Order Bonus!」**："Enjoy 11 classic tracks from the series with the Layton Series Soundtrack Selection, including Professor Layton's Theme and The Unwound Future Theme. Don't miss out!"
  - **2026-12-08 13:08Z 「Check out the release times around the world!」**："Professor Layton and the New World of Steam is launching simultaneously worldwide! An epic story and more puzzles than ever before in the series await!"

### O4：A 官方 — layton.jp/jouki 首页（日文；英文 en-us 同结构）
- URL：https://www.layton.jp/jouki/ （EN: https://www.layton.jp/jouki/en-us/）
- 抓取日期：2026-12-31（JP 51,462 字节）
- 关键内容：
  - 标题：『レイトン教授と蒸気の新世界』；ジャンル：ナゾトキ・ファンタジーアドベンチャー；機種：Nintendo Switch 2／Nintendo Switch／PlayStation®5／Steam；発売日：2026年12月10日（木）（EN: "December 10, 2026 (JST)"）；価格：7,920円（税込）（EN footer: **USD 64.99**；en-gb footer: **GBP 53.98**）；対応言語：日本語／英語（アメリカ）／英語（イギリス）／中国語（繁体字）／中国語（簡体字）／フランス語／イタリア語／ドイツ語／スペイン語／韓国語；制作・発売：株式会社レベルファイブ；Rating: **IARC 7+**（EN footer）
  - STORY：「『レイトン教授と最後の時間旅行』から１年後の物語。舞台は西部開拓時代が終わり、発展に邁進するアメリカ。レイトンはルークの手紙に導かれ、発明の町『スチームバイソン』に降り立つ。蒸気機関によって急速な技術革新を遂げた町で、大富豪の令嬢を誘拐した亡霊ガンマンや、町を脅かすゾンビのギャングなど、次々に起きる不可解な事件を解明するため、レイトンとルークが再び、壮大なナゾトキに挑む。」
  - CHARACTER（日文 CV 名原样）：レイトン教授 CV.**大泉 洋**（グレッセンヘラーカレッジ教授・考古学者）；ルーク CV.**今田 美桜**（家族の仕事の都合でアメリカ在住、「名探偵ルーク」）；双子姉妹の妹 CV.**吉岡 里帆**（大富豪アリンストン家、エリノア，発明好き・メカマニア）；双子姉妹の姉 CV.**吉岡 里帆**（エリノアより大人びた博学・舞台女優の勉強）；町一番の発明家 CV.**高杉 真宙**（スチームバイソンの発展に貢献）；大富豪・富豪議会議長 CV.**小手 伸也**（実質の市長）；保安官 CV.**山寺 宏一**（蒸気バイク）；ワシ「ファルコン」CV.**大塚 明夫**（ハゲタカと間違われるのを嫌う）；占いの館 CV.**佐藤ミケーラ倭子**（解いていないナゾを管理）
  - MUSIC：メインテーマ曲「The New World」— 作曲 **久石譲**、作詞・歌唱 **幾田りら**（YOASOBI の ikura）
  - NAZO：**QuizKnock**（クイズ王・伊沢拓司が中心の「エンタメと知」を融合させたメディア）
  - 最新トピックス日付列：2026.12.10 発売初日で全世界累計販売本数50万本突破；2026.12.29 ver.1.0.3 配信のお知らせ(PlayStation®5／Steam)；2026.12.22 配信ガイドライン緩和（12.24 追記）；2026.12.1 完成披露会・次回作情報；2025.9.25 発売時期変更のお知らせ；2024.9.29 日本ゲーム大賞2024フューチャー部門受賞

### O5：A 官方 — layton.jp/jouki/en-us/game/（ゲーム概要）与日文 /jouki/game/
- URL：https://www.layton.jp/jouki/en-us/game/ ；https://www.layton.jp/jouki/game/
- 抓取日期：2026-12-31
- 关键内容：
  - 「A Story That Unfolds as You Solve Puzzles — You'll encounter all kinds of puzzles as you explore the streets of Steam Bison. Even to meet Eggmuffin, an inventor, you'll need to solve a puzzle to find the entrance to his room... Solve the puzzle, and the story moves forward.」
  - 「The Most Puzzles in Series History — Layton and Luke face more puzzles than ever before in the series. … Along the way, you'll even come across puzzles that play a part in Steam Bison's development. Solve them to upgrade the town's facilities and watch the town flourish.」
  - 「a new puzzle will be added to Daily Puzzles every day for over a year following launch.」
  - 「Solving Puzzles Together — Whether you prefer to take your time solving puzzles on your own or gather around a big screen with family and friends to work them out together, that's all part of the fun of the Layton series.」
  - **Minigames（三款，英文名原样）**：**Sir Steeps's Café Stand** — "Use snippets of conversation between café customers to recreate the drinks they ordered. Get the drinks right, and you might hear some juicy local gossip!"；**Falcon and the Curious Egg** — "Use a mysterious device to transform ordinary items into treasure. Master its three modes: Reversal, Evolution, and Fusion!"；**Go! Robo-Duck! Go!** — "The duck robot that monitors the factory won't stop once it's set in motion! Give it the right commands to overcome obstacles and complete the operational test."
  - 日文页小游戏段（原文要点）：「ツギーンのカフェスタンド … カフェの客の会話記録を元に注文されたドリンクを再現」「ファルコンの不思議なタマゴ … 『反転の卵』『進化の卵』『合成の卵』の３種類のモード」「行け！行け！アヒルロボ … 工場を監視するアヒルロボ」

### O6：A 官方 — layton.jp/jouki/guide/faq/（日文）+ en-us/guide/faq/（英文）
- URL：https://www.layton.jp/jouki/en-us/guide/faq/ ；https://www.layton.jp/jouki/guide/faq/
- 抓取日期：2026-12-31
- 关键内容（英文原文）：
  - Switch→Switch 2 升级：「No. The Nintendo Switch version cannot be upgraded to the Nintendo Switch 2 version. To play the Nintendo Switch 2 version, you'll need to purchase it separately.」
  - Switch 版在 Switch 2 上可玩：「Yes … the same visual specifications as the Nintendo Switch version … visual performance may be more stable and loading times may be shorter」
  - Switch 2 版不能 在 Switch 上玩：「No. The Nintendo Switch 2 version can only be played on a Nintendo Switch 2 console.」
  - 两版本内容差异：「The main game content, including the story and puzzles, is the same in both versions. … visual quality … may vary … The Nintendo Switch 2 version also supports mouse controls using Joy-Con™ 2.」
  - Daily Puzzle：「a feature that brings a new puzzle every day for over a year after the game's release. To play them, open the Secret Content menu from the title screen, load your save file, and select Daily Puzzle. … select Download Puzzles while connected to the internet. … You will need a save file to access the Secret Content menu. … You can take on Daily Puzzles even before completing the game. … On Nintendo Switch 2 and Nintendo Switch, you will need to link a Nintendo Account to download puzzles … You do not need a paid subscription to Nintendo Switch Online or PlayStation®Plus to download Daily Puzzle content.」
  - 错过的日刊：「Yes. You can download puzzles that were released on days you didn't download them, as well as puzzles released before you purchased the game.」
  - 实体版：「Physical versions will only be available in Japan for Nintendo Switch and Nintendo Switch 2. The game will only be available digitally in all other regions.」
  - Switch 2 实体版：「Yes. The physical version for Nintendo Switch 2 comes on a game-key card. You'll need to connect to the internet and download the game data before you can play for the first time.」
  - 预购特典 Layton Series Soundtrack Selection：「[Physical Version] Enter the serial code … in the Nintendo eShop. … Serial codes can only be redeemed on the Japanese Nintendo eShop, not on stores outside Japan. [Digital Version] Players who pre-order the digital version by 11:59 PM on December 9, 2026 (JST) will receive the bonus content when starting a new game.」
  - 特典听法：「Open the Secret Content menu from the title screen, then select the gramophone icon in the bottom-left corner to open the Music menu」
  - 跨存档后特典：「only available on the platform where you received the early purchase/pre-order bonus … you can access it again by transferring your save data back to the original platform」
  - 存档：「You can have up to **three save files**. … autosave function that automatically saves your progress at certain points.」
  - 跨平台转移：「Yes. You can do this using the cross-save feature.」
  - 跨存档卡住：「You may have trouble connecting if your console's clock differs from the current time.」
  - 云备份：「Yes, it is supported. … a Nintendo Switch Online subscription is required」
  - Steam Deck：「Yes, the game is playable on Steam Deck.」；PlayStation Portal：「Yes, the game is playable with PlayStation Portal™ Remote Player.」

### O7：A 官方 — layton.jp/jouki/en-us/guide/cross-save/（How to Use Cross-Save）
- URL：https://www.layton.jp/jouki/en-us/guide/cross-save/
- 抓取日期：2026-12-31
- 关键内容：
  - 「By linking an Epic Games account, you can use the cross-save feature across different platforms.」
  - 「To use cross-save, you must own a separate copy of the game for each platform you wish to play on.」
  - 「The Nintendo Switch and Nintendo Switch 2 versions are separate games. To use your Nintendo Switch version save data with the Nintendo Switch 2 version, you will need to transfer it using cross-save.」
  - 「If you intend to play the Nintendo Switch version on a Nintendo Switch 2, you can transfer save data without purchasing the Nintendo Switch 2 version.」
  - 「A paid Nintendo Switch Online subscription is required to use cross-save on the Nintendo Switch 2 and Nintendo Switch versions.」
  - 上传步骤：「Continue → Upload to Cross-Save → link Epic Games account (Steam: sign in on screen; Switch 2/Switch: scan QR code; PS5: Sign In then scan QR code) → Allow → "Overwrite cross-save data with local progress?" press and hold OK → "Overwrite complete"」；也可从 Journal (Main Menu) 的 Save/Load 进入
  - 下载步骤：「Continue → Download from Cross-Save → press and hold OK to load」

### O8：A 官方 — layton.jp/jouki/guideline/（日文正本）与 en-us/guideline/（英文）
- URL：https://www.layton.jp/jouki/en-us/guideline/ ；https://www.layton.jp/jouki/guideline/
- 抓取日期：2026-12-31（日文正本优先）
- 关键内容：
  - 配信可能区間：「Up to the end of Story Chapter 3, Eggmuffin, the Genius Inventor. [Updated December 24, 2026 (JST)]」；章节结束判据：「After completing the objective "Report to Eggmuffin," make further progress in the deduction "The Culprit's Whereabouts." The save screen will then appear, marking the end of Chapter 3.」；「All content in Chapter 4 and all subsequent chapters falls outside the Allowed Gameplay Segments」
  - 区间外：「Daily Puzzle, Puzzle Index, Layton's Challenges, and Top Secret (all available in the Secret Content menu), as well as the Layton Series Soundtrack Selection early-purchase/pre-order bonus」
  - 谜题相关：「Posts that focus solely on puzzles, their hints, or their solutions are prohibited, even if they feature gameplay from the Allowed Gameplay Segments」
  - 攻略掲載：「Posting puzzles, hints, or solutions from the game is prohibited, regardless of where they are posted (including walkthrough websites, blogs, and social media), even if they relate to gameplay from the Allowed Gameplay Segments … Gameplay tips, walkthroughs, and other information about the game, such as details about its story and locations, may be posted, provided they relate to gameplay from the Allowed Gameplay Segments and Videos and Images and do not focus on puzzles, hints, or solutions.」
  - 収益化：YouTube Partner Program / Niconico Creator Incentive / Twitch Affiliate 等允许；付费墙禁止
  - 日文正文提到更新：2026.12.17、2026.12.24 两次 guideline 更新（首页 TOPICS：2026.12.17「ガイドライン内容を更新」、2026.12.24「本体機能による撮影に関する調整について(PS5)」）

### O9：A 官方 — layton.jp/jouki/patchnote/*（更新履歴）
- URL：https://www.layton.jp/jouki/patchnote/ver_1_0_3/ ；.../ver_1_0_2/ ；.../ver_1_0_2_ps5/ ；.../ver_1_0_2_sw/ ；.../261207/
- 抓取日期：2026-12-31
- 关键内容（日文要点）：
  - **ver.1.0.3（更新日 2026.12.29 JST）**：「12月30日（水）より、PlayStation®5／Steamにおいて、『ver.1.0.3』を配信予定です。※Nintendo Switch 2／Nintendo Switch に関しては、アップデートスケジュールの都合上、後日対応予定です。」内容：「日刊ナゾ通信のチュートリアルに関する調整 — 『解きかた』ボタンから確認できる各ナゾのチュートリアルについて、例題のページを追加しました」；Steam のみ「マウス操作について、操作性を改善」；ナゾ調整「一部のナゾにおいて、テキスト・イラスト等の内容を調整」；「日刊ナゾ通信」の一部ナゾのテキスト調整；不具合修正「手帳（メインメニュー）において、クイックセーブの内容が正しく表示されない事がある不具合」；その他「一部のナゾにおいて、同じ意味を持つ別の単語でも正解判定が正しく行われるように改善」「多言語版における一部の翻訳テキストの修正、改善」
  - **ver.1.0.2（更新日 2026.12.18 JST）**：「12月17日（木）より、PlayStation®5／Steam において、『ver.1.0.2』を配信開始しました。※Nintendo Switch 2／Nintendo Switch に関しては…後日対応予定」；Steam のみ「タイトル画面で『Esc』キーを押すと、ゲーム終了のウィンドウが表示される機能を追加」「『セーブ／ロード』メニューに『ゲーム終了』の項目を追加」；PS5 のみ「本体機能による撮影について、ストーリー第2章『キングガンマン・ジョー』クリアまでの範囲でも撮影できるよう更新」（配信可能区間緩和の反映）；不具合「HDR出力設定をONにした場合、本来意図した色味で画面が表示されない不具合」「『解いたナゾ／見つけたナゾ』の数に、『日刊ナゾ通信』で遊んだナゾがカウントされた状態で表示される不具合」（修正により数が変動する場合あり）；ナゾ調整「一部のナゾにおいて、テキスト・イラストの内容を調整」；翻訳テキスト修正
  - **ver.1.0.2_sw（更新日 2026.12.21 JST）**：Switch 2／Switch 向け ver.1.0.2 配信のお知らせ（一覧に 2026.12.21 付）
  - **ver.1.0.2_ps5（更新日 2026.12.24 JST）**：PS5 本体機能撮影を「ストーリー第3章『天才発明家エッグマフィン』クリアまで」に拡大
  - **2026.12.7**：「発売に合わせ、Nintendo Switch版 … 『日刊ナゾ通信』に関する機能を更新予定 … Nintendo Switch でナゾのダウンロードを行うには、インターネット接続・ニンテンドーアカウントとの連携が必要」
  - 日文 ver.1.0.2_ps5 页脚「更新内容一覧」：2026.12.29 ver.1.0.3 / 2026.12.24 撮影調整 / 2026.12.21 ver.1.0.2(Switch 2/Switch) / 2026.12.17 ver.1.0.2(PS5/Steam) / 2026.12.7 日刊ナゾ通信

### O10：A 官方 — layton.jp/jouki/topics/261210/（発売記念トピックス）
- URL：https://www.layton.jp/jouki/topics/261210/
- 抓取日期：2026-12-31
- 关键内容：「Nintendo Switch™ 2／Nintendo Switch™／PlayStation®5／Steam® ソフト『レイトン教授と蒸気の新世界』を12月10日（木）に発売」「**発売初日で全世界累計販売本数50万本を突破**」「国内のプラットフォームでは１位を獲得」「海外の一部プラットフォームでは、グローバルランキングTOP10入り」「ナゾ開発は知的エンタメ集団・QuizKnockが担当」「発売から1年以上、毎日新しいナゾが追加される『日刊ナゾ通信』を配信」「ナゾトキ特設サイト『QuizKnockからの挑戦状！』を公開 … ゲーム本編には収録されていないオリジナルのナゾに挑戦できます。すべてのナゾを解き明かすと、特別なプレゼントも」（https://puzzle.layton.jp/）；ホロライブ 兎田ぺこら×鷹嶺ルイ 発売日 21:00 配信；CM 起用 大泉洋 3 本

### O11：A 官方 — layton.jp/jouki/product/（英文・商品信息）
- URL：https://www.layton.jp/jouki/en-us/product/ ；https://www.layton.jp/jouki/product/
- 抓取日期：2026-12-31
- 关键内容：
  - Digital Version「Price: USD 64.99」；平台 Nintendo Switch 2 / Nintendo Switch / PlayStation®5 / Steam
  - 「[About the Nintendo Switch 2 and Nintendo Switch Versions] The Nintendo Switch version cannot be upgraded to the Nintendo Switch 2 version. The Nintendo Switch 2 version cannot be played on the Nintendo Switch. When playing the Nintendo Switch version on a Nintendo Switch 2, its features and performance will be in line with those of the Nintendo Switch version.」
  - Digital Pre-Order Bonus：11 tracks — Professor Layton's Theme (Curious Village) / The Elysian Box Theme (Diabolical Box) / The Unwound Future Theme (Unwound Future) / The Last Specter's Theme (Last Specter) / Mask of Miracles Theme (Miracle Mask) / Azran Legacy Theme (Azran Legacy) / Katrielle's Theme (Layton's Mystery Journey) / Folsense (Diabolical Box) / More London Streets (Unwound Future) / More Puzzles (Last Specter) / Professor Layton's Theme: Flamenco Jazz (Azran Legacy)
  - 「Pre-orders for PS5 and Steam started on November 12, 2026 (JST). Pre-orders for the Nintendo Switch 2 and Nintendo Switch digital versions started on November 19, 2026 (JST). This bonus is available to those who pre-order by 11:59 PM on December 9, 2026 (JST).」「This bonus is available in-game only.」「Paid subscriptions to Nintendo Switch Online or PlayStation™Plus are not required to claim the bonus.」「The Layton Series Soundtrack Selection will only be accessible on platforms where the pre-order bonus has been obtained, even when using cross-save.」
  - 日文页价格 7,920円（税込）

### O12：A 官方 — layton.jp/jouki/premiere/report/（完成披露会レポート）
- URL：https://www.layton.jp/jouki/premiere/report/
- 抓取日期：2026-12-31
- 关键内容：「吉岡茉祐さんが今作に登場するキャラクター『サンデー』の声を担当することを発表」；「エリノア／エリーダを演じた吉岡里帆さん、メインテーマ曲『The New World』の作曲を手掛けた久石譲さん、作詞・歌唱を担当した幾田りらさん」；「本作でナゾ開発を手掛けたQuizKnock」；「レイトン」シリーズ次回作『レイトン教授と月詠の輝耶姫（つきよみのかぐやひめ）』発表（日本舞台）

### O13：A 官方 — steamcommunity 不可达备注
- URL：https://steamcommunity.com/app/3384600/
- 抓取日期：2026-12-31 → **未取到**（`dig steamcommunity.com` 得 23.41.37.9 / 104.83.197.9，均连接超时 000）

---

## 社区/媒体源（B/C 级）

### C1：B 社区 — Steam 评测汇总（商店页内嵌）
- URL：https://store.steampowered.com/app/3384600/
- 抓取日期：2026-12-31
- 关键内容：「71% of the 672 user reviews for this game are positive.」；Summary: Mostly Positive；评测正文**未取到**（appreviews JSON 端点 302 → 首页）。
- 用法：只作「当前好评率/评测数」引用（[Community] 标注）；不引用任何单条评测观点。

### C2：C 媒体 — WebSearch 返回的评测标题/摘要（**未逐篇打开原文，只引用标题层，数字标 [Unconfirmed]**）
- 抓取日期：2026-12-31（WebSearch）
- 来源与原样标题：
  - Nintendo Life: "Review: Professor Layton And The New World Of Steam (Switch 2) - A Solid Return For The Detective Duo, Despite Level-5" — https://www.nintendolife.com/reviews/nintendo-switch-2/professor-layton-and-the-new-world-of-steam
  - Radio Times: "Professor Layton and the New World of Steam review: A whimsical return with few setbacks" — https://www.radiotimes.com/technology/gaming/professor-layton-and-the-new-world-of-steam-review/
  - Game8: "Professor Layton and the New World of Steam Review Layton's Best Adventure Yet Gets Butchered By Its Own Puzzles" — https://game8.co/reviews/professor-layton-and-the-new-world-of-steam/professor-layton-and-the-new-world-of-steam-review
  - Yahoo/Tech: "Professor Layton and the New World of Steam Review: A Baffling, Illogical Mess" — https://tech.yahoo.com/gaming/articles/professor-layton-world-steam-review-210357850.html
  - whatoplay: "Professor Layton and the New World of… Reviews & Playscore" — https://whatoplay.com/games/professor-layton-and-the-new-world-of-steam/
  - 搜到的要点（摘要层）：「200+ puzzles, the most in series history」「Picarats」「hint-coin system」「minigames (e.g. Sir Steep's Cafe) and the Coindar hidden-object side activity」「~11 hours for the main story, ~15–20 hours total」「Playscore 8.0 (Switch 2, 5 reviews)」—— **以上数字均属 WebSearch 摘要转述，未在原文核实，站内只作「媒体综述据称/据报道」或写 [Unconfirmed]，不作确定数字**。
  - 注：不同来源对早期谜题编号/名称的转述互相冲突（IGN 与 Ludo 编号不一致，WebSearch 摘要自述），站内**不引用任何谜题编号与名称**。

### C3：B/C — 攻略生态存在性信号（不作事实来源）
- WebSearch 标题层出现：IGN wiki 页（Luke's New Case / The Town's Hero / The Phantom Gunman）、ludo.guide、gamewalkthrough.net、gametruth.com、gametips.io。**仅用于说明该游戏存在活跃攻略需求，未打开正文，未引用其任何文字/数据。**

### C4：B 社区 — Reddit
- 抓取日期：2026-12-31 → **未取到**（reddit.com 403；old.reddit.com "Blocked"）

### C5：C 媒体 — GamingOnLinux / PlayGround.ru Steam 新闻转帖（非官方）
- URL（Steam News API 返回）："Professor Layton and the New World of Steam arrives December 9 with Steam Deck support" (GamingOnLinux, 2026-11-13)；PlayGround.ru 2026-12-01 "… релизный трейлер … выйдет 10 декабря"；2026-12-10 "Level-5 пытается запретить публиковать загадки из новой Professor Layton…"
- 用法：仅印证「2026-11-13 已有 Steam Deck 支持 / 12-01 释出 final trailer / 12-10 有媒体报道 Level-5 限制谜题发布」的时间线；不引用正文细节。

---

## 按页素材映射（≥2 独立来源、≥1 官方）

| 页面 | 官方源 | 社区/媒体源 |
|---|---|---|
| beginner-guide | O1, O2, O4, O5, O6, O8 | C1, C2 |
| puzzle-system-explained | O1, O4, O5, O8, O9 | C1, C2 |
| daily-puzzles | O1, O3, O5, O6, O9 | C1 |
| minigames-guide | O1, O4, O5 | C1, C2 |
| characters-and-voices | O1, O4, O5, O10, O12 | C2 |
| platforms-price-and-switch-2 | O1, O2, O4, O6, O11 | C2, C5 |
| updates-and-patch-notes | O3, O4, O9, O8 | C1, C5 |
| cross-save-and-save-data | O3, O6, O7 | C1 |
| /faq | O1, O3, O4, O6, O9, O11 | C1, C2 |
| /tier-list | O1, O5, O6 | C1, C2 |

## 未取到清单

- Steam 评测正文（appreviews JSON 302）；Steam Community 攻略区/讨论区（DNS 污染，IP 超时）；Reddit（403/Blocked）；Metacritic / OpenCritic 官方分数（未抓，WebSearch 除 whatoplay Playscore 8.0（5 reviews，摘要层）外无其他评分数字）；媒体评测原文正文（未逐篇打开）；谜题编号与谜题名称（**官方指南禁止转载，且社区来源相互矛盾 → 站内不写**）。
