# 旧站维护补页执行结果 2026-12-17（01:12 队列）

队列：`logs/maintenance/2026-12-17/queue.json`（213 条，12 站，PV>100 且状态=加码/维持）

## 已处理（5 个页面级事项，覆盖 12 条队列行）

| 站点 | 关键词（代表） | 动作 | 目标页 / 线上 URL | 补充内容 | 非文字元素 |
|---|---|---|---|---|---|
| gonefishingwiki | gone fishing difficulty levels（24 曝光，pos 5.0）+ beer bonus（17，4.6）+ how to gamble（16+11，6.6–6.9）+ what does the heart do（15，12.1） | add-section | `/guides/gone-fishing-beginner-guide` | 把原 Difficulty 小节扩为「GONE Fishing Difficulty Levels Explained」：Peaceful / Average Angler / Fishing Veteran / Jeremy Wade / Hardcore 的官方效果（拉力 −10%、初始 MAX tension +15%、JW 最少饵/最短日/+20% 传奇神话概率、Hardcore 强制）；JW 解锁自 1.0 Boss；官方 FAQ +20% 与 9 月 Fish Inflation Act 25% 的数值漂移写明。新增「Beer Bonus」：Beer Score 属 Bait Score 乘区，1 月改递减曲线（首罐 8%）、9 月改 drunk 0–400 每罐 40 至多 +20%、Alcoholic 特长三倍时长、画面可关。新增「How to Gamble Fish」：赌池提示、烹饪与赌博相乘（50→75→750）、Gambler's Doubloon / Gamblers Touch。新增「What Does the Heart Do」：祭坛献心单人免死一次 / 多人复活 1 人、单人离场或使用即消失；补心=6 阶饵（butcher table，bait score 99）与 10-22 JW 禁用→10-28 恢复的补丁史 | 新增 5 行难度对照表 + 4 行 Beer 表（页面原有表保留） |
| voidbreakerwiki | void breaker scream trigger（36 曝光，pos 4.9）+ voidbreaker scream trigger（14）+ scream trigger void breaker（12） | add-section | `/guides/beginner-guide` | 新增 H2「VOID/BREAKER Scream Trigger (SCREAM_TRIGGER.MIC): How the Mic Fire Mode Works」：SCREAM_TRIGGER.MIC 是 corrupted 开火模组，用麦克风输入代替按键开火且仍给属性；须先在武器轮盘选该 fire mode；只监听系统默认输入设备（开发者 liv 原话）；已知 bug（暂停/开背包地图后失效、被禁手雷技能的 corruptor 撞掉后不再恢复、多麦克风/Discord/虚拟设备选错设备）；save-quit-resume 绕过；截至 1.0.11（2026-11-27）补丁未列修复，开发者已记录并「looking for a solution」 | 新增 6 行 Q/A 表（页面原有表保留） |
| voidbreakerwiki | void breaker additional execution（17 曝光，pos 5.7） | add-section | `/guides/weapons-and-unlocks` | 新增 H2「Module Executions: What "Additional Execution" and Repeaters Mean」：execution = 模组可重复效果的层数；重复效果写在模组卡底部（部分模组重复无效）；重复同类模组或插槽 repeater/invoker 工具模组可加层；官方成就 Mod Maxxing「Repeat a module to have 4 or more executions」、HARD RESET「chassis mods… allowing some effects to be repeated」、1.0.11 修 Catalyst Adapter repeater；补「chaos modifier 最多两层重复」的社区规避 | 新增 5 行术语表（页面原有表保留） |
| queensdomainwiki | queens domain initiate emergency shutdown（24 曝光，pos 8.6）+ queens domain emergency shutdown（13，10.1） | add-section | `/guides/ancient-world-walkthrough` | 新增 H2「Initiate Emergency Shutdown: How to Skip a Power Tower Puzzle」：1.01.04（2026-11-06）官方「Added options to make some late game puzzles less frustrating」；社区报告塔顶终端可「activate emergency shutdown」用约 15 金币（15g/15c 两说）跳过 Shock Rifle 点灯谜题，塔计为关闭并推向三塔开门；关机后刷更多无人机；不影响 Ossi 科学家数据终端；同时改写原「two ways out」为三条路并补 FAQ | 新增 5 行报告详情表（页面原有表保留） |
| queensdomainwiki | queens domain money farm（23 曝光，2 点击，pos 9.35） | add-section | `/guides/shop-and-ancient-coins` | 新增 H2「Queen's Domain Money Farm: Best Ancient Coin Routes」：Verdant Hollow 湖畔存档柱（2 只 Orphic Undulacritas 约 7 金、60–70% 掉率；上方 Occultist Manticore 8 金，Epha daggers 更易；传送回存档柱重置不休息）、Siraatsu Castle 前厅（狙击手稳定掉钱、盾女概率 7 金币袋，AOE 武器）、Tower of Knowledge 雕像/书堆（一分钟循环+武器 XP）、卖 Treasure、探索新区域；Extravagant Hourglass / Fossilized Fish 加成；bestiary 查掉落；Petrified Garden 蜈蚣是 Spirit Oil 非金币 | 新增 6 行路线表（页面原有表保留） |

## 跳过（其余 205 行已归组写进 `skips.json`）

