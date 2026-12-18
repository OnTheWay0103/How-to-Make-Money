# 旧站维护补页执行结果 2026-12-19（01:12 队列）

队列：`logs/maintenance/2026-12-19/queue.json`（113 条，12 站，PV(30d)>100 且 状态=加码/维持；GSC 窗口 2026-11-20 → 2026-12-17）

说明：高分项多数是 GSC 窗口滞后重复（Godzilla 的 two largest cities / tier list / rage / super knockdown、Tape to Tape 的 tips and tricks / benchwarmers / crit chance / size、IRON NEST 的 playtest / pet cat / scout plane 等均已在 12-08～12-18 轮补过）。逐行复核后做 5 个仍有真实缺口、且拿到 ≥2 独立来源的页面级事项，覆盖 10 条队列行；其余 103 行写进 `skips.json`。

## 已处理（5 个页面级事项，覆盖 10 条队列行）

| 站点 | 关键词（代表） | 动作 | 目标页 / 线上 URL | 补充内容 | 非文字元素 |
|---|---|---|---|---|---|
| vahrinscallwiki | vahrins call map size / interactive map / academy map / upper city map / forsaken realms vahrins call map | add-section | `/guides/exploration-navigation-guide` | 新增 H2「Vahrin's Call Map Size, Interactive Maps and the Upper City」：地图规模两来源并记（TechRaptor「over 20 distinct zones」、Press Play Gaming「more than two dozen areas」）；TechRaptor 互动地图枢纽覆盖 10 个命名区域并列出标记类别（chests / skill books / Genomy statues / bosses / entrances / fast travel / NPCs / hazards）；Patch 1.2.0（2026-12-16）新增 Upper City, outside the Academy 快速旅行点确认 Upper City 与 Academy 为真实地点；Patch 1.1.0 超宽世界地图、Patch 1.0.18 Mountain Path 路标；「What Is NOT Confirmed」补精确面积/官方区域数/Upper City 与 Academy 布局三条 | 7 行汇总表（Question / Answer / Basis） |
| lunariumwiki | lunarium game map + lunarium interactive map | add-section | `/guides/exploration-guide` | 新增 H2「Lunarium Interactive Map and the Full Collection Map」：无官方第三方互动地图；官方 Full Collection Map 于 2026-09-10 上线——主线后期 Crow 叫主角回 temple collection room 给道具，之后地图显示未发现收集品位置，可与 Little Crow 对话关闭；v1.0.24（2026-10-13）修复错误 collectible marker；地图仍是线形四区域、无 fast travel | 原创 SVG 流程图 `/images/lunarium-collection-map-flow.svg`（5 节点解锁流程 + v1.0.24 补丁框） |
| relicfirstguardianwiki | the relic first guardian trophy guide and roadmap | add-section | `/guides/trophy-guide` | 重写为当前状态（2026-12）：Steam Community stats 公开 37 个成就（全部 hidden，描述为 flavor text）；新增 37 行全表（成就名 + flavor 描述 + Steam 全球解锁率 0.5%–39.1%，2026-12-19 取数）；解读高低解锁率；原「Completion Goals」改为「Trophy Roadmap」；更新 FAQ（Steam 37 个 / PS5 等级分档说法冲突 / 解锁条件仍未公布）；补 sources 3 条 | 37 行成就数据表 |
| godzillameleewiki | how to grab in godzilla destroy all monsters（23 曝光，pos 6.09） | add-section | `/guides/beginner-guide` | 在「The Six Verbs」下新增 H3「How to Grab and Throw in Godzilla Melee Remastered」：输入 punch+kick（原版布局）或 Xbox 专用 grab 键；grab beats block / strikes beat grab startup / block beats strikes；throws into buildings；Orga（"best grappler in the game"）、Anguirus（fast, aggressive, high defence, solid grapples）、Mecha-King Ghidorah（long-range grappler）；练习序列 walk in → punch → grab → throw into building | 5 行规则表（Opponent / Answer / Why / Basis） |
| footballlifesimulatorwiki | why are the games not working | add-section | `/guides/match-guide` | 新增 H2「Matches Not Working? Schedule and Match Fixes (v1.1–v1.3.1)」：版本更新指引（最新 v1.3.1, 2026-12-04）+ 官方 patch notes 修复表（v1.1 赛季联赛循环 / 杯赛阻塞；v1.11 离场报错；v1.2.1 逾期联赛模拟；Update #11 场景卡死；v1.3.0 世界杯小组赛跳过；v1.3.1 读档崩溃）；报障清单；澄清 Football Life 27 / SP Football Life 2027 为另一款 PES 2021 模组；sources 补 6 条官方公告；version 更新 v1.3.1 | 7 行症状-修复版本表 |

