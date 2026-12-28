# GRIMKEEP — 页面矩阵（首批 P0）

> 交付：建站协调员按 `keyword-results/grimkeep.md` 词库整理（2026-12-22 采集：原始建议 204 / 去重 143 / 有效词条 47 / 独立词 47 / 近重复变体 0 / 噪声率 67.1% / 品牌锚定率 32.9%；本文件**未重采、未改词库与 `CANDIDATE-POOL.md`**）。
> 素材源见 `keyword-results/grimkeep-sources.md`（每页 ≥2 源、≥1 官方；官方源 O1–O6，社区源 C1–C3）。事实基准日 **2026-12-29**，游戏版本基准 **Patch of December 22, 2026（v1.4，含 Run History / Win Badge）**。
> 口径：一个搜索意图 = 一行；页型取 `codes` / `beginner` / `tier-list` / `boss-or-mechanic` / `faq` / `nav`；首批 8 篇 P0 guide + `/faq` + `/tier-list` 两个路由页。
> 事实基准（2026-12-29 抓取，Steam appdetails / Steam 商店页 HTML / Steam News API / 官方站 grimkeepgame.com heroes·dice·combos·items·faq / PlayStation Store / Steam 评测页 / 讨论区）：appid **3509380**；开发商=发行商 **Resolution Games**；**$14.99 USD**（Steam 2026-12-29 抓取 initial 1499 / final 1499 / discount 0；PS Store $14.99）；**2026-11-30** 发售（Steam release_date "Nov 30, 2026"；PS Store releaseDate 2026-11-30）；**Adventure / Indie / RPG**；Steam 平台 Windows + macOS（Linux 无）；**PS5 同步发售**（官方站 + PS Store 10014269，PS Store 评分 4.48 / 234 ratings）；categories：Single-player, Steam Achievements (30), Full controller support, DualSense Controller Support, Save Anytime, Steam Cloud, Family Sharing, Playable without Timed Input 等；**16 种界面语言**（含英语全音频：English*, French, Italian, German, Spanish - Spain, Portuguese - Brazil, Portuguese - Portugal, Russian, Simplified Chinese, Swedish, Ukrainian, Japanese, Korean, Traditional Chinese, Polish, Turkish）；Steam **Mostly Positive — 79% of 569**（2026-12-29，All Reviews）；同时在线 **142**（`GetNumberOfCurrentPlayers`，2026-12-29）；最新补丁 **2026-12-22**；官方站自述 **Steam Deck Verified + Steam Machine Verified**。
> 竞争复核：`logs/daily-scan-2026-12-29.json` buildQueue #3（C 池，评测 569，独立词 47，攻略型 17，攻略型占比 36.2%，P_eff 1<3 gate2 过）→ 无撞名，词表指向 Resolution Games 的骰子构筑 roguelite。差异化：全站只引官方原文（Steam appdetails / 商店页 / 30 条 Steam 公告 / 官方站 heroes·dice·combos·items·faq 页 / PS Store）+ 标注日期，数值逐项带来源，未确认项标 `[Unconfirmed]`，不抄任何竞对正文。
> 撞名/噪声扫描：词表 47 条逐条扫过 — 全部指向本作（`grimkeep board game` / `grimkeep igg games` / `grimkeep game ai` 唯一疑似「非本作」的三条，与原名解析后属品牌搜索的邻近词，不建独立页；`grimkeep switch` 是平台询问，并入 FAQ；`grimkeep tutorial / trophy guide / demo / review / steam key / metacritic` 均为品牌信息类词）。噪声集里 `grim keeper` / `grimkeep` 近音词（DQM / LEGO / 桌游）已在采词时剔除，不建页。
> **无兑换码**：买断制单机（Steam is_free false，$14.99），官方渠道与词表均无 codes 词 → **不建 codes 页**，`--no-codes` 建站；「有没有兑换码」并入 `release-date-price-and-platforms-faq` 与 `/faq`。
> 数据缺口提示：Steam 评测 top-rated 页为赞/踩混排（10 条中 8 条负评），未获取 30 天近期评测百分比 → 标 `[Unconfirmed]`；官方未公开 16 hero skills 名称清单（12-02 公告列 4 个新技能名：Morning Coffee / Rigged Dice / Deadly / Armored）；7 个可玩角色中官方只公开了 3 个（Beast / Huntress / Feral）的机制细节，另 4 个（Once Prince / Prisoner / Tailor / Dunce）仅有官方站基础数值与起始物品。