- queensdomainwiki 75 行：tower-of-knowledge / silver-skull / endings / bosses / diempo mausoleum / okjubo（Okbujo）等已由现有页/小节覆盖；`tower of wisdom` 为社区对 Tower of Knowledge 的别称（Steam 讨论 11-07），别名 FAQ 留队列；`auto put away items` 无可靠来源留队列；emergency shutdown 与 money farm 本轮已补。
- voidbreakerwiki 17 行：greed test 系列仅一条 Steam 讨论提及「greed test chamber」（Fragmented Zone），无第二独立来源，留队列不编；multiplayer / mods / tips / chaos fragments / entity rifle / trophy 均已有页覆盖；剩余为其他游戏/歧义噪音。
- shiftatmidnightwiki 39 行：deer man/antler guy、norbert、45 位新客、doppelganger 名单、restocking stuck、dentist/detective/controller/mayor 等均已由现有页覆盖；tvtropes 第三方站词；final warning 指向不明留队列；money shift game 错配。
- cpm2wiki 17 行：drag race rewards / coins / money 全由 coins-money-guide 与 beginner-guide 覆盖；20cv vs magnacut 为刀具钢材错配；coin car list/size 无来源。
- ironnestwiki 10 行：scout plane vs star shell 已有 reconnaissance-guide 专节；triangulate/medals/pet cat/size/second mission/tutorial 等均由现有页覆盖。
- gotownwiki 7 行：品牌词与 layout 已覆盖（best-layout-guide）；map size 无官方数据。
- nivalisnightswiki 15 行：photo（photo-mode-snapshot-quest-guide）、honeycomb、network、decoration、retirement party、character creation 等均已有页；cyberpunk 系列为邻接对比词，由 cloudpunk-comparison-guide 覆盖。
- gonefishingwiki 7 行：guide service/richland chambers/texoma 为现实钓鱼服务错配；tips and tricks 由 beginner-guide 覆盖；shark man 由 enemies-guide 覆盖；boss baby 无来源。
- zedzonewiki 9 行：boil water/traits/tips/workshop/map 等已覆盖；does loot respawn 仅有社区讨论（容器不重生、敌人/NPC 重生带物资），无官方原文，留队列；zone by zip code 噪音。
- lunariumwiki 5 行：game map 由 exploration-guide 覆盖；interactive map 无来源；how long to beat golden sun/dusk/for the king 为其他游戏错配。
- psychosleuthwiki 2 行、dragonswordwiki 2 行：现有页覆盖或错配（sotn ring of arcana=Castlevania）。

## 验证证据

- `node scripts/lint-guides.mjs <site> --changed`：3 站 0 ERROR（WARN 均为既有 h1 / 长文 length 提示）
- `node scripts/seo-check.mjs --site <site> --live --report logs/seo-fix-<site>.md`：3 站 exit 0，ERROR 0（gonefishing 17 WARN / voidbreaker 11 / queensdomain 13）
- `node scripts/check-ad-slots.mjs <site> --live`：3 站 exit 0
- `pnpm build`：3 站 exit 0（gonefishingwiki / voidbreakerwiki / queensdomainwiki）
- 部署：3 站 `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh deploy-wiki-site.sh <site>` exit 0，均写入 `logs/deploy-log.jsonl`（脚本打印「alias → 未知」，下方线上复验已证实）
- 线上复验（`dig +short @1.1.1.1` + `curl --resolve`）：
  - gonefishingwiki `/guides/gone-fishing-beginner-guide` HTTP 200、H1=1、命中 "Difficulty Levels Explained" ×4、命中 "What Does the Heart Do" ×6；sitemap 含 gone-fishing-beginner-guide
  - voidbreakerwiki `/guides/beginner-guide` HTTP 200、H1=1、命中 "SCREAM_TRIGGER.MIC" ×16；sitemap 含 beginner-guide
  - voidbreakerwiki `/guides/weapons-and-unlocks` HTTP 200、H1=1、命中 "Module Executions" ×4；sitemap 含 weapons-and-unlocks
  - queensdomainwiki `/guides/ancient-world-walkthrough` HTTP 200、H1=1、命中 "Initiate Emergency Shutdown" ×6；sitemap 含 ancient-world-walkthrough
  - queensdomainwiki `/guides/shop-and-ancient-coins` HTTP 200、H1=1、命中 "Money Farm" ×6；sitemap 含 shop-and-ancient-coins
- 未新增/删除既有 URL（5 个均为原页 add-section），无 301 需求；非文字元素全部为 ≥5 行结构化数据表，未新增图片文件。
- 未改 `lib/seo-config.ts` / `lib/adsterra-zones.ts`，未新建站点。

## 剩余队列

213 条队列中 12 条由本次 5 个页面级事项覆盖；其余 205 条在 `skips.json` 中按站记录跳过理由（含留队列项：queensdomain tower of wisdom 别名、auto put away items；voidbreaker greed test；zedzone does loot respawn；cpm2 cpm 2 size；gotown map size；nivalis 等）。

---

# 第 2 轮（02:12 队列：150 条，12 站）

队列：`logs/maintenance/2026-12-17/queue.json`（生成时间 2026-12-16T18:12:30.676Z；站点：tapetotape / fallentear / expeditionssamurai / tearsofmetal / casualtiesunknown / bigwalk / neonabyss2 / godzillamelee / spiritvale / themound / sephiria / waterparksimulator）
说明：本批与 2026-12-16 02:12 队列为同一批 12 站；高分行中的 godzilla「two largest cities / tier list / rage」、sephiria「planet build」、waterpark「royal hammer」、tapetotape「tips and tricks / benchwarmers」等已由 12-15 / 12-16 轮覆盖（GSC 窗口滞后），本轮逐行复核后只做 5 个仍有真实缺口且有 ≥2 来源的小节。

## 已处理（5 个页面级事项，覆盖 5 条队列行）