## 跳过（其余 103 行已写进 `logs/maintenance/2026-12-19/skips.json`）

- godzillameleewiki 51 行：two largest cities / beyond the boundary 已由 12-16 stages-guide 新节 + unlock-all-monsters-guide 覆盖；tier list 已由 tier-list-guide（含 12-16 DAMM 小节）覆盖；rage / super knockdown / kiryu rage 已由 12-16～12-17 beginner-guide 新节 + controls-guide + all-characters-guide 覆盖；sightings 有专页；characters / monster list / kaiju list / roster list 由 all-characters-guide 覆盖；move list 由 controls-guide「The Full Input Set」覆盖；how to grab 本轮已补。
- tapetotapewiki 16 行：tips and tricks（12-08）、controls（12-17）、crit chance（12-17）、size（12-17）、can't score / how to score（12-18）、benchwarmers / benchwarmer boost、tape transfer（Power Transfer）均已覆盖；how to make tape without tape / kinesiology tape / tape binding / tape cutter / tape in extensions 为现实胶带问题错配。
- ironnestwiki 10 行：scout plane vs star shell、playtest/early、triangulate、pet cat、tutorial、second mission、Liberation gold medals、medals explained 均已覆盖；`iron nest size` 指代不明且无来源，留队列。
- spiritvalewiki 6 行：Scout / Acolyte leveling 与 builds scout 已由 class-leveling-guide / builds-guide / gunslinger-guide 覆盖；fps boost 已由 connection-server-guide 覆盖；spirit valley guide 为另一款游戏（Spirit Valley）错配；how to reset stats in skyrim 为 Skyrim 错配。
- vahrinscallwiki 4 行：market map、forest edge map 由 puzzles-secrets-guide / skill-book-hunting-guide + 本轮新节覆盖；two「what games can you play on call」为 call 电话语义错配。
- fallentearwiki 6 行：full map / lilac mire / golem ruins / endings 已由 map-regions-guide / endings-guide 覆盖；trophy guide 社区数冲突（EA 12 vs 1.0 61 未证实）沿用前轮留队列。
- lunariumwiki 3 行：how long to beat golden sun / dusk / for the king 均为其他游戏错配。
- footballlifesimulatorwiki 2 行：how to play football life 27 为 SP Football Life 2027（PES 2021 模组）错配；that's not how the game works 为流行语噪音。
- relicfirstguardianwiki 2 行：full walkthrough 已有 walkthrough 专页；how to start relic guardian wow forever 为 WoW 错配。
- dragonswordwiki 2 行：charlotte best team 无可靠来源（Charlotte kit 官方未公布，社区推测）；sotn ring of arcana location 为 Castlevania: SotN 错配。
- expeditionssamuraiwiki 1 行：expeditions rome classes tier list 为 Expeditions: Rome 错配。
- psychosleuthwiki：0 条任务。

## 验证证据

- `node scripts/lint-guides.mjs <site>`：5 站 0 ERROR（vahrin 2 WARN / lunarium 4 / relic 0 / godzilla 14 / football 0，均为既有 TBD、H1 缺省等；本轮 5 页 `--changed` 均通过）
- `node scripts/check-site-residue.mjs <site>`：5 站无模板残留
- `node scripts/seo-check.mjs --site <site> --live --report logs/seo-fix-<site>.md`：5 站 exit 0，ERROR 0（WARN 数：vahrin 85 / lunarium 52 / relic 84 / godzilla 9 / football 12，均为既有 canonical/长度/首段词数）
- `node scripts/check-ad-slots.mjs <site> --live`：5 站 exit 0（1/1 通过）
- `pnpm build`：5 站 exit 0（lunariumwiki 首次 pnpm install 后 build 通过）；`.next/server/app/guides/*.html` 均含新小节标题/新表
- 部署：5 站 `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh deploy-wiki-site.sh <site>` exit 0，写入 `logs/deploy-log.jsonl`（01:22–01:26）
- 线上复验（`dig +short @1.1.1.1` + `curl --resolve`）：
  - vahrinscallwiki `/guides/exploration-navigation-guide` HTTP 200、H1=1、命中 "Vahrin's Call Map Size" ×3；sitemap 含 exploration-navigation-guide
  - lunariumwiki `/guides/exploration-guide` HTTP 200、H1=1、命中 "Full Collection Map" ×10；`/images/lunarium-collection-map-flow.svg` HTTP 200 含 `<svg`；sitemap 含 exploration-guide
  - relicfirstguardianwiki `/guides/trophy-guide` HTTP 200、H1=1、命中 "A Day That Cannot Return" ×8；sitemap 含 trophy-guide
  - godzillameleewiki `/guides/beginner-guide` HTTP 200、H1=1、命中 "How to Grab and Throw" ×4；sitemap 含 beginner-guide
  - footballlifesimulatorwiki `/guides/match-guide` HTTP 200、H1=1、命中 "Matches Not Working" ×4；sitemap 含 match-guide
