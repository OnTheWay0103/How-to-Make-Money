# Football Life Simulator — 素材源（每页 ≥2 独立来源，≥1 官方）

> 抓取日期：2026-11-18 ｜ 只覆盖 Steam PC 版（AppID 3158270）
> **本机限制（如实记录）**：`store.steampowered.com` 页面与 `/api/appdetails` 从本机全部 IP 均连接超时（逐 IP 试过 system DNS + 1.1.1.1 / 8.8.8.8 / 9.9.9.9）。因此官方数据取自 Steam 的其它公开接口（`api.steampowered.com` 的 `IStoreBrowseService`、`steamcommunity.com` 的成就统计与官方公告），商店正文（About This Game）通过第三方站的逐句摘录交叉确认，并在下列条目里标出哪一段属于「摘录」而非「直读」。

## 通用官方事实（全站适用）

### 来源 A1：Official — Steam 商店 + 商店数据接口
- URL：https://store.steampowered.com/app/3158270/ ｜ 接口：`https://api.steampowered.com/IStoreBrowseService/GetItems/v1/`（appid 3158270，language=english, country_code=US）
- 抓取日期：2026-11-18（接口直读；商店页面本机不可达）
- 关键内容：
  - 名称 `Football Life Simulator`；开发商 `Ludu Arts`；发行商 `Ludu Arts`；franchise 字段 `Devotion Interactive`
  - 类型：Indie / Simulation / Sports（第三方站一致：VORYTHIC、potiondeals）
  - 发售：`original_steam_release_date` = 2025-04-11（EA 上线）；`steam_release_date` = 2026-11-04（1.0，带 `release_from_early_access_date`）
  - 分类：`supported_player_categoryids: [2]`（单人）；`feature_categoryids: [23, 62]`（Steam Cloud、Family Sharing，按 Steam 分类编号）
  - 商店短描述原文：*"Live a footballer's whole life: matches, training, and an open city to drive through between them. Build a career, spend what you earn, and deal with everything fame brings."*
  - 评测：`review_count 1810`、`percent_positive 70`、`review_score_label "Mostly Positive"`
  - 标签（权重前几）：Football (Soccer)、Life Sim、Simulation、Sports、First-Person、Economy、Romance、Time Management…

### 来源 A2：Official — Steam 成就统计页
- URL：https://steamcommunity.com/stats/3158270/achievements/
- 抓取日期：2026-11-18
- 关键内容：`29 achievements (11 rare)`，页面列出 26 条（其余 3 个为隐藏成就）。全部名称 / 描述 / 全球完成率见下节表格。

### 来源 A3：Official — Steam 官方公告（开发商 FLS Team / Ludu Arts 发布）
- 索引 URL：https://steamcommunity.com/games/3158270/announcements/
- 抓取日期：2026-11-18
- 已读取并引用 7 条（每条单独 URL 见下）：

| 日期 | 标题 | URL |
|---|---|---|
| 2026-11-13 | Football Life Simulator v1.03 - First-Person View and Fixes | https://steamcommunity.com/games/3158270/announcements/detail/671759636714488588 |
| 2026-11-11 | Wide-Screen Support, Safer Saves and Fixes | https://steamcommunity.com/games/3158270/announcements/ |
| 2026-11-06 | Bug Fixes and Improvements | https://steamcommunity.com/games/3158270/announcements/detail/717921005394198921 |
| 2025-07-20 | New Update Live #7 - Character Customization | https://steamcommunity.com/games/3158270/announcements/detail/526475043169894446 |
| 2025-07-03 | FLS - HOTFIX | https://steamcommunity.com/games/3158270/announcements/detail/526472884483263930 |
| 2025-06-24 | New Update Released #6 | https://steamcommunity.com/games/3158270/announcements/detail/526472250495336946 |
| 2025-06-02 | New Update Released #5 | https://steamcommunity.com/games/3158270/announcements/detail/526470348349115560 |
| 2025-05-24 | New Update Released #4 | https://steamcommunity.com/games/3158270/announcements/detail/526469713762452603 |
| 2025-05-06 | New Update Released #3 | https://steamcommunity.com/games/3158270/announcements/detail/526467811082503851 |