| 站点 | 关键词（代表） | 动作 | 目标页 / 线上 URL | 补充内容 | 非文字元素 |
|---|---|---|---|---|---|
| waterparksimulatorwiki | waterpark simulator star employees worth it（自动补全，score 45） | add-section | `/guides/staff-management-guide` | 新增 H2「Star Staff: Are Star Employees Worth It?」：星号是「工作室彩蛋署名不是强度评级」（开发者 Hai Cayplay 原话 "star doesn't alway mean super duper stats. The star staff is an easter egg."）；Mama（保安 $1,000/天，海报解锁，会清光流氓导致 Museum/Yogi 需要流氓的步骤卡住，1.0.91 用 Day off 规避；9-13 后玩家报告体力掉得快，有反例报告解雇重聘后恢复 1,100 体力/18s 恢复）、Kade（救生员，8-21 加入，海报秘密解锁，玩家称是 CaseOh 梗型雇佣）；随机星员工（Caylus、Sophia、DorianE、Quackso 强；Travis 105s 休息；Patrik 慢；Hugo/Nick 弱）；星员工不自动优于普通候选，按工资+属性读；super staff 排核心岗之后 | 新增 10 行星员工对照表；页面原有 staff types / hiring order 表保留 |
| godzillameleewiki | godzilla destroy all monsters melee remastered super knock down（25 曝光，pos 7.36，score 31） | add-section | `/guides/beginner-guide` | 新增 H2「Super Knockdown: What It Is and How to Trigger It」+ 1 条 FAQ：Super Knockdown 是最强击退（「flying several hundred meters away」，红闪；白闪=格挡）；三条触发路径（Rage 攻击本身 / Rage 期间 Knockdown→Super Knockdown、Stagger→Knockdown / 非 Rage 仅对极度脆弱目标强击）；2002 原版数据（Wikizilla，remaster 99% 机械保真，标注未逐帧在 remaster 复验）；Rage 25 秒 +20% 伤害、用 Rage 攻击即结束 Rage，权衡是否保留普攻；两奖杯 Super Scales（对 King Ghidorah 25 次）、Super Armor（对 Kiryu 25 次），任意模式累计；双手柄本地 Versus、Rage token、Down+攻击键（Ghidorah Down+X / Kiryu Down+Circle）、一 token 可多次击倒 | 新增 6 行击退类型表（Light / Stagger / Knockdown / Super Knockdown / Null / Stun）；原 Rage 表保留 |
| tapetotapewiki | tape to tape controls（27 曝光，pos 10.93，score 31） | add-section | `/guides/beginner-guide` | 新增 H2「Tape to Tape Controls (Xbox, PlayStation and Keyboard)」：Settings → Controls 为最终依据（1.0 改了移动/手感）；Tpose Gaming 1.0 按键表（移动/传球/垫传/腕射/重击射门/身体冲撞/戳球/技能）；默认戳球是位置重叠不是按钮（Modern Squad 改手动）；推荐手柄、旧 2023 Xbox 表已过时；守门员按键要在球门前查、守门员属性不是按键 | 新增 8 行 Xbox/PlayStation/Keyboard 按键表；原页面表格保留 |
| tapetotapewiki | tape to tape crit chance（24 曝光，pos 7.21，score 30） | add-section | `/guides/achievements-guide` | 新增 H2「Tape to Tape Critical Chance: How to Reach 100% for Ricky Kirby」：Critical Chance 决定射击是否暴击；四来源与数值（Stix +10%、Glass Cannon +50% 非暴击断杆、Game Seven Glasses 每节最后 20 秒 +50%、Point Sniper 蓝线附近 +20%/升级 30%）；Stix+Glass Cannon+Game Seven Glasses 最后 20s = 110%；Ricky 任务判定「出手时 ≥100%」不是进球；数值来自 2026-11-11 社区攻略、1.0 重平衡过，以卡面为准；Golden Helmet 暴击加成随装备 relic/power-up 变化、非固定百分比 | 新增 5 行暴击来源/条件表（含表头 6 行）；原 Benchwarmer 表保留 |
| tapetotapewiki | tape to tape what does size do（22 曝光，pos 6.77，score 20） | add-section | `/guides/squads-guide` | 新增 H2「What Does Size Do in Tape to Tape?」：Size 非外观——in-game glossary 引文「larger skaters hit harder, withstand more contact and occupy more space」「smaller skaters accelerate, stop and turn more quickly」；身体冲撞结果取决于 speed + size + Checking；Size 不会自动提高显示 Speed/Checking（10-24 后玩家实测无变化）；无通用最优体型；size-changing reward 要读原文/对比前后/实战测试；无官方倍率/阈值 | 新增 6 行「角色 × 大小体型」决策表；原 squad 表保留 |

## 跳过（其余 145 行已按站写进 `skips.json`）

- tapetotapewiki 11 行：tips and tricks / benchwarmers / how to score goals / difficulty 已在 talents-tier-list、achievements-guide、beginner-guide 覆盖；kinesiology tape、tape binding、tape cutter、tape in extensions、make tape without tape 为现实胶带/接发词误入；tape transfer、benchwarmer boost 无可靠机制来源留队列。
- godzillameleewiki 51 行：two largest cities / largest cities / win melee matches 系列（2026-12-16 已补 stages-guide + Beyond the Boundary）、tier list / DAMM 系列（12-16 已补 tier-list-guide）、rage 系列（12-16 已补 beginner-guide）、all-characters / roster / monster list / kaiju list、sightings、beyond the boundary、grab 均已覆盖；super knock down 本轮已补。
- bigwalkwiki 22 行：2 人/多人的 split screen、local、couch coop、same console、how many people 均已在 multiplayer-coop-guide / faq 答「无本地合作确认、2–12 人在线」；push to talk、gourd holder/lose gourd、puzzles、walkthrough 已覆盖；big walk wikipedia 为导航词；dev team size 无官方人数来源留队列；ticket to ride / long walk 为错配。
- sephiriawiki 17 行：planet build 系列已在 combo-system-guide「Planet builds」；build tier list / highest dps 在 crossbow-build-guide；build preset 在 inventory-side-bag-guide；guardian build 在 chapter-guide；hard mode rewards 在 hard-mode-guide；build planner / best companion build 无可靠来源留队列；korean / build planete 低置信或拼写变体。
- fallentearwiki 6 行：lilac mire / golem ruins / full map / ending explained 已由 map-regions-guide 与 endings-guide 覆盖；trophy guide 成就列表社区源冲突（EA 12 个 vs 1.0 61 个未证实、无官方列表）留队列不编。
- tearsofmetalwiki 6 行：character unlock / 3rd character / tier list / character list / character builds 均已有专页或专节。
- casualtiesunknownwiki 5 行：multiplayer 与 chest drain / CPR / Ringer's solution 已由 multiplayer-and-coop-guide 与 medical-and-injury-guide 覆盖。
- neonabyss2wiki 4 行：wonder room 已由 neon-abyss-2-wonder-room 覆盖；teddy bear room 与 wonder room cat 经 WebSearch 无任何官方/社区确认，不编、留队列。
- themoundwiki 5 行：monster list / creatures / tips and tricks 已由 enemy-bestiary / blood-moon-guide / extraction-guide 覆盖；elder guardian minecraft 为错配。
- spiritvalewiki 5 行：scout / acolyte leveling 与 fps boost 已由 class-leveling-guide / connection-server-guide 覆盖；skyrim 为错配。
- waterparksimulatorwiki 11 行：royal hammer 系列已由 repair-breakdown-golden-hammer-guide 覆盖；star employees 本轮已补；research points farm、cool down people on fire 已覆盖；who created/made 开发者 CayPlay 已在站内多页写明；how long is a day 无已验证真实日长、chaos water park coupon code 错配、inspo 低置信，留队列。
- expeditionssamuraiwiki 1 行：expeditions rome classes tier list 为另一游戏 Expeditions: Rome 错配。

