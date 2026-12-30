# DRUNKEN GODDESS REFLUX — 页面矩阵（首批 P0）

> 交付：建站协调员按 `keyword-results/drunkengoddessreflux.md` 词库整理（2026-12-30 采集：原始建议 351 / 去重 264 / 有效词条 234 / 独立词 229 / 近重复变体 5 / 噪声率 11.4% / 品牌锚定率 88.6%）。本文件**未重采、未改词库与 `CANDIDATE-POOL.md`**。
> 素材源见 `keyword-results/drunkengoddessreflux-sources.md`（每页 ≥2 源、≥1 官方；官方源 O1–O7，社区/媒体源 C1–C5）。事实基准日 **2026-12-30**，游戏版本基准 **Ver.1.0.2（2026-12-17）**。
> 口径：一个搜索意图 = 一行；页型取 `codes` / `beginner` / `tier-list` / `boss-or-mechanic` / `faq` / `nav`；首批 9 篇 P0 guide（覆盖 8 个关键词簇，角色与 Femme Soule 单独成篇）+ `/faq` + `/tier-list`（升级优先级）两个路由页。
> 事实基准（2026-12-30 抓取，Steam appdetails / 商店页 HTML / Steam News API / Steam 成就页 + 全局成就% / Alliance Arts 官方站 / GetNumberOfCurrentPlayers）：appid **4150720**；`developers` **Alliance Arts / WHO YOU**，`publishers` **Alliance Arts**；**$4.99 USD**（initial 499 / final 499 / discount 0）；**2026-12-08** 发售（Steam release_date "Dec 8, 2026"；官方公告 "launches on December 8 at 9:30 PM (Japan time)"）；**Adventure / Casual / Indie**；Steam 平台 **Windows only**（mac false / linux false）；`controller_support` full；DLC **2 个**（SOUNDTRACK 5614660 / DIGITAL ARTWORKS 5614680，各 $7.99）；**15 语言**（仅日语音频）；**35 个成就**（10 个展示 + 25 隐藏）；Steam 评测 **Overwhelmingly Positive — 95% of 17,139（English reviews） / 全球 60,847 条（95%，58,137 正）**（2026-12-30）；同时在线 **8,865**（`GetNumberOfCurrentPlayers`，2026-12-30）；官方公告：**3 Million Copies Sold**（2026-12-21）、2 Million（2026-12-12）；最新补丁 **Ver.1.0.2**（2026-12-17）。
> 竞争复核：任务下达时主 Agent 已复核（229 独立词 / 60 攻略型 / 品牌锚定 / 无撞名）；`logs/serp-verdicts.json` 无此 slug 复议记录 → 按任务前提 `P_eff < 3` 通过闸 2。差异化：全站只引官方原文（Steam appdetails / 商店页 / 22 条 Steam News 中 8 条官方公告 / Alliance Arts 官方游戏页与新闻 / 成就页官方描述 + 全局解锁率）+ 标注日期；社区/媒体汇总的机制数值逐项标 `[Community]` 或 `[Unconfirmed]`，不抄任何竞对正文或表格。
> **无兑换码**：买断制单机（is_free false，$4.99），官方渠道与词表均无 codes 词（唯一 "ai code reddit" 词是噪声/品牌旁支）→ **不建 codes 页**，`--no-codes` 建站；「有没有兑换码」并入 `release-date-price-and-platforms-faq` 与 `/faq`。
> **撞名/噪声**：词表噪声 30 条已剔除（GERD / acid reflux / drunken fist / hades 等）；"demon girl / demon liver / demon's shot / demondice" 是搜索建议把 `demon` 误拆为 `demo` 前缀产生的旁支，合并进对应页面（角色 / 卡牌 / FAQ）。
> 数据缺口提示：Steam 无官方 wiki；官方只发布了 Steam 公告（Ver.1.0.1 / 1.0.2 两条补丁说明）与 4 条里程碑公告，**游戏内具体机制（卡牌等级表、结局触发条件、钥匙获取、15 条规则）官方未发文字说明** → 正文一律标 `[Community]`（多份指南交叉一致）或 `[Unconfirmed]`（单一来源/互相矛盾）。