- 关键原文（逐条，保留专有名词与数字）：
  - 2026-11-13（v1.03）：*"Press V to switch between first-person and third-person view"*；驾驶时可转头看四周；修复训练、存档、NPC 对话、HUD、进球庆祝预览、老虎机、离场动画等错误。
  - 2026-11-11：*"The game now checks whether your drive is almost full… prevent the game from starting or saving"*；*"Clicking the stadium now opens the weekly simulation calendar instead of taking you straight to a match, helping prevent in-match fainting or vomiting caused by energy loss when skipping days"*；*"Finn Hawthorne no longer appears at the gym outside the Arch-Rivalry storyline"*；*"XP level-up rewards earned from minigames now appear one at a time"*；超宽屏适配；飞镖/二十一点/收集面板修复。
  - 2026-11-06：*"We made an important change to the dribbling mechanic"* + 稳定性修复。
  - 2025-06-24（#6）：*"The old stat system has been removed — we've transitioned to an experience-based progression! … stats no longer increase directly. Now, you earn experience through training sessions and level up to improve your player."*；另修 transfer season / 存档 / 时间停止 / 地图像素化。
  - 2025-06-02（#5）：转会系统上线（*"Transfer System is Live!"*）；**手动训练模拟**一键完成；可在家里玩主机游戏；**Skip to Match**；比赛提醒面板。
  - 2025-05-24（#4）：新增国家/联赛/球队；训练与健身房小游戏可手动模拟；**Massage Room**（恢复身体与士气）；可交互物体高亮；采访系统问题更真实。
  - 2025-05-06（#3）：**Vortexia Night Club** 上线（跳舞、社交、NPC、曲目与舞蹈动画）；*"Your character's social status will evolve based on your nightlife choices. Perhaps a scandal is on the horizon…"*；训练赛时长下调 20%。
  - 2025-07-20（#7）：角色自定义（发型/发色、肤色、脸型与胡须、眼睛颜色），兼容已有存档；后续将加纹身、服装、衣橱系统。

### 来源 A4：Official — 1.0 公告（转载核对）
- 官方 URL：https://store.steampowered.com/news/app/3158270/view/1847920302239166 （本机不可达）
- 核对转载：https://steamcozy.com/news/1847920302239166.html（原文逐节转载，署名 FLS Team，2026-10-30）
- 抓取日期：2026-11-18
- 关键内容：1.0 于 2026-11-04 结束 EA；*"one continuous city where you can walk and drive"*、*"The days of selecting a destination on the map and teleporting there are over"*；**旧存档不继承**（*"Existing saves will not carry over to 1.0"*）；自 2 月 11 日完成 **2,127** 项开发/修 bug 任务；新增 World Cup 与国家/国际赛事（含对阵表）、**60+ 新比赛内场景**、新训练活动与小游戏、伤病/恢复/治疗、进球庆祝、任务与 **Life Path** 选择、**Relics** 系统、**饥饿 / 体力 / 心情**及其对后续日期的影响、全新 UI、载具行销处/停车/车库、购物/理发/配饰/手表、手机相机与姿势。

### 来源 A5：Official — Steam 成就（名称 / 描述 / 全球完成率，2026-11-18）