## 验证证据

- `node scripts/lint-guides.mjs <site> --changed`：3 站 0 ERROR（waterpark 2 篇通过；godzilla 4 篇 5 WARN 均为既有 h1 / length；tapetotape 3 篇 2 条 length WARN）
- `node scripts/seo-check.mjs --site <site> --live --report logs/seo-fix-<site>.md`：3 站 exit 0，ERROR 0（waterpark 54 WARN / godzilla 9 / tapetotape 5，均为既有 canonical/长度/词数）
- `node scripts/check-ad-slots.mjs <site> --live`：3 站 exit 0
- `pnpm build`：3 站 exit 0（waterparksimulatorwiki / godzillameleewiki / tapetotapewiki）
- 部署：3 站 `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh deploy-wiki-site.sh <site>` exit 0，均写入 `logs/deploy-log.jsonl`（脚本打印「alias → 未知」，下方线上复验证实）
- 线上复验（`dig +short @1.1.1.1` + `curl --resolve`）：
  - waterparksimulatorwiki `/guides/staff-management-guide` HTTP 200、H1=1、命中 "Star Staff" ×4 / "Mama" ×8 / "Caylus" ×8；sitemap 含 staff-management-guide
  - godzillameleewiki `/guides/beginner-guide` HTTP 200、H1=1、命中 "Super Knockdown" ×20 / "Super Scales" ×6 / "red flash" ×4；sitemap 含 beginner-guide
  - tapetotapewiki `/guides/beginner-guide` HTTP 200、H1=1、命中 "Tape to Tape Controls" ×4 / "Saucer pass" ×2 / "Settings → Controls" ×8；sitemap 含 beginner-guide
  - tapetotapewiki `/guides/achievements-guide` HTTP 200、H1=1、命中 "Critical Chance" ×10 / "Game Seven Glasses" ×8 / "Golden Helmet" ×4；sitemap 含 achievements-guide
  - tapetotapewiki `/guides/squads-guide` HTTP 200、H1=1、命中 "What Does Size Do" ×4 / "larger skaters" ×4 / "Size-changing rewards" ×2；sitemap 含 squads-guide
- 未新增/删除既有 URL（5 个均为原页 add-section），无 301 需求；非文字元素全部为 ≥5 行结构化数据表，未新增图片文件。
- 未改 `lib/seo-config.ts` / `lib/adsterra-zones.ts`，未新建站点。

## 剩余队列

150 条队列中 5 条由本轮 5 个页面级事项覆盖；其余 145 条在 `skips.json` 中按站记录跳过理由（第 1 轮 01:12 队列的 skips 已另存 `skips-round1.json`）。留队列项：tapetotape tape transfer / benchwarmer boost；bigwalk dev team size；sephiria build planner / best companion build；fallentear trophy guide；neonabyss2 teddy bear room / wonder room cat；waterpark how long is a day。

---

# 第 3 轮（03:12 队列：136 条，12 站）

队列：`logs/maintenance/2026-12-17/queue.json`（生成时间 2026-12-16T19:12:34.718Z；站点：warhammersurvivors / moonlightpeaks / monomoon / groundbranch / laceysflashgames / restory / blinddescent / zombieassaultresurgence / phantomtower / relicfirstguardian / mistfallhunter / mycopunk）
说明：高分行中 warhammer gold farm（12-15 已补）、ground branch console commands（12-16 已补）、walkthrough（stages-guide 已有）、moonlight alter ego elixir / samael gifts（potions / gift-guide 已有）多为 GSC 窗口滞后或队列覆盖判定滞后；本轮逐行复核后做 5 个仍有真实缺口且有 ≥2 来源的页面级事项。第 2 轮 02:12 队列的 skips 已另存 `skips-round2.json`。

## 已处理（5 个页面级事项，覆盖 5 条队列行）