- 本轮 5 处均为原页 add-section；新增 1 个图片资源（lunarium SVG），无新增/删除 URL，无 301 需求。
- 未改 `lib/seo-config.ts` / `lib/adsterra-zones.ts`，未新建站点。

## 剩余队列

113 条队列中 10 条由本次 5 个页面级事项覆盖；其余 103 条在 `logs/maintenance/2026-12-19/skips.json` 按行记录跳过理由。留队列项（无可靠来源/指代不明）：ironnest `iron nest size`、fallentear `the ascension trophy guide`（社区数字冲突）、dragonsword `charlotte best team`（官方 kit 未公布）。

---

# 第 2 轮（02:13 队列：102 条，12 站）

队列：`logs/maintenance/2026-12-19/queue.json`（生成时间 2026-12-18T18:13:07Z；站点：themound / sephiria / tearsofmetal / monomoon / laceysflashgames / casualtiesunknown / bigwalk / neonabyss2 / bonehold / sovereigntower / mistfallhunter / restory；GSC 窗口 2026-11-20 → 2026-12-17）

说明：本批 12 站与 2026-12-15～12-18 多轮重叠，102 行中 99 行经前轮逐页复核已判为「已覆盖 / 错配 / 无可靠来源 / 导航词」并沿用结论；本 GSC 窗口新出现的 2 行（big walk easter eggs、sephiria poison build）加上前轮留队列的 sephiria build planner（本轮找到可用社区工具来源）共 3 行，落为 2 个页面级 add-section，均拿到 ≥2 独立来源。

## 已处理（2 个页面级事项，覆盖 3 条队列行）

| 站点 | 关键词（代表） | 动作 | 目标页 / 线上 URL | 补充内容 | 非文字元素 |
|---|---|---|---|---|---|
| bigwalkwiki | big walk easter eggs（15 曝光，pos 4.2） | add-section | `/guides/hidden-secrets-guide` | 新增 H2「Big Walk Easter Eggs: What Is Real, What Is Meta, and What Is Rumor」：按证据分级梳理游戏内秘密谜题（Coloured Pegs 36 钉「Easter Egg Hunt」、Green Chair / 电台迷彩箱 Red Finger、隐藏 paint studio 的 Big Makeover）、元秘密（片尾 Matisse《La Danse》致敬随玩家皮肤上色、主菜单 credits 隐藏 URL 寄信、Mister Big Walk 未证实）、开发者 AMA 推荐的 hide and seek；补「no official easter-egg catalogue」边界与两条合作提醒；sources 补 4 条 | 7 行证据分级表（Secret / What it is / How to trigger / Evidence status） |
| sephiriawiki | sephiria poison build（16 曝光，pos 16.38） | add-section | `/guides/builds-guide` | 队列 target 是 stuck-soft-lock-recovery-guide（正文 "poisons a save" 误命中），改挂 builds-guide。新增 H2「Sephiria Poison Build: The DOT Crossbow Route」：Poison 是 debuff 非元素（20 Chaos/1s、10s、期间全 debuff 伤害 +20%），DOT debuff 对照表（Poison / Burn / Corrosion / Wound / Curse），社区 Crossbow DOT 路线（White Rabbit、Crossbow→Kagumede→Purple Jacket、Oak Tree Coal、Ember 100/Curse 100/Elemental 50、Shaman's Necklace、Wrath 10/Swiftness 10/Ingenuity 20）；sources 补 4 条 | 5 行 DOT debuff 数据表（Debuff / What it does / Damage type / Published numbers / Carrier） |
| sephiriawiki | sephiria build planner（自动补全，score 45） | add-section | `/guides/builds-guide` | 新增 H2「Sephiria Build Planner: Community Tools and How to Use Them」：无官方 build planner；对比 3 个社区工具（sephiriagame.online 交互配装、ssephiria.wiki 检查清单、sephiria.tools 数据/背包规划）与游戏内 Comprehensive Training Grounds、15 格 Preset；sources 补 2 条 | 5 行工具对比表（Tool / What it does / Inputs / Outputs / Caveat） |

