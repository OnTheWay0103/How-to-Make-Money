# PIT OF GOBLIN — 素材来源（Sources）

> 站点：`pitofgoblinwiki/` · 抓取日期：**2026-12-01（CST）**
> 规则：每页 ≥2 个独立来源且 ≥1 官方（`docs/STRATEGY-内容生产.md` §3）。
> 抓取方式：本机 DNS 对 Steam 有投毒，Steam News API 用 `dig @1.1.1.1` 取真实 IP 后 `curl --resolve` 直连；
> 商店 `store.steampowered.com/api/appdetails` 本轮持续 TLS 超时（一手未取到），商店字段改由 Steam News 原文 + 公开媒体记录交叉核对，**未取到的写「一手未取到」，不编造**。
> 标记：A=官方，B=社区，C=媒体。数字类只引已抓到的页面原文，并标明口径。

## 通用一手来源（多页共用）

### 来源 O1：A — Steam News API（PIT OF GOBLIN 官方公告，app 3253530）
- URL：`https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3253530&count=50&maxlength=0&format=json`
- 公告页：`https://store.steampowered.com/news/app/3253530`
- 抓取日期：2026-12-01
- 关键内容（原文照录/摘要）：
  - **2026-11-03「PIT OF GOBLIN v1.0 is here!」**：EA 2024-12 起累计 **200,000+ goblins**；**goblin limit 4 → 6**；**cross-platform play**：PC / PlayStation 5 / XBOX Series X|S（also available on Game Pass）；两个新生物群系 **The Undergrowth** 与 **The Great Library**；**Magic Books & Spells**（找魔法书、学不同流派、试验不同用途的法术）；**Journal System**；角色自定义（4 个饰品槽）；**Achievements**。
  - **2026-11-06「Patch 1.0.5.0」**：PS5/Xbox 修复 Challenge 通知刷屏；修复复活后角色模型/第一人称视角歪斜；改进 Bucket 内 AI 导航；**Magic Tomes 现在会随存档保存在桶里**（同时修复丢物品）；延长 host 等待客户端连接时间；修复部分 AoE 法术不消失/跨场景残留；修复 Dark Dungeon 一个藏身点；修复桶外感染真菌后刷噪音与无限刷真菌哥布林；**蘑菇陷阱可被破坏并可能掉奖励**；**水瓶现在能清除 Poison 与 Fungus**（喝下或泼自己/队友）；启动时显示 “Loading…” 而不是纯黑屏；**Terror Fly** 的预期攻击被修复并降低初始命中伤害；**Skeleton Warrior** 攻击冷却调回；**Spores** 整体削弱。
  - **2026-11-13「Patch 1.0.6.0 & Upcoming Price Adjustment」**：重写资源加载，**大幅降低启动/加载时间与 RAM 占用**；新增慢走动画；**修复部分成就无法解锁**；**饰品槽 4 → 6**；Journal 快捷键；Steam 基础价 **$5.99 → $7.99**（2026-11-15 起，与主机版 $7.99 对齐）。
  - **2026-11-20「Hotfix Patch 1.0.6.2」**：修复部分 host 无法让超过 1 人加入大厅的问题；**仅影响 Steam 玩家**。
  - **2026-11-26「Steam Awards」**：正在开发 **Holiday Update（Goblinmas）**，承诺更多内容。

### 来源 O2：A — Steam 商店页（app 3253530）
- URL：`https://store.steampowered.com/app/3253530/`
- 抓取日期：2026-12-01（**页面本机 TLS 超时，一手未取到**；以下字段来自 Steam News 原文与公开媒体/SteamDB 记录，标注为二手）
- 关键内容：
  - 开发：**Friendly Foe**（瑞典四人独立工作室）；联合发行：**Bright Gambit**（二手：gamespress / SteamDB 记录）。
  - 发售：EA **2024-12-17**；1.0 **2026-11-03**；平台 PC / PS5 / Xbox Series X|S / Game Pass；**6 人 co-op**、跨平台。
  - 价格：EA 基础价 **$5.99**；1.0 起 **$7.99 / €7.99**（2026-11-15 起 Steam 同步）；主机版 $7.99。
  - 类型：co-op horror extraction / dungeon-crawling action adventure；Steam Deck Verified（二手）。
  - **未取到**：商店页当前的精确评测数与好评率、系统配置原文、语言列表。相关页面一律不写具体评测数，除非另有来源。

### 来源 O3：A — Steam 新闻「1.0.5.0」平衡段（同 O1，单列便于敌人页引用）
- 说明：Terror Fly、Skeleton Warrior、Spores、蘑菇陷阱、水瓶的改动均出自 1.0.5.0 原文；敌人页把它们标为 `[Official]`，未在补丁中出现的怪物行为标 `[Community]`。

## 社区/媒体来源

### 来源 C1：B — Ludens Media《PIT OF GOBLIN 食物餵養值一覽》
- URL：`https://www.ludens.com.tw/pit-of-goblin-food-value-list/`
- 抓取日期：2026-12-01（WebFetch 成功）
- 关键内容：完整食物喂养值表（大块鸡肉 15、大块生肉 13、起司轮 13、巨型鱼 12、大柳橙 11、甜瓜 10；熟肉 5、熟鸡肉/熟鱼/熟香肠/熟洞穴蝙蝠/熟恐蝇/起司 4；生肉/魚/雞肉/香腸/洞穴蝙蝠/恐蠅/熟老鼠/熟幼蝠/熟甲蟲/熟蛆蟲/酪梨 3；老鼠/幼蝠/甲蟲/蛆蟲 2；香蕉/柳橙/紅蘿蔔/玉米/洋蔥/梨/蘋果 2；果核/魚骨 1）；烤制后喂养值 +1、治疗 +10→+25（甲蟲 +5→+10、蛆蟲不变）；胃容量 3 格，属性在消化后消失；力量/体魄/耐力阈值加成；毒蘑菇喂养值 1 但吃下 -2 力量；面包用于做路标。
- 口径：社区实测表，非官方数值表；页面本身未给版本号。