| 站点 | 关键词（代表） | 动作 | 目标页 / 线上 URL | 补充内容 | 非文字元素 |
|---|---|---|---|---|---|
| warhammersurvivorswiki | warhammer survivors tier list（279 曝光，点击 9，pos 8.24，score 241）+ 同簇 tier list 子词 | add-section | `/guides/warhammer-survivors-weapon-evolutions` | 新增 H2「Warhammer Survivors Tier List: Characters, Weapons and Evolutions After Free Update 1」：汇总 12-11 社区角色榜（40K S：Morvenn Vahl / Pask / Saint Celestine / Mephiston / Titus / Kozlowski；AoS S：Celestant-Prime / Yndrasta）、武器榜与 Free Update 1（12-09：4 新英雄 + 10 武器=5 基础+5 进化）及 12-15 热修；新增 Free Update 1 武器表（Narthecium→Vivispectrum、Condemnor Boltgun→Vortex Grenade、War-Iron→Runic Power、Heartseeker Bow→Blood Arrows、Battle Horn→Banner of Apotheosis，社区 3.0.1 配对均标注未在游戏内验证）；4 新英雄初评（Vesparin 最稳/预测 A、Greyfax 对灵能者关卡依赖、Kyrae 站桩蓄力风险、Lugash 上下判定）；Hotfix 2.1.8（Meltagun / Assault Cannon / Ripper Pistol / Emperor's Wrath 加强、Boltgun / Fusil Cannon 瞄准辅助、D6 掷 1 不炸、敌人 HP 削减、灰 Skull Gem 每杀得 XP、绿箱进化修复）与 12-15 热修（Max Mahon 每级 1% 力量修复、自爆小 Boss 掉箱、Bale Eye 崩溃修复） | 新增 2 张结构化表：6 行综合分档表 + 6 行（含表头）Free Update 1 武器/进化表；原武器表保留 |
| moonlightpeakswiki | moonlight peaks dating（91 曝光，pos 5.95，score 82）+ can you have kids（30） | add-section | `/guides/advanced-guide` | 新增 H2「Moonlight Peaks Dating: Dates, Multiple Partners and the Hurt Status」：4 心 Invite → Ask on Date（无道具要求）；约会在睡觉后的下一晚开始、每晚只一人来接且最新邀请优先；约会为角色专属小游戏（插花/陶艺/烤棉花糖等），差评仍转为 Dating；4 心选项缺失=有心事件待触发或剧情锁（Samael 需 Luna Bay 线）；多线约会允许（仅低度吃醋台词）；提出求婚时其他约会对象全部变 Hurt（掉 4 心、拒收礼物、店主暂不便），痊愈后仍锁 4 心直到离婚；忽略数天可能导致分手+Hurt（GameRant 独有，已注明分歧）；离婚由 Llemi（Pink Grove）处理；新增 H3「Can you have kids in Moonlight Peaks?」答否（GameWatcher、PC Gamer、导演 Yannis Bolman 在 Siliconera 访谈原话「isn't a feature at the moment」） | 新增 8 行（含表头）约会步骤/解锁条件/风险表；原页面表保留 |
| monomoonwiki | how many golden feathers monomoon（自动补全，score 50）+ monomoon how many golden feathers（27 曝光）+ monomoon console（30 曝光，pos 6.57） | add-section | `/guides/faq` | 新增 H2「How many golden feathers are there in MONOMOON?」：答 **5 根**（monomoon.org、apr​asi、社区地图层一致）；每根在 Tome 末页揭示一句诗（标签 sea / earth / sky / moon / forgetting），集齐完成「最后解锁」诗篇；一条粉丝站提到城堡门上方可能第 6 根但无已验路线 → 5 为确认数；附 5 行位置/坐标/前置条件表；答「第一根先拿哪根」= boulder room 路线最短；平台节改题「Is MONOMOON on console? Switch, PS5 or Xbox?」并更新至 12-17（仍无主机版公告） | 新增 5 行（含表头 6 行）金羽毛位置/前置条件表 |
| mycopunkwiki | mycopunk character tier list（22 曝光，pos 6.59，score 27）+ mycopunk tier list（15 曝光） | add-section | `/guides/characters-guide` | 新增 H2「Mycopunk Character Tier List (Community)」：社区榜按**单人清关上限**（mycopunk-guide.wiki 2.0.3，10-29）—— S Bruiser（Modular Construction，可单刷 Predicament）、S Wrangler（Eyes Up Here，Deadly）、A Mycologist（Eye of the Storm，20 级后 Deadly，需 3 Epic+铺垫）、A Scrapper（Eye in the Sky，Treacherous，飞行需 9–11 格且室内图失效）、B Glider（Star Fuel，Treacherous，单人有治疗才强）；说明与站内 /tier-list（新存档前十小时视角：Glider S、Bruiser/Scrapper A、Wrangler B、Mycologist C）的判据差异；并记录另一社区榜（mycopunk-game.wiki 按机动性：Glider/Scrapper 前二、Bruiser 垫底）的分歧；无官方 pick/win rate | 新增 5 行（含表头 6 行）员工分档/关键升级/单人上限表；原 utility 表保留 |
| moonlightpeakswiki | moonlight peaks twilight fish（24 曝光，pos 8.29，score 29）+ twilight fish moonlight peaks（20 曝光，pos 11.8） | add-section | `/guides/fishing-guide` | 新增 H2「Moonlight Peaks Twilight Fish: Where to Catch It and What It's For」：Luna Bay、**18:00–20:00（6–8 PM）**、四季可钓、Uncommon 小影、基础钓竿即可、售 120（1★ 150 / 2★ 180）、捐博物馆 + Twilight Mana Maki 食材；注明部分聚合站误写 6–8 AM（详情鱼库与 GameRant 均为傍晚）；顺带列出同水域 Moonflutter（满月，1★ 280）、Furybud（Rare Large 180，需高级竿） | 新增 8 行（含表头 9 行）Twilight 鱼事实表；原 fish 表保留 |

## 跳过（其余 131 行已按站写进 `skips.json`）

- moonlightpeakswiki 38 行：dating / kids / twilight fish 本轮已补；samael / noel / sabrina / brook / death / ridge gifts、alter ego elixir、heart events、sunscreen、diamond、best food to sell、favorite gifts、romance options / marriage candidates、multiple dating、leftsee、quests list、farm layout、easy money、orlock 等已由 gift-guide / potions-guide / romance-guide / advanced-guide / cooking-recipes-guide / fishing-guide / quests-guide 覆盖；glückspulver / glücksstaub 为 Luck Dust 德语检索词（potions-guide 已有）；glücksspulver 之外的 viktor / sun god / selene / housewarming / dracula crest 无可靠来源留队列；red velvet cupcake 已核实（初始配方 1 Flour+1 Cocoa Powder、售 350、Mastersoup 第 3 轮甜点可选项）留队列下轮补。
- restorywiki 24 行：how long to complete/finish GTA 6/5、Cyberpunk、RDR2、Ocarina of Time、Days Gone、One Piece、ironman、1000 piece puzzle、steak in oven、how to reshare stories、restore your island 等为自动补全混入其他游戏/现实词；restory playtime 与 restory hltb / hltb restory 已由 faq-content 与 game-length-guide 覆盖。
- warhammersurvivorswiki 23 行：tier list 同簇子词由本轮 weapon-evolutions 新节覆盖；walkthrough（stages-guide 已有）、gold farm（unlock-guide 12-15 已补）、5 followers not working（followers-squad 已有）、mephiston not unlocking（unlock-guide 12-16 已补）、survive 25/5 minutes single weapon（beginner-guide 12-16 已补）均已覆盖；companions 为 followers 同义词，不另开页。
- groundbranchwiki 8 行：console commands（settings-controls 12-16 已补）、maps list（maps 页地图表）、map editor（mods 12-16 已补）、will ground branch come to console（release-faq 已答 Windows only）均已覆盖；vs operator / map size 无可靠来源留队列；grounded 系列为另一款游戏错配。
- laceysflashgameswiki 7 行：maisie's magic potions 系列与 lacey's slacking guide 已由 all-minigames-list 对应小节覆盖（Super Nova 社区源仍标注未确认）；magic potion drink recipe 为现实饮品错配；how to play tv game 指向不明留队列。
- phantomtowerwiki 7 行：Line Tower Wars / phantom skin tier list（Valorant）/ phantom troupe / Lee Sin / Eternal Sonata / Naruto Blazing / The Sin Phantom 均为其他游戏错配。
- mycopunkwiki 5 行：upgrades list、boundary incursion、sector id token、mycologist build、mycopunk tier list（站内 /tier-list）均已覆盖；character tier list 本轮已补。
- blinddescentwiki 5 行：blind pedestrians / Descenders crossplay / fungal infection blindness / fungi pathogenic / blind vs ante 均为自动补全错配。
- zombieassaultresurgencewiki 5 行：sas 4 heavy build 系列由 heavy-class-guide / assault-class-guide 的 build 顺序覆盖（SAS 4 为系列简称）；zombie army 4 best weapons 为另一游戏错配。
- monomoonwiki 4 行：how many golden feathers / console 本轮已补；golden feather of ajax location 经 WebSearch 未见 MONOMOON 与 Ajax 关联留队列；monomoon wikipedia 为品牌/导航词。
- relicfirstguardianwiki 3 行：full walkthrough 已由 walkthrough.md 覆盖；trophy guide and roadmap 已由 trophy-guide.md + review-roundup.md 覆盖；how to start relic guardian wow forever 为 WoW 错配。
- mistfallhunterwiki 2 行：duo tier list 已由 boss-guide 的 Boss Tier List + 阵容表覆盖；bellring games studio location 无来源且非游戏内容留队列。