## 跳过（其余 99 行已写进 `logs/maintenance/2026-12-19/skips-round2.json`）

- 沿用 2026-12-15～12-18 逐页复核结论：themound 2 行（Minecraft 错配 / creatures 已由 enemy-bestiary 覆盖）、sephiria 18 行（planet build 系列、tier list、build preset、guardian build、hard mode rewards、highest dps 等已覆盖；build code / companion 等已覆盖；builds korean 指向不明）、tearsofmetal 3 行（heroes-tier-list / character-unlock-guide / best-builds 已覆盖）、monomoon 3 行（elevator-codes-guide 已覆盖、wikipedia 导航词、golden feather of ajax 无来源）、laceysflashgames 8 行（Magic Potions / Slacking 已覆盖、lacey chabert 为女演员错配、tv game 指向不明、magic potion drink recipe 为现实饮品错配）、casualtiesunknown 5 行（multiplayer-and-coop-guide / medical-and-injury-guide 已覆盖）、bigwalk 24 行（wikipedia 导航词；2 人 / 分屏 / 本地 / push-to-talk / gourd 位置 / red things / puzzles map / lose a gourd 均已覆盖；Long Walk、Ticket to Ride 错配）、neonabyss2 4 行（wonder-room 专页已覆盖；teddy bear room 与 wonder room cat 无可靠来源）、bonehold 2 行（bones game 歧义、Bonehilda 为 Sims 4 错配）、sovereigntower 7 行（tier-list / knight 名册已覆盖，其余 5 个 tier list 为其他游戏或通用词）、mistfallhunter 2 行（duo 已由 team-composition-guide / tier-list-guide 覆盖；bellring games studio location 为开发商地址查询）、restory 21 行（GTA / Ocarina / Cyberpunk / RDR2 / Days Gone / One Piece / steak in oven 等为其他游戏或生活噪音）。

## 验证证据

- `node scripts/lint-guides.mjs <site> --changed`：2 站 0 ERROR（bigwalk 1 WARN：hidden-secrets-guide 正文 3196 字既有长文；sephiria 1 WARN：builds-guide 正文 2135 字既有长文）
- `node scripts/check-site-residue.mjs <site>`：2 站无模板残留
- `node scripts/seo-check.mjs --site <site> --live --report logs/seo-fix-<site>.md`：2 站 exit 0，ERROR 0（bigwalk 55 WARN / sephiria 107 WARN，均为既有 canonical / 长度 / 词数 / 首段 WARN）
- `node scripts/check-ad-slots.mjs <site> --live`：2 站 exit 0（1/1 通过）
- `pnpm install && pnpm build`：2 站 exit 0（`pnpm install` 仍报 unrs-resolver ignored-builds 提示，但链接后 build 通过）；`.next/server/app/guides/hidden-secrets-guide.html` 含「Big Walk Easter Eggs」×4、`.next/server/app/guides/builds-guide.html` 含「Sephiria Poison Build」×4 与「Sephiria Build Planner」×4，H1=1
- 部署：2 站 `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh deploy-wiki-site.sh <site>` exit 0，写入 `logs/deploy-log.jsonl`（sephiria 02:21:34 / bigwalk 02:22:31）；脚本报 alias → 未知，下方线上复验确认
- 线上复验（`dig +short @1.1.1.1` + `curl --resolve`）：
  - sephiriawiki `/guides/builds-guide` HTTP 200、H1=1、命中 "Sephiria Poison Build" ×4；sitemap 含 builds-guide
  - bigwalkwiki `/guides/hidden-secrets-guide` HTTP 200、H1=1、命中 "Big Walk Easter Eggs" ×4；sitemap 含 hidden-secrets-guide
- 本轮均为原页 add-section，无新增/删除 URL，无 301 需求；非文字元素均为新的 ≥5 行结构化数据表，未新增图片文件；未改 `lib/seo-config.ts` / `lib/adsterra-zones.ts`，未新建站点。

## 剩余队列

102 条队列中 3 条由本次 2 个页面级事项覆盖；其余 99 条在 `logs/maintenance/2026-12-19/skips-round2.json` 按行记录跳过理由。留队列项（等新来源/新数据）：neonabyss2 `teddy bear room` / `teddy bear room walkthrough` / `wonder room cat`、monomoon `golden feather of ajax location`、sephiria `sephiria builds korean`、laceysflashgames `how to play tv game`、bonehold `how to play bones game`。