## 页面矩阵（P0，9 篇内容页 + 2 个路由页）

### 分组 A｜入门与规则（Beginner / Rules）

| 页面名（slug） | 目标搜索词 | 搜索意图 / 要回答什么 | 页型 | 优先级 | 素材源（≥2，含官方） | 目标词数 |
|---|---|---|---|---|---|---|
| drunkengoddessreflux-beginner-guide | drunken goddess reflux beginner guide / drunken goddess reflux tips reddit / drunken goddess reflux gameplay / drunken goddess reflux how to play / drunken goddess reflux tips | 新手上手：三杯一回合的喝酒轮盘流程（看组合 → Lock In 或 Change → 洗牌 → 打 Drunken Deception 卡 → 选杯 → 结算）；intoxication 与 safe gain = max − current − 1（到顶即输）；玩家 LEVEL 与 4 个 Story Level（每级 3 胜）；蜡烛（LEVEL 3/6/10）；Overkill 定义；前 30 分钟路线 + 新手坑（Cool Off 会永久降上限、别乱花钱买 Change、先拿银钥匙） | beginner | P0 | O1, O2, O3, C1, C2 | 1,500 |
| drunkengoddessreflux-drinks-and-abv | drunken goddess reflux all drinks / drunken goddess reflux drinks / drunken goddess reflux demon's blessing / drunken goddess reflux demons blessing water | 酒与 ABV 全表：Hellmouth 1 / Hellquila 5 / Water −3 / Hellspirytus 9 / Astaquila（Femme 当前值的一半）+ 7 种 Sin Soul 招牌酒（Lucifabsinthe / Belphemead / Satavodka / Mammotreau / Leviavit / Beelzebourbon / Asmoretto）ABV、对应灵魂与对应卡；safe gain 与 Overkill 计算；15 条 Femme's Deception 规则（Change 费用 50–300）与应对 | boss-or-mechanic | P0 | O1, O2, O4, C1, C3 | 1,400 |

### 分组 B｜卡牌与构筑（Cards / Builds）

| 页面名（slug） | 目标搜索词 | 搜索意图 / 要回答什么 | 页型 | 优先级 | 素材源（≥2，含官方） | 目标词数 |
|---|---|---|---|---|---|---|
| drunkengoddessreflux-cards | drunken goddess reflux all cards / drunken goddess reflux cards / drunken goddess reflux card guide / drunken goddess reflux how to unlock all cards / drunken goddess reflux how to unlock pukey kiss / drunken goddess reflux unlock level 4 | 全部 Drunken Deception 卡：3 基础卡（Check / Double Fist / Cool Off，Lost Souls I–III 升级）、7 张 House Special（对应 Sin Soul I–IV 升级，Lv1→MAX 阈值/效果表）、2 张状态卡（Demon's Liver / Bad Buzz）；每张卡的获取条件（如 Pukey Kiss = Asmoretto）；“unlock level 4” = 解锁卡牌 MAX 档的阈值；出牌顺序（强制选杯的卡放最后） | boss-or-mechanic | P0 | O1, O2, C2, C3 | 1,600 |
| drunkengoddessreflux-best-builds-and-combos | drunken goddess reflux best build / drunken goddess reflux combos / drunken goddess reflux build / drunken goddess reflux meta / drunken goddess reflux skills | 卡牌组合与最优构筑：Check→Demon's Blessing→Bell of Confusion 的 Overkill 套路、Double Fist 清场、Pukey Kiss 转移、Doping 叠 Demon's Liver、Breakthrough 保命、Heaven or Hell 定硬币；升级优先级（编辑意见）；不同 Story Level 的构筑变化；规则克制表 | boss-or-mechanic | P0 | O1, O2, C2, C3 | 1,400 |

### 分组 C｜结局与钥匙（Endings / Keys / Achievements）