## 验证证据

- `node scripts/lint-guides.mjs <site>`：4 站 0 ERROR（warhammer 1 篇 1 WARN length；moonlight 2 篇 2 WARN length；monomoon 1 篇 1 WARN length；mycopunk 1 篇 1 WARN length）
- `node scripts/seo-check.mjs --site <site> --live --report logs/seo-fix-<site>.md`：4 站 exit 0，ERROR 0（warhammer 11 WARN / moonlight 58 / monomoon 12 / mycopunk 11，均为既有 canonical/长度/词数）
- `node scripts/check-ad-slots.mjs <site> --live`：4 站 exit 0
- `pnpm install && pnpm build`：4 站 exit 0（warhammersurvivorswiki / moonlightpeakswiki / monomoonwiki / mycopunkwiki）；`.next/server/app/guides/*.html` 均含新小节标题
- 部署：4 站 `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh deploy-wiki-site.sh <site>` exit 0，均写入 `logs/deploy-log.jsonl`（脚本打印「alias → 未知」，下方线上复验证实）
- 线上复验（`dig +short @1.1.1.1` + `curl --resolve`）：
  - warhammersurvivorswiki `/guides/warhammer-survivors-weapon-evolutions` HTTP 200、H1=1、命中 "After Free Update 1" ×4 / "Vivispectrum" ×8 / "Hotfix v2.1.8" ×8 / "Max Mahon" ×6；sitemap 含 warhammer-survivors-weapon-evolutions
  - moonlightpeakswiki `/guides/advanced-guide` HTTP 200、H1=1、命中 "Moonlight Peaks Dating" ×4 / "Hurt status" ×6 / "Can you have kids" ×6；sitemap 含 advanced-guide
  - moonlightpeakswiki `/guides/fishing-guide` HTTP 200、H1=1、命中 "Twilight fish" ×2 / "Luna Bay" ×18 / "6:00–8:00 PM" ×8；sitemap 含 fishing-guide
  - monomoonwiki `/guides/faq` HTTP 200、H1=1、命中 "How many golden feathers" ×4 / "Is MONOMOON on console" ×4 / "sea, earth, sky, moon" ×4；sitemap 含 faq
  - mycopunkwiki `/guides/characters-guide` HTTP 200、H1=1、命中 "Mycopunk Character Tier List" ×4 / "Modular Construction" ×4 / "Eyes Up Here" ×4 / "Star Fuel" ×10；sitemap 含 characters-guide
- 未新增/删除既有 URL（5 个均为原页 add-section），无 301 需求；非文字元素全部为 ≥5 行结构化数据表，未新增图片文件。
- 未改 `lib/seo-config.ts` / `lib/adsterra-zones.ts`，未新建站点。

## 剩余队列

136 条队列中 5 条由本轮 5 个页面级事项覆盖；其余 131 条在 `skips.json` 中按站记录跳过理由（第 1 轮 01:12 队列 skips 在 `skips-round1.json`，第 2 轮 02:12 队列 skips 在 `skips-round2.json`）。留队列项：moonlight red velvet cupcake / housewarming gift / dracula crest / viktor 礼物 / sun god / selene；groundbranch vs operator / map size；laceys how to play tv game；monomoon golden feather of ajax location；zombieassault sas 4 meta heavy build；mistfall duo tier list / bellring studio location；mycopunk mycologist build。

---

# 第 4 轮（06:12 队列：196 条，12 站）

队列：`logs/maintenance/2026-12-17/queue.json`（生成时间 2026-12-16T22:12:30.355Z；站点：witchspire / dirttown / aincrad / deadlydaysroadtrip / grainrot / mystralia / shiftatmidnight / cpm2 / queensdomain / gonefishing / zedzone / voidbreaker）
说明：本轮高分行（top of tower of knowledge、max level、is voidbreaker multiplayer、voidbreaker mods、queens domain platinum、first boss 等）经逐页复核多数已在页面有对应小节（GSC 窗口滞后），按「已覆盖」跳过；本轮做 5 个仍有真实缺口且拿到 ≥2 独立来源的页面级事项。第 3 轮 03:12 队列的 skips 已另存 `skips-round3.json`。

## 已处理（5 个页面级事项，覆盖 12 条队列行）