## 页面矩阵（P0，8 篇内容页 + `/faq` + `/tier-list`）

### 分组 A｜入门与构筑（Beginner / Build）

| 页面名（slug） | 目标搜索词 | 搜索意图 / 要回答什么 | 页型 | 优先级 | 素材源（≥2，含官方） | 目标词数 |
|---|---|---|---|---|---|---|
| grimkeep-beginner-guide | grimkeep beginner guide / grimkeep how to sacrifice / grimkeep gameplay / grimkeep guide | 新手上手：官方战斗公式 `(Dice Points + Combo Points) × Mult`；5 颗骰子 roll · reroll · 提交进攻 / 留手防御；Combo 表（Pair 5 CP → Royal Court 100 CP）；11 种骰子效果；英雄技能上限 3 个 & 技能点解锁；道具是主要成长（装备即解锁进起始池）；The Sacrifice 机制（剩次数时死亡可续命——12-01/10-20 官方公告确认存在，具体次数 [Unconfirmed]）；The Beast / The Huntress / The Feral 起手差异；3 条「别再这么打」的新手坑（单 combo 只用一种、不为 6 留高面骰等） | beginner | P0 | O1, O3, O4, O5, C1 | 1,500 |
| grimkeep-crucible-guide | grimkeep crucible / grimkeep crucible guide / grimkeep crucible recipes / grimkeep crucible combinations / grimkeep crucible combos / grimkeep crucible items | The Crucible 全部机制：把两件道具「熔」成一件（保留两件规则并程序化拼接）；**顺序不同结果不同**（官方原话 "two different outcomes depending on the order you put them into"）；组合上万种，部分更弱但只占一格，部分极强，部分无意义；部分组合产出**手工设计**的隐藏道具（配方线索在 Grimoire，官方说「probably take a whole community to find all」）；12-22 补丁改动（Crucible 道具可触发其他道具 / 可解锁成就 / 可解锁角色）；遭遇节点 ≠ 店主（12-02 起遭遇节点不会随机变成战斗）；与 The Ritual、The Duplicator 的区别；12 条已确认可合成的道具原词条（来自官方站 items 页） | boss-or-mechanic | P0 | O1, O3, O4, O5, C1, C2 | 1,400 |

### 分组 B｜骰子、组合与必买道具（Dice / Combos / Items）

| 页面名（slug） | 目标搜索词 | 搜索意图 / 要回答什么 | 页型 | 优先级 | 素材源（≥2，含官方） | 目标词数 |
|---|---|---|---|---|---|---|
| grimkeep-dice-and-combos | grimkeep dice combos / grimkeep unidentified brew / grimkeep unidentified crystal / grimkeep unidentified scroll / grimkeep unidentified items | 公式与骰子全表：Dice Points、Combo Points、Mult 三者各受什么影响；18 个 Combo 的官方基础 CP（Pair 5 / Two Pairs 10 / Three Pairs 40 / Three in a Row 20 … Royal Court 100）；11 种骰子（Normal / Strong / Deadly / Poison / Armored / Gold / Healing / High / Low / Sixes / Ones）具体数值（Strong +10 CP、Deadly +1 Mult、Armored +10 Defense、Gold +10 Gold、Healing +3% HP、Poison 2% 敌最大生命/层）；3 个 Unidentified 道具（Brew +50 Max Health / Potion +1 dice slot / Scroll +1 item slot）与 12-01 对 Unidentified Brew 的改动；骰子袋扩容途径（Bag of X、Unidentified Potion 等） | boss-or-mechanic | P0 | O1, O3, O4, O6, C1, C2 | 1,400 |
| grimkeep-best-build-and-items | grimkeep best build / grimkeep all items | 最优构筑：官方确认的 5 条主力构筑轴（Royal Court 六 6、Straights、Five of a Kind、Three of a Kind、Six of a Kind）对应的官方道具；可确认的同轴组合（Crown + Three of a Kind / Wolf Tooth Necklace + Huntress / Bag of X 系列 + 4 颗以上攻击）；12-04 对 Studded Pauldrons 的单卡削弱（亿级金币流被砍）；Left/Right Monkey Paw 重做；官方「无 raw win-rate 表」→ 明确标 editorial；给 3 套起步构筑（编辑建议）+ 道具 rarity 分级（官方站列出的 Legendary / Rare / Uncommon / Common）；含 ≥5 行数据表 | boss-or-mechanic | P0 | O1, O3, O4, O5, C1 | 1,400 |