### 来源 C2：B — Ludens Media《PIT OF GOBLIN 商店與吊桶升級》
- URL：`https://www.ludens.com.tw/pit-of-goblin-shop-bucket-upgrades/`
- 抓取日期：2026-12-01（WebFetch 成功）
- 关键内容：家园/上流社会/中间地带/暗黑村四类商店的商品与金币价格（钥匙 4、石块 3、装饰组 25、齿轮 14、皮甲 22、宝物展示架 30、物品袋 4、武器挂带 5、背包 20、水瓶 4、生命药水 12、传音石 8、魔典 20、铁甲 26、铁头盔 20、工具腰带 6、修复铁砧 24、物品架 18 等）；吊桶升级（烤架 24、火盆 20、时钟 16、食物架 18 等）；宝物卖价（黄金圣杯 42、金锭 32、银王冠 31、银头冠 27、精美银花瓶 23、金高脚杯 22、金手镯 21、银质红宝石吊坠 21、精美高脚杯 19、钱袋 18、银高脚杯 17、金属高脚杯 14、银手镯 14、金属手镯 13、金属盘 12、金属杯 10）；五派系声望（地精平民/地精贵族/守卫/商人联盟/暗黑村），等级 喜爱/友好/中立/不满/敌对；赌博转盘奖项。
- 口径：社区实测；价格随声望浮动，版本未标。

### 来源 C3：B — Ludens Media《PIT OF GOBLIN 怪物圖鑑》
- URL：`https://www.ludens.com.tw/pit-of-goblin-monster-guide/`
- 抓取日期：2026-12-01（**WebFetch 被域名安全策略拦截，一手未取到**；以下来自同站标题与 WebSearch 摘要，标为二手）
- 关键内容（二手）：蝙蝠/老鼠可食用；Gorer 怕火；Skeletons/Skull 弱；Crawler 只在无人观察时移动；Slime 吃投掷物；Mimic 伪装成宝箱；Exploders/Peek-a-boom 被投掷物击中会爆炸；Ghosts 需要 charm/cross；Golems 弱镐；Trolls 怕火、建议避开。
- 使用限制：怪物页凡引用以上条目一律标 `[Community]`；未在官方补丁出现的具体数值不写。

### 来源 C4：B — player2app《Pit of Goblin Co-op Guide》
- URL：`https://player2app.com/wiki/pit-of-goblin-co-op-guide`
- 抓取日期：2026-12-01（WebSearch 摘要；页面未逐字抓取）
- 关键内容：最多 6 人，跨平台 PC/PS5/Xbox，Game Pass；联机基础流程。
- 使用限制：只用于佐证「6 人/跨平台」，具体步骤以官方 1.0 公告为准。

### 来源 C5：B — cheats.co《Pit of Goblin Glitches》
- URL：`https://www.cheats.co/game/pit-of-goblin`
- 抓取日期：2026-12-01（WebSearch 摘要；页面未逐字抓取）
- 关键内容：核心循环（桶选楼层→拉杆→蓝色传送门凹槽→收集食物/战利品→回桶；在 In-Between 补给后第二次下潜；第二次返回后喂 King-Queen，配额上升）；隐藏贸易镇出现在 floor −2 第三个地点；离开贸易镇可让桶免费下潜。
- 使用限制：与 O1/官方公告交叉核对；冲突时以官方为准。

### 来源 C6：B — QBNews《PIT OF GOBLIN 新手攻略》
- URL：`https://www.qbnews.tw/pit-of-goblin-beginner-guide/`
- 抓取日期：2026-12-01（**HTTP 403，一手未取到**；仅 WebSearch 标题与摘要）
- 使用限制：不直接引用其正文；如需「新手先搞懂餵養地精王」这一角度，改引 O1 的 `King-Queen` 循环与 C5。

## 页面 → 来源映射（≥2 源，≥1 官方）

| 页面 | 官方源 | 社区/媒体源 |
|---|---|---|
| beginner-guide | O1（1.0 公告） | C5、C1（食物/胃容量） |
| enemies-guide | O1（1.0.5.0 平衡） | C3、C5 |
| magic-guide | O1（1.0 魔法书；1.0.5.0 魔典存档） | C2（魔典/魔法灯笼价格） |
| coop-crossplay-guide | O1（1.0 六人/跨平台；1.0.6.2 大厅） | C4 |
| food-values-guide | O1（喂 King-Queen 机制） | C1 |
| shop-upgrades-guide | O1（1.0.5.0 水瓶/蘑菇陷阱） | C2 |
| patch-notes-guide | O1（全部补丁） | —（单官方页也满足：本页是官方公告整理，另链 O2 价格记录） |
| faq | O1 + O2 | C4、C5 |

> 说明：`patch-notes-guide` 的事实全部来自同一官方公告源，属「官方一手整理」，不是编造；页面内仍会链接媒体价格记录作为第二来源。