| 站点 | 关键词（代表） | 动作 | 目标页 / 线上 URL | 补充内容 | 非文字元素 |
|---|---|---|---|---|---|
| queensdomainwiki | queens domain ending 2 requirements + ending 2 hint + 2nd/second ending + ending 2 walkthrough / not working | add-section | `/guides/endings-and-achievements` | 新增 H2「Forging the True Holy Sword Akunra: Ending 2 Requirements in Full」：7 步表（Endu +10 → Soul Bound Endu +10 → 5 Wind Gems → Storm Gem → 8 Sipeha seals → Altar of Purification → 用 Akunra 击杀 Siraatsu）；Jigeki's Lens 三部件（Deimpo 电梯底、Rotting Cavern 追逐大鱼、Ancient World 桥下）与 Fish-Man Island 四 Ceremonial Stone Tiaras 组合（颜色顺序标社区来源）；写明来源冲突：祭坛位置（Deimpo Mausoleum 最低层 vs Verdant Hollow 的 Temple of Puwema）、Endu 升级步数、Storm Gem 使用顺序无已验流程、Unok's Remains 是否必需；成就 Blade Bathed in Holy Light，Akunra 锻造 16.4% / Ending 2 15.0% | 新增加固流程 8 行（含表头）结构化表 |
| queensdomainwiki | queens domain merchant chests（21 曝光，pos 7.57）+ queens domain last chest（15，7.07） | add-section | `/guides/map-and-treasure-rooms` | 新增 H2「Yellow Merchant Chests: Umbada's Lost Merchandise Key」：钥匙=在 Umbada 商店累计花 >1,000 Ancient Coins 解锁 Let's Make a Deal 后再次对话取得（卖宝物不算、击杀 Forgotten Sentinel 不算）；一把钥匙开两个黄色 lost merchandise 宝箱；Verdant Hollow 井底（Knight's Encampment 北，约 155 m from Cliff Edge monument）→ Stone Duck Smasher（19 Power Impact 锤，清状态）；Umbada's Islet 山顶（Familiar Location 上方 68–70 m / 21 m）→ Mr Quackers（3 Power 物理投掷武器，立即回收）；两箱计入 Emptied Coffers（108）；无黄色 Seal Breaker；写清 Stone Duck Smasher 位置一处指南与两处跟踪站的冲突 | 新增 2 张结构化表：5 行问答表 + 2 行宝箱表（页面原有表保留） |
| gonefishingwiki | gone fishing boss baby + gone fishing boss baby bait（自动补全） | add-section | `/guides/gone-fishing-legendary-fish` | 新增 H2「Boss Baby Bait: What the Boss Baby Jar Does」：Boss Baby jar 是避开 bait score 系统的专属饵——纸面 666 但完全忽略 score，每次抛竿只钓 Baby 且无其他鱼；Cabin Merchant 每天卖 1 个；oddity 与 Arm/Leg 掷骰在它上面不触发；官方 10-22「BUFFS BUFFS BUFFS」公告原文「Fixed a bug where the BossBaby bait would catch NON boss baby things.」；文件 tag `BossBaby3AM`；说明它不适用于 Nessie/Lochness 的 bait-score 路线 | 新增 6 行（含表头 7 行）问答表 |
| zedzonewiki | zed zone does loot respawn（15 曝光，pos 10.2） | add-section | `/guides/zed-zone-survival-guide` | 新增 H2「Do Loot and Supplies Respawn in ZED ZONE?」：敌人刷新（读档重生，刷新尸体是随机战利品来源，[Community]）；商人每 3 天整店轮换且卖出的物品同步被替换（官方 Beta 0.9.99.8.15 原文）；货架/散落物不刷新；容器不刷；汽油泵永不回油；Loot Abundance 设置可调（1.0.20 新增 [Extinct] ×0.25 / [Nightmare] ×0.05；Beta 0.9.99.8.15 起覆盖车辆/背包/衣物）；写明医院尸体复生是 Beta 0.9.99.8 修掉的 bug 而非刷新机制 | 新增 6 行（含表头 7 行）结构化表 |
| grainrotwiki | grain rot ai usage（15 曝光，pos 7.67） | add-section | `/guides/release-date-faq` | 新增 H2「Does GRAIN ROT Use AI? Generative AI Disclosure and Enemy AI」：拆分「生成式 AI 披露」与「敌人 AI」两件事——预发布 Steam Demo 页曾披露「generative AI was used for the voice-over of a small number of characters」（igamemag 7-27/10-27、grain-rot.online 8-11 复核）；当前正式版 Steam 页（app 4450620，2026-12-17 实抓）无 AI Generated Content 披露；未覆盖角色/模型/行数，也无 AI 美术/代码/关卡声明；缺失披露不能证明最终版不用 AI；敌人 AI 是官方文案「react to sound, movement, and each other」的三感模型（声音为主触发、移动扩仇恨、相互呼应），与生成式 AI 无关 | 新增 5 行（含表头 6 行）结构化表 |

## 跳过（其余 184 行已按站写进 `skips.json`）