| 成就 | 描述 | 全球完成率 |
|---|---|---|
| New Friends | Made your first mate | 92.3% |
| Night Owl | Danced through the dark | 91.6% |
| Iron Fist | Lifted like a beast | 91.1% |
| First Step | Grass met greatness | 78.1% |
| Heartbreaker | So close, yet so far | 77.8% |
| Perfect Strike | Sniped the top corner | 77.7% |
| Positioning Artist | Master of right place | 69.2% |
| On the Road to Fame | Mic drop moment | 56.8% |
| First Sign | Your journey begins, are you excited? | 52.8% |
| Shooting Beast | Lethal boots equipped | 47.6% |
| A Star is Born | Hat-trick to fame | 42.4% |
| First Boo | Boo'd and bruised | 40.2% |
| Man of the Match | Gamechanger certified | 38.9% |
| Dribbling Wizard | Break ankles professionally | 35.3% |
| Fan Favorite | Crowd's new crush | 32.1% |
| First Date | Date night kickoff | 25.2% |
| First Flirt | Love entered the pitch | 22.2% |
| My Little Pal | Shoes of destiny | 14.7% |
| Disgusting | Gross but human | 7.1% |
| Golden Strike | First shot, first glory | 5.7% |
| Condition Beast | Outran your shadow | 5.4% |
| I'm the Champion! | Champion of dreams | 5.3% |
| Hard Worker | Trained till sunrise | 3.5% |
| Favorite Spot | Reserved seat: unlocked! | 3.3% |
| Goal Machine | Net breaker unlocked | 3.0% |
| Master of the Field | Reign over the green | 1.4% |

（页面标注 29 个成就，公开列出 26 个；剩余 3 个为隐藏成就，未见官方说明。）

## 第三方来源（C 媒体 / B 社区）

### 来源 C1：Media — TechTudo（葡萄牙语，2025-11-03 发布 / 17:30 更新）
- URL：https://www.techtudo.com.br/guia/2025/11/football-life-simulator-game-permite-viver-carreira-igual-a-de-neymar-edjogos.ghtml
- 抓取日期：2026-11-18
- 关键内容：PC 版为第一人称生涯模拟；建角色可选**国籍**与**效力国家/联赛**；外观可改发型、肤色、脸型、胡须、纹身；核心度量为 **energia（体力）**、**fome（饥饿）**、**necessidade de ir ao banheiro（上厕所）**；健身房提升**属性**；**sessões de treinamento（训练课）** 与 **partidas de treino（训练赛）**；比赛是「de momento em momento」、靠反应与 timing，动作含 **driblar（盘带）、chutar（射门）、dar um carrinho（铲球）**；酒吧可认识人并发展恋爱；家里买 **boa TV / cafeteira de luxo（好电视 / 豪华咖啡机）** 会帮忙；可收集豪华车、雇家政、度假旅行；风险行为含 **jogos de azar（赌博）、使用提升表现的违禁物质、卖比赛结果（打假球）**；**手机版是"另一个更简化的游戏"（"um jogo diferente, simplificado"）**。

### 来源 C2：Media — MegaGames 上手文
- URL：https://megagames.com/games/football-life-simulator
- 抓取日期：2026-11-18
- 关键内容：命名系统 `energy system`、`Match Day Minigames`、`Lifestyle Creep`、`Relationship Management`；比赛关键时刻为 **free kick / crucial pass / intercepting a ball**；资源含 **energy、chemistry、happiness、match fitness、mood**；活动含与队友相处提升 chemistry、直播打游戏赚外快、泡吧、和女友吵架、赌场赌工资、买家具；购置链为 **bicycle → sports car**、**studio flat → mansion**，**new mattress / better items 提供 energy recovery 与 mood 的被动加成**；页面把发售日写成 2025-04-11（那是 EA 上线日，1.0 为 2026-11-04 —— 以官方为准）。