### 分组 C｜角色与解锁（Characters / Heroes / Unlocks）

| 页面名（slug） | 目标搜索词 | 搜索意图 / 要回答什么 | 页型 | 优先级 | 素材源（≥2，含官方） | 目标词数 |
|---|---|---|---|---|---|---|
| grimkeep-all-characters | grimkeep all characters / grimkeep best character / grimkeep best class / grimkeep how to unlock all characters / grimkeep how to unlock characters / grimkeep unlock characters / grimkeep how to unlock the ones prince / grimkeep how to unlock the once prince | 7 个可玩英雄全表：The Beast（250 HP / 100 Gold / Unlimited Rerolls 每次 10 Health / Red Rose）、The Huntress（200 HP / 150 Gold / Tactical Fighter / Wolf Tooth Necklace）、The Feral（150 HP / 200 Gold / Feral Power / Claymore）、The Once Prince（100 HP / 1000 Gold / Full Regeneration / Crown）、The Prisoner（150 HP / 300 Gold / Underdog's Determination / Shackles + 2 消耗格）、The Tailor（175 HP / 800 Gold / Giant's Bane / Smooth Rock）、The Dunce（150 HP / 200 Gold / Lucky Dunce：7 颗骰子但只 4 个道具格 / Feathers）；解锁顺序（首批 2 个 Beast + Huntress；Feral 首个可解锁，官方原话「find an item that gives an extra die」）；12-22 补丁：Feral 解锁从 Attack press 起算（此前打断攻击也能解锁）；Win Badge 与 Run History 只统计 1.4 之后 | boss-or-mechanic | P0 | O1, O3, O4, O5, C1, C2 | 1,500 |

### 分组 D｜版本与路线图（Patch / Roadmap）

| 页面名（slug） | 目标搜索词 | 搜索意图 / 要回答什么 | 页型 | 优先级 | 素材源（≥2，含官方） | 目标词数 |
|---|---|---|---|---|---|---|
| grimkeep-roadmap-and-patch-notes | grimkeep roadmap / grimkeep update / grimkeep patch notes / grimkeep new update | 版本路线：12-22 补丁（v1.4）全量要点（Run History、Win Badge、12 月/1 月季节道具与 Snow 天气、技能拖拽、Reset Tutorial、Gamepad bumpers 全选 / 取消骰子、Hemlock Dust 调整、11 条 bug 修复）；12-04 / 12-02 / 12-01 补丁要点（Full keyboard support + Key Bindings、Game Speed slow/normal/fast、Restart Run、难度调整、4 个新技能）；发布后累计 6 条公告时间线；**2027 Q1 官方路线图**（Patch 5：New Tutorial / Run History / Victory Badge / Bug Fixes；Major update：New Character The Piper+Items、**Corruption Mode**、New Character The Soldier+Items、New Character The Stranger+Items，标注 Approximate timeline）；12-18「Updates Since Launch」官方自述已在改的平衡 | boss-or-mechanic | P0 | O1, O2, O3, C1 | 1,300 |

### 分组 E｜BOSS 与区域（Boss / Enemies）

| 页面名（slug） | 目标搜索词 | 搜索意图 / 要回答什么 | 页型 | 优先级 | 素材源（≥2，含官方） | 目标词数 |
|---|---|---|---|---|---|---|
| grimkeep-bosses-and-final-boss | grimkeep bosses / grimkeep final boss | 敌人与 Boss：官方确认的敌人名（The Ram / The Maggot / The Housekeeper 为 12-09 新增 3 种；The Weaver 12-01 被削弱；The Anger、The Grimalkin、The Portal 为 10-20 更名）；The Princess 是最终 Boss 且**分 2/3 阶段**（12-02 存档修复公告原话 "the Princess fight's second or third stage"）；The Town Crier / Weaver / We The People 是 Boss（12-04 公告把它们的 Bestiary 图标从 Boss 改回普通）；敌人意图预告机制（每回合先看到敌人下一步动作）；The Wyvern 的 pierce + poison 攻击（社区帖，标 Community）；**官方未公布各 Boss 的 HP / 招式表 / 弱点 → 标 [Unconfirmed]，不给假数字**；给「已知敌名 × 官方事实」表 + 玩家实测观察（标 Community） | boss-or-mechanic | P0 | O1, O3, O5, C1, C2 | 1,300 |