| 页面名（slug） | 目标搜索词 | 搜索意图 / 要回答什么 | 页型 | 优先级 | 素材源（≥2，含官方） | 目标词数 |
|---|---|---|---|---|---|---|
| drunkengoddessreflux-all-endings | drunken goddess reflux all endings / drunken goddess reflux how to unlock all endings / drunken goddess reflux how to unlock endings / drunken goddess reflux ending guide / drunken goddess reflux true ending / drunken goddess reflux secret ending / drunken goddess reflux endings explained | 11 个结局全表与触发条件：Perdition / Darling Died / Self-Pollution / Riveder le Stelle / I'm In (Cocytus) / Pandora's Box / Lussuria / Behold, Hell Is Within You / Goddess Regained / Paradise Lost / A Toast to Hell；结局对应官方成就名与全局解锁率；不锁死的最优顺序 | boss-or-mechanic | P0 | O2, O3, O4, C1, C3 | 1,500 |
| drunkengoddessreflux-keys | drunken goddess reflux silver key / drunken goddess reflux golden key / drunken goddess reflux goddess fragment / drunken goddess reflux keys / drunken goddess reflux unlock door | 三把钥匙：Silver Key（L1 三胜后镜子吞 Silver Soul）、Golden Key（L2 三胜后 Golden Soul）、Goddess Fragment（L3+ Overkill → 房间 → Lustful Soul I 50 币 → 喝 Asmoretto → 用过 Pukey Kiss 并赢 → 拾取）；L3 开局 Femme 吞掉两把钥匙需 3 胜取回；「开门的门」（<3 Cursed Souls = Riveder le Stelle；3 个 = I'm In / Cocytus）；三钥齐全 → Close Hell → Level 4 108/138/168 → 终局二选一 | boss-or-mechanic | P0 | O2, O3, O4, C1, C3 | 1,400 |
| drunkengoddessreflux-achievements-guide | drunken goddess reflux achievements guide / drunken goddess reflux all achievements / drunken goddess reflux achievement guide / drunken goddess reflux 100 achievements guide / drunken goddess reflux steam achievements / drunken goddess reflux trophy guide | 35 个成就全表：10 个展示 + 25 隐藏的官方名称/描述/全局解锁率；按类别分组（封面 4 / 结局 10 / 进度 13 / 钥匙 3 / 其他 5）；最难成就（SELF-POLLUTION 2.5%、Astaquila 4.9%、I'm In 5.6%、DARLING DIED 8.9%）；成就与结局/钥匙的对应关系；成就 100% 检查清单 | boss-or-mechanic | P0 | O2, O3, O4, C3, C5 | 1,400 |

### 分组 D｜角色（Characters）

| 页面名（slug） | 目标搜索词 | 搜索意图 / 要回答什么 | 页型 | 优先级 | 素材源（≥2，含官方） | 目标词数 |
|---|---|---|---|---|---|---|
| drunkengoddessreflux-femme-soule-and-characters | drunken goddess reflux character femme soule / drunken goddess reflux all characters / drunken goddess reflux characters / drunken goddess reflux demon name / drunken goddess reflux main character / drunken goddess reflux character name | 角色：Femme Soule（ファム・スール）——Pandemonium 酒吧的酗酒恶魔、配音 Nanahira、立绘 odyk；官方人设语 "In Hell's bar, Pandemonium, a liquor-soaked demon awaits—one who loves you enough to kill you"；名字由来（femme + soule 双关 [Community]）；玩家=无名 darling；官方名单里的命名恶魔（Lucifabsinthe / Mammotreau / Satavodka / Belphemead / Beelzebourbon / Asmoretto / Leviavit = 七宗罪双关）；Femme 的 15 条 Deception 规则；游戏是否只有这些角色（无其他可玩角色） | boss-or-mechanic | P0 | O1, O2, O3, C1, C3 | 1,400 |

### 分组 E｜发售信息（Release / FAQ）