### 来源 C3：Media — potiondeals 商店特性摘录
- URL：https://potiondeals.com/en/games/football-life-simulator
- 抓取日期：2026-11-18
- 关键内容：开发商/发行商 Ludu Arts；发售 2026-11-04；**列表价 $19.99，抓取时 -40% 即 $11.99**；评测 *"Mostly Positive (1.8k)"*；逐条摘录商店特性：开放城市（步行/驾车/昼夜）、买车/停车/车库、World Cup 与赛事对阵、**50+ in-match scenarios**（官方 1.0 公告写 **60+**，以官方为准）、分支人生选择、训练含 **shooting / dribbling / positioning / technique**、伤病与治疗、**hunger / energy / mood 影响次日**、购物与外观（理发、配饰、手表）、NPC 友谊与恋爱、过场与进球庆祝、**Relics**、手机相机、游戏内手机（叫服务、点外卖）、家居装饰、电视/广播/杂志、赌场、**press conferences**、城市小游戏。

### 来源 C4：Media — steamcozy（含价格追踪与 1.0 公告转载）
- URL：https://steamcozy.com/games/football-life-simulator.html ｜ 公告：https://steamcozy.com/news/1847920302239166.html
- 抓取日期：2026-11-18
- 关键内容：1.0 于 2026-11-04 上线；**列表价 $19.99，抓取时 -40% = $11.99，历史低价 $8.99**；引述玩家评测 *"Had shooting high"*、*"maxed shooting"*、*"one breakfast for a whole day"*、*"go to toilet once a day"*；特性含单人、Steam Cloud、Family Sharing、宽屏支持；29 个成就。

### 来源 C5：Media — download.com.vn 新手技巧（越南语，未标明平台）
- URL：https://download.com.vn/meo-choi-football-life-simulator-danh-cho-tan-thu-192159
- 抓取日期：2026-11-18
- 关键内容：训练在健身房与其它训练区；方向为力量、体能、射门、传球；与队友/教练/对手建立关系会影响士气与状态；去酒吧社交；时间模拟功能可跳过次要活动；表现好可升联赛、涨工资、拿到更好球队的邀请；可自定义住宅。**该文未写明 PC 还是手机版**，只作交叉参考，未单独立论。

### 来源 C6：Community — Steam 更新消息的社区复述（仅用于印证，不作事实依据）
- 检索日期：2026-11-18
- 内容：2025-06-24 更新后训练改为「经验→升级」而非直接加属性；与官方原文一致，故以官方为准。

## 按页面归档（≥2 源，≥1 官方）

| 页面 | 官方源 | 第三方源 | 结论强度 |
|---|---|---|---|
| beginner-guide | A1、A3（1.0 / 1.03 / #6）、A4 | C1、C2、C4 | 高：循环与版本事实全官方 |
| money-guide | A1、A3（#3 / 1.0.x）、A4 | C1、C2、C3、C4 | 中：收入结构官方只给「工资/奖励」，具体数值无官方 |
| training-guide | A3（#6 / #4 / #5）、A5、A4 | C1、C3 | 高：XP 系统为官方原文 |
| match-guide | A3（1.0.x / 2026-11-06 / A4 60+ 场景）、A5 | C1、C2、C3 | 高：比赛形式与动作有官方+媒体互证 |
| city-guide | A3（1.0 / 1.03 / 1.0.x）、A4 | C1、C2、C3 | 高：城市、载具、手机均官方 |
| relationships-guide | A3（#3 / 1.03 / #4）、A5 | C1、C2、C5 | 中：社交机制官方有「社交地位/丑闻」，具体数值无 |
| achievements-guide | A5、A1 | C4 | 高：全部取自 Steam 官方统计 |
| faq | A1、A3、A4 | C1、C3、C4 | 高：发售/价格/平台/单人/存档均有源 |

## 明确无法确认（写进页面时必须保持 [Unconfirmed]）

- 具体属性名全表与数值上限（官方从未公布；只有射击/盘带/位置感/体能可从成就与商店特性推断）
- 初始工资、奖金、转会费、车辆与房产的具体价格
- 是否有 Steam Deck 验证状态（Steam 商店的 Deck 兼容接口本机不可达）
- 主机版（PS5 / Xbox）是否存在：Steam 只有 Windows；无任何官方主机公告
- 3 个隐藏成就的名称与条件