### 分组 F｜购买信息（购买前 FAQ）

| 页面名（slug） | 目标搜索词 | 搜索意图 / 要回答什么 | 页型 | 优先级 | 素材源（≥2，含官方） | 目标词数 |
|---|---|---|---|---|---|---|
| grimkeep-release-date-price-and-platforms-faq | grimkeep release date / grimkeep game price / grimkeep ps5 / grimkeep ps5 price / grimkeep ps5 release date / grimkeep ps5 review / grimkeep game review / grimkeep review / grimkeep steam / grimkeep steam charts / grimkeep steam key / grimkeep switch / grimkeep demo / grimkeep metacritic / grimkeep reddit | 购买前信息：2026-11-30 发售（Steam + PS5 同步）；$14.99 USD（Steam & PS Store，12-29 无折扣）；Steam 平台 Windows + macOS，Steam Deck Verified + Steam Machine Verified；PS5 版单机 / 遥控游玩；**没有 Switch 版**（官方渠道未见 [Unconfirmed]）；Demo 已于 10 月 Steam Next Fest 后下架；16 种语言；Steam Mostly Positive 79% of 569，PS Store 4.48 / 234 ratings；同时在线 142；官方无 metacritic 分；无兑换码；Steam key 只在 Steam 购买/礼物 | faq | P0 | O1, O2, O6, C1 | 1,400 |

### 路由页（不计 guide；单列不占矩阵行）

| 路由 | 目标搜索词 | 内容 | 素材源 |
|---|---|---|---|
| `/faq`（app/faq/page.tsx） | grimkeep faq / grimkeep game / is grimkeep on switch / is grimkeep multiplayer / grimkeep steam deck | 12–16 条购买前问答（短问短答）+ FAQPage JSON-LD | O1, O2, O5, O6, C1 |
| `/tier-list`（app/tier-list/page.tsx） | grimkeep tier list / grimkeep best character / grimkeep best build / grimkeep best skills / grimkeep best class | 编辑优先级排序：7 个英雄的优先级 + 起手道具优先级（S/A/B/C）+ How to Read + Sources + Update Log（与 `grimkeep-all-characters` 同口径；每条写清官方数值或标 editorial） | O1, O3, O4, O5 |

## P1 候选（D+30 前按数据补，本轮不建）

| 页面名（slug） | 目标搜索词 | 搜索意图 | 页型 | 优先级 | 素材源 | 目标词数 |
|---|---|---|---|---|---|---|
| grimkeep-the-ritual-guide | grimkeep the ritual | The Ritual 遭遇：给道具加随机额外能力，push-your-luck 增多失败率；12-22 加入道具卡揭示；12-17 前可从 Grimoire 看到未识别文本 | boss-or-mechanic | P1 | O1, O5 | 1,000 |
| grimkeep-hero-skills | grimkeep best skills | 16 个英雄技能：上限 3 个、技能点解锁、12-02 降费 / 新技能 Morning Coffee / Rigged Dice / Deadly / Armored；完整列表未公开 [Unconfirmed] | boss-or-mechanic | P1 | O1, O2, O5 | 1,000 |
| grimkeep-unlocks-and-progression | grimkeep trophy guide / grimkeep achievements | 30 个成就与解锁：装备即解锁道具（进起始池）、地图绑定道具池、20+ 成就名（Steam）、技能点、Win Badge 仅 1.4 之后 | faq | P1 | O1, O2, O5 | 1,000 |
| grimkeep-troubleshooting | grimkeep won't launch / grimkeep crash | 启动失败（Windows Smart App Control 0x11C7，Steam 讨论区 16 回复）、FSR 崩溃历史、存档问题 | faq | P2 | C1, C2 | 800 |
| grimkeep-run-history-and-stats | grimkeep run history | 12-22 新增 Grimoire > Runs tab：character / 结束地点 / Skill Points earned，仅统计 1.4 之后开局 | boss-or-mechanic | P2 | O2 | 800 |