- queensdomainwiki 69 行：ending 2 簇与黄箱本轮已补；tower of knowledge / top of tower / stuck / secret door / lever / window / secrets / entrance / basement flesh 等已由 tower-of-knowledge-walkthrough 对应小节覆盖；silver etched skull 簇由 silver-skulls-and-mementos（69 个按区域表 + All heads）覆盖；platinum / secret ending / eat ending / credits / every chest / endings explained 由 endings-and-achievements 与 all-bosses 覆盖；first/final/hardest/skeleton/witch/fish boss 由 all-bosses 别名表覆盖；ancient coin farm / shop priority / money farm / sell treasures 由 shop-and-ancient-coins 覆盖；initiate emergency shutdown 第 1 轮已补；okjubo 为 Okbujo 拼写变体、diempo 为 Deimpo 拼写变体、tower of wisdom 为 Tower of Knowledge 错名；auto put away items 无可靠来源（仅模组/消耗品 storage 道具）。
- shiftatmidnightwiki 39 行：frank park / toby finch / trey banks / youssef morad / troy howes / oswald snoot / jin seo / mateo benitez / dave buster 等由 new-customers-guide 覆盖；net pongsak / anita varma / lisa cannon / ramona delgado 由 all-doppelgangers-list 覆盖；net monk 为 Net Pongsak 听写变体、gnome guy 指 Norbert；deer man / antler guy / forest people 由 antler-men-forest-folk-guide 覆盖；norbert ending 由 norbert-the-gnome-guide FAQ 覆盖；stuck stocking shelf 由 restocking-stuck-guide 覆盖；tvtropes 由 endings-explained-guide 覆盖；detective attack 由 private-investigator-guide 覆盖；shoot the dentist 由 dentist-guide 覆盖；controller support 由 controller-support-steam-deck-guide 覆盖；mayor 由 characters-guide 覆盖；final warning the never ending shift 无可靠来源留队列。
- voidbreakerwiki 19 行：multiplayer 由 faq 覆盖；mods / corrupted mods / scream trigger / tips 由 beginner-guide 覆盖；additional execution 由 weapons-and-unlocks（第 1 轮已补）覆盖；chaos fragments / trophy guide / entity rifle 由 achievements-guide / weapons-and-unlocks 覆盖；greed test / greed test in progress 无可靠来源（app 2615540 无该机制，疑为同名其他游戏）；xeno crisis how many levels 为另一款游戏。
- cpm2wiki 17 行：coins/money 簇、drag race rewards、coin car list、money method 由 cpm2-coins-money-guide（含 drag race 分档表）与 beginner/maps 页覆盖；cpm 20cv vs magnacut 为现实刀具钢材；cpm 2 size 问题不明留队列。
- aincradwiki 13 行：max level / level cap 由 beginner-guide 与 progression-guide 覆盖；multiplier / multiplayer / multijoueur 由 multiplayer-coop-guide 覆盖；dual wield 由独立页 dual-wield-build 覆盖；echos of aincrad mods 为拼写变体、已有 pc-mods-guide / ex-mod-guide；fastest way to level up 由 leveling-guide 覆盖；how many blood echoes to max level 为 Bloodborne 混词。
- zedzonewiki 8 行：loot respawn 本轮已补；boil water 由 survival-guide 覆盖；workshop 由 console-commands 覆盖；map 由 base-building 覆盖；tips 由 beginner-guide 覆盖；best counters / best traits / character creation 由 best-build 覆盖；zone by zip code 为现实邮编查询。
- gonefishingwiki 5 行：boss baby / boss baby bait 本轮已补；guide service / richland chambers / texoma 为现实钓鱼导钓服务；tips and tricks 由 beginner-guide 覆盖；shark man 由 enemies-guide 覆盖。
- dirttownwiki 6 行：dedicated server / how to play with friends 由 faq 与 multiplayer-guide 覆盖；dirty town mobile 为错名且 faq 已答无手机版；sand beach / ironstone / azurite 由 money-guide / beginner-guide 覆盖。
- witchspirewiki 5 行：elements 由 elements-mechanics-guide 独立页覆盖；good base locations 由 hearth-upgrade-guide 覆盖；how does luck work 由 all-familiars-guide 覆盖；character creation list 由 character-creation-guide 覆盖。
- deadlydaysroadtripwiki 2 行：how long should a road trip be 为通用/现实问句；lethal league character tier list 为另一款游戏。
- grainrotwiki 1 行（ai usage 本轮已补后剩余）：how to fix wood that is rotting 为现实木腐问题。

## 验证证据

- `node scripts/lint-guides.mjs <site>`：4 站 exit 0、0 ERROR（queensdomain 4 WARN length；gonefishing 8 WARN h1/length；zedzone 9 WARN h1/length；grainrot 全部通过）
- `node scripts/seo-check.mjs --site <site> --live --report logs/seo-fix-<site>.md`：4 站 exit 0、ERROR 0（queensdomain WARN 13 / gonefishing 17 / zedzone 12 / grainrot 108，均为既有 canonical/长度/词数；报告落 `logs/seo-fix-<site>.md`）
- `node scripts/check-ad-slots.mjs <site> --live`：4 站通过 1/1（exit 0）
- `pnpm build`：4 站 exit 0（queensdomain / gonefishing / zedzone / grainrot）；`.next/server/app/guides/*.html` 均含新小节标题。注：gonefishing 与 grainrot 的 `pnpm install` 因 pnpm 12 ignored builds（unrs-resolver）报错，使用仓库已有 node_modules 直接 `pnpm build` 通过
- 部署：4 站 `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh deploy-wiki-site.sh <site>` exit 0，写入 `logs/deploy-log.jsonl`（脚本打印 alias → 未知，下方线上复验证实）
- 线上复验（`dig +short @1.1.1.1` + `curl --resolve`）：
  - queensdomainwiki `/guides/endings-and-achievements` HTTP 200、H1=1、命中 "Forging the True Holy Sword Akunra" ×4 / "Sipeha seals" ×8 / "Blade Bathed in Holy Light" ×4；sitemap 含 endings-and-achievements
  - queensdomainwiki `/guides/map-and-treasure-rooms` HTTP 200、H1=1、命中 "Yellow Merchant Chests" ×4 / "Umbada's Lost Merchandise Key" ×7 / "Mr Quackers" ×8；sitemap 含 map-and-treasure-rooms
  - gonefishingwiki `/guides/gone-fishing-legendary-fish` HTTP 200、H1=1、命中 "Boss Baby Bait" ×4 / "BossBaby3AM" ×6 / "666" ×6；sitemap 含 gone-fishing-legendary-fish
  - zedzonewiki `/guides/zed-zone-survival-guide` HTTP 200、H1=1、命中 "Do Loot and Supplies Respawn" ×4 / "every 3 days" ×10 / "Extinct" ×6；sitemap 含 zed-zone-survival-guide
  - grainrotwiki `/guides/release-date-faq` HTTP 200、H1=1、命中 "Does GRAIN ROT Use AI" ×6 / "voice-over" ×8 / "sound, movement" ×6；sitemap 含 release-date-faq
- 未新增/删除既有 URL（5 个均为原页 add-section），无 301 需求；非文字元素全部为 ≥5 行结构化数据表，未新增图片文件。
- 未改 `lib/seo-config.ts` / `lib/adsterra-zones.ts`，未新建站点。

## 剩余队列

196 条队列中 12 条由本轮 5 个页面级事项覆盖；其余 184 条在 `skips.json` 中按站记录跳过理由（第 1 轮 skips 在 `skips-round1.json`，第 2 轮在 `skips-round2.json`，第 3 轮在 `skips-round3.json`）。留队列（无可靠来源/问题不明，待后续核实）：queensdomain auto put away items；voidbreaker greed test / greed test in progress；shiftatmidnight final warning the never ending shift；cpm2 cpm 2 size；shiftatmidnight net monk/gnome guy 仅拼写变体不另立页；deadlydaysroadtrip how long should a road trip be。