| 页面名（slug） | 目标搜索词 | 搜索意图 / 要回答什么 | 页型 | 优先级 | 素材源（≥2，含官方） | 目标词数 |
|---|---|---|---|---|---|---|
| drunkengoddessreflux-release-date-price-and-platforms-faq | drunken goddess reflux release date / drunken goddess reflux price / drunken goddess reflux ps5 / drunken goddess reflux demo / drunken goddess reflux steam deck / drunken goddess reflux mobile android | 发售平台价格 FAQ：2026-12-08 发售（JST 21:30）、$4.99、Windows only（无 PS5 / Switch / Mac / Linux / 手机）、Steam Deck（Playable/Verified 说法不一 → [Unconfirmed]）、demo 取消（2026-10-16 官方公告原因：AI 复制担忧）、15 语言仅日配、2 个 DLC 各 $7.99、销量 3M（12-21）、评测 95% of 17,139 English（全球 60,847）、配置最低需求、是否有兑换码（无）、T 级 / 内容描述、联机（单人） | faq | P0 | O1, O2, O3, O5, O6 | 1,300 |

### 路由页（不计 guide；单独列表，不占矩阵表格）

| 路由 | 目标搜索词 | 内容 | 素材源 |
|---|---|---|---|
| `/faq`（app/faq/page.tsx） | drunken goddess reflux faq | 13 条购买前问答（价格、平台、联机、时长、年龄分级/内容描述、DLC、demo 取消、Steam Deck Verified、是否有 codes、销量与评测）+ FAQPage JSON-LD | O1, O2, O3 |
| `/tier-list`（app/tier-list/page.tsx） | drunken goddess reflux tier list / drunken goddess reflux card tier list / drunken goddess reflux tier list maker | 编辑优先级排序：Drunken Deception 卡的 S/A/B/C 四层（编辑意见 + 每层依据，数值标社区口径）+ How to Read + Sources + Update Log；与 `drunkengoddessreflux-cards` 的卡牌全表分工：本页只排名不列全表 | O2, O4, C1 |

### 分组 F｜P1 / P2（D+30 前按数据补，本轮不建）

| 页面名（slug） | 目标搜索词 | 搜索意图 / 要回答什么 | 页型 | 优先级 | 素材源（≥2，含官方） | 目标词数 |
|---|---|---|---|---|---|---|
| drunkengoddessreflux-patch-notes-and-roadmap | drunken goddess reflux update / drunken goddess reflux patch / drunken goddess reflux latest version | Ver.1.0.1（12-11）/ 1.0.2（12-17）官方补丁说明 + 里程碑公告 + 未来更新（will it get updates） | boss-or-mechanic | P1 | O2, O3, C4 | 1,200 |
| drunkengoddessreflux-candles-and-cool-off | drunken goddess reflux candles / drunken goddess reflux cool off / drunken goddess reflux restroom | 蜡烛（LEVEL 3/6/10）、Cursed Soul（洗手间镜子，10 币）、Cool Off 永久降上限与 Self-Pollution | boss-or-mechanic | P1 | O2, C1, C3 | 1,200 |
| drunkengoddessreflux-99-showdowns-and-overkill | drunken goddess reflux 99 showdowns / drunken goddess reflux overkill / drunken goddess reflux astaquila | 通关后模式 99 Showdowns in Hell（当作 Level 5，1 轮 6 → 99 轮 258）、Overkill 连刷与 99 上限成就、Astaquila 规则细节 | boss-or-mechanic | P2 | O2, C2, C3 | 1,200 |
| drunkengoddessreflux-secrets | drunken goddess reflux all secrets / drunken goddess reflux secret card / drunken goddess reflux all paintings / drunken goddess reflux hidden scene | 黑兔（Bunny 成就 87%）、3 幅画（Pandora's Box）、洗手间楼梯（Darling Died）、Engagement Shot、Bad Buzz 等探索秘密 | boss-or-mechanic | P2 | O3, C3, C5 | 1,200 |
| drunkengoddessreflux-troubleshooting | drunken goddess reflux steam deck not working / drunken goddess reflux achievements not unlocking / drunken goddess reflux fps unlock | 1.0.1 冻结修复、1.0.2 Win11 Smart App Control 0x11C7、Steam Deck、成就不同步 | faq | P2 | O1, O2, C4 | 800 |
