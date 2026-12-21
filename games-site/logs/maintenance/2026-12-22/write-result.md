# 旧站维护补页执行结果 2026-12-22（01:12 队列）

队列：`logs/maintenance/2026-12-22/queue.json`（62 条，12 站，PV(30d)>100 且 状态=加码/维持；GSC 窗口 2026-11-23 → 2026-12-20）

说明：62 行中 37 行与 2026-12-15～12-20 各轮逐页复核/执行结论一致（已覆盖 / 错配 / 12-20 已处理，GSC 窗口滚动重复出现），沿用前轮判定；25 行为首次评估的站点或新词。首次评估里 3 个新进队列站点（carnivalhuntwiki / boosterpackheroeswiki / skillsandraidswiki）多为下拉词，其中 carnivalhuntwiki 的 3 条 killer 查询（含 GSC 缺口 `carnival hunt all killers`，31 曝光 / pos 4）有真实缺口；fallentearwiki 的 Purist Isle / Golem Ruins walkthrough 拿到 Steam 讨论帖来源；psychosleuthwiki `how many endings` 的标题在页但正文缺结局计数。三处落为 **3 个页面级事项（3 个 add-section，覆盖 7 条队列行）**；其余 55 行写进 `logs/maintenance/2026-12-22/skips.json`。

## 已处理（3 个页面级事项，覆盖 7 条队列行）

| 站点 | 关键词（代表） | 动作 | 目标页 / 线上 URL | 补充内容 | 非文字元素 |
|---|---|---|---|---|---|
| carnivalhuntwiki | carnival hunt all killers（GSC 31 曝光，pos 4，score 41）/ carnival hunt how many killers / carnival hunt killer guide（autocomplete，score 45） | add-section | `/guides/hunters-guide` | 新增 H2「How Many Killers Are There in Carnival Hunt? (All Killers)」：直接回答三个 confirmed playable hunters（Magician、Sisters、Contortionist），每场 5v1 一名 Carnival Monster；Magician/Sisters 随 EA 上线、Contortionist 2026-10-26 更新加入；Ticketman 为地图遭遇非可玩 hunter；官方未公布 roster 上限 / 无 roadmap / 无 1.0 日期；keywords 补 2 个（carnival hunt how many killers / carnival hunt all killers）；沿用现有官方 Steam 公告 + 社区 Steam 讨论 sources | 5 行问答表（Question / Short answer / Basis） |
| fallentearwiki | fallen tear the ascension purist isle walkthrough / fallen tear purist isle walkthrough / fallen tear golem ruins walkthrough（autocomplete，score 40） | add-section | `/guides/map-regions-guide` | 新增 H2「Purist Isle Walkthrough: How to Reach the Lower Isle and Solve the Riddle」：石桥无法从上方 Meteor Stomp，需 Idris guest bond（提示「loads of hands up on the wall」），Pwyll the scholar 带去 meditating monk 开启 Garden of Shadows（线索：tram station 的 Purist）；lower isle 水晶房需 Golden Scarab boss room（wheel room 右侧）的 light statue piece + 队伍带 lamp lighter 点灯开门；teleporter javelin 绕过法标明是玩家偶发非预期路线。新增 H2「Golem Ruins / Godspire Ruins Walkthrough: Statue Puzzle and Murkmaul Barrier」：门即谜题、三尊 push/pull 石像（参考 Golgard boss room 右侧相邻房间的中间雕像或排列）、大黄藤房间打角落树枝破黄屏障；未确认的完整路线写明不给。sources 补 5 条 Steam 讨论帖（2026-09-28～10-13 发帖，2026-12-22 抓取），keywords 补 3 个，Verification 更新到 2026-12-22 | 6 行「Blockers and Solutions」表（Location / What blocks you / Solution / Requirement / Source） |
| psychosleuthwiki | psycho sleuth how many endings（autocomplete，score 40） | add-section | `/guides/endings-and-deaths` | 将「How Many Achievements and Endings Are There?」改写为 H2「How Many Endings Does Psycho-Sleuth Have?」：社区记录 10 个 story game-over 分支（4 个成就坏结局 + 6 个普通 game over），HP 归零属机械失败不计，Steam 页只标 Multiple Endings 未给官方数字；保留 12 成就社区计数段；keywords 补 2 个（psycho sleuth how many endings / how many endings in psycho sleuth） | 5 行结局计数表（Ending or fail type / Count / Achievement? / Where it happens / Examples） |

## 跳过（其余 55 行已写进 `logs/maintenance/2026-12-22/skips.json`：已覆盖 40 / 错配 15）

- **tapetotapewiki 18 行**：已覆盖 12 行（tips and tricks、squad tier list → squads-guide 全 19 squads 选择指南、how to score / best way to score → beginner-guide、tape transfer → Power Transfer、benchwarmers / benchwarmer boost ×2 → squads-guide、controls、crit chance、what does size do、difficulty 均已有专节）；错配 6 行（make tape without tape / tape binding / kinesiology tape / tape in extensions / tape cutter 为现实胶带问题；cassette tape tier list 为实体磁带）。
- **boosterpackheroeswiki 6 行**：已覆盖 3 行（`how to get the last relic` / `how to get more relics` → how-to-get-all-relics 的四来源 + jackpot 循环 + 1.0.30D/1.0.44 最终遗物修复；`best relic setup` → best-relic-builds 的 builds at a glance）；错配 3 行（pokemon booster packs / pokemon tier list ×2 为 Pokémon TCG 实体卡）。
- **ironnestwiki 9 行**：全部已覆盖（scout plane vs star shell → reconnaissance-guide；early / playtest → beginner-guide；triangulate → requisition-upgrade-guide；medals → achievements-medals-guide + glossary-guide；pet cat → cat-companion-guide；tutorial / second mission / liberation gold medals → beginner-guide / story-walkthrough-guide），沿用 12-20 判定。
- **zombieassaultresurgencewiki 8 行**：全部已覆盖（heavy-class-guide「A tank-first build order」/「Which weapons fit a Heavy」与 assault-class-guide build 顺序；SAS 4 为系列简称），沿用 12-19 判定。
- **fallentearwiki 6 行**：全部已覆盖（full map / lilac mire / golem ruins map → map-regions-guide 已有区域表与 Lilac Mire 小节；trophy guide → 12-20 已补 faq-content 的 Achievements & Trophies；ending explained / fallen explained → endings-guide 专页）。
- **carnivalhuntwiki 2 行**：错配（`how many hunt a killer games are there` / `can you play hunt a killer more than once` — Hunt A Killer 是现实桌游品牌，与 Carnival Hunt 无关）。
- **skillsandraidswiki 2 行**：错配（`raid rush skills list` — Raid Rush 是另一款塔防手游 Raid Rush: Tower Defense TD；`best raid skills palworld` — Palworld）。
- **relicfirstguardianwiki 2 行**：错配 `how to start relic guardian wow forever`（World of Warcraft）；已覆盖 `full walkthrough`（walkthrough 专页）。
- **dragonswordwiki 1 行**：已覆盖（endgame-guide + hero-builds-guide 已覆盖 endgame build）。
- **psychosleuthwiki 1 行**：错配（`list of all known mental disorders` 为现实精神障碍清单）。
- **expeditionssamuraiwiki / vahrinscallwiki**：0 条任务。

## 验证证据

- `node scripts/lint-guides.mjs <site> --changed`：3 站 0 ERROR（carnivalhuntwiki 1 WARN：hunters-guide 1629 字；psychosleuthwiki 1 WARN：endings-and-deaths 1909 字；fallentearwiki 1 WARN：map-regions-guide 2054 字，均为加入新节后的既有长文超 1600 提示）
- `node scripts/check-site-residue.mjs <site>`：3 站无模板残留（exit 0）
- `node scripts/seo-check.mjs --site <site> --live --report logs/seo-fix-<site>.md`：3 站 exit 0，ERROR 0（carnivalhunt 9 WARN / psychosleuth 13 WARN / fallentear 78 WARN，均为既有 canonical、title/description 长度、词数等）
- `node scripts/check-ad-slots.mjs <site> --live`：3 站 exit 0（1/1 通过）
- `pnpm install && pnpm build`：3 站 build exit 0（fallentearwiki `pnpm install` exit 1 为 pnpm ignored-builds 告警，build 仍成功）；构建 HTML `hunters-guide.html` H1=1、含「How Many Killers Are There in Carnival Hunt」×4 +「Who are all the killers」×2；`endings-and-deaths.html` H1=1、含「How Many Endings Does Psycho-Sleuth Have」×4 +「Total documented story branches」×2；`map-regions-guide.html` H1=1、含「Purist Isle Walkthrough」×4 +「Golem Ruins / Godspire Ruins Walkthrough」×4
- 部署：3 站 `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh deploy-wiki-site.sh <site>` exit 0，写入 `logs/deploy-log.jsonl`（carnivalhunt 2026-12-22T01:16:22+0800 / psychosleuth 01:17:18 / fallentear 01:18:11）；脚本报 alias → 未知，下方线上复验确认
- 线上复验（`dig +short @1.1.1.1` + `curl --resolve`）：
  - `https://carnivalhuntwiki.vercel.app/guides/hunters-guide` HTTP 200、H1=1、命中 "How Many Killers Are There in Carnival Hunt" ×4、"Who are all the killers" ×2；sitemap 含 hunters-guide
  - `https://psychosleuthwiki.vercel.app/guides/endings-and-deaths` HTTP 200、H1=1、命中 "How Many Endings Does Psycho-Sleuth Have" ×4、"Total documented story branches" ×2；sitemap 含 endings-and-deaths
  - `https://fallentearwiki.vercel.app/guides/map-regions-guide` HTTP 200、H1=1、命中 "Purist Isle Walkthrough" ×4、"Golem Ruins / Godspire Ruins Walkthrough" ×4；sitemap 含 map-regions-guide
- 本轮 3 处均为原页 add-section（无新增/删除 URL，无 301 需求）；非文字元素均为新的 ≥5 行结构化数据表（5 行 / 6 行 / 5 行），未新增图片文件。未改 `lib/seo-config.ts` / `lib/adsterra-zones.ts`，未新建站点。

## 剩余队列

62 条队列中 7 条由本次 3 个页面级事项覆盖；其余 55 条在 `logs/maintenance/2026-12-22/skips.json` 按行记录跳过理由（已覆盖 40 / 错配 15）。无因「无可靠来源」留队列的条目——首次评估项全部有了判定。

---

# 旧站维护补页执行结果 2026-12-22（02:12 队列）

队列：`logs/maintenance/2026-12-22/queue.json`（生成时间 2026-12-21T18:12:29Z，207 条，12 站：queensdomain / shiftatmidnight / bigwalk / restory / monomoon / tearsofmetal / laceysflashgames / mistfallhunter / casualtiesunknown / footballlifesimulator / lunarium / bonehold；GSC 窗口 2026-11-23 → 2026-12-20）。本批是 02:12 轮批次（与 01:12 轮队列不同站点，queue.json/report.md 已被本轮覆盖；01:12 轮结果见上方）。

说明：207 行中 177 行与 12-17～12-20 各轮逐页复核结论一致（GSC 窗口滚动重复出现），沿用前轮判定；30 行为首次评估的新词。首次评估里 8 行落成 **5 个页面级 add-section（覆盖 8 条队列行，3 站）**；其余 199 行写进 `logs/maintenance/2026-12-22/skips-round2.json`。

## 已处理（5 个页面级事项，覆盖 8 条队列行）

| 站点 | 关键词（代表） | 动作 | 目标页 / 线上 URL | 补充内容 | 非文字元素 |
|---|---|---|---|---|---|
| queensdomainwiki | queens domain tower of knowledge skeleton pointing out window（gsc 16 曝光，pos 8.44，score 28）+ queens domain tower of knowledge open window（16，pos 5.75，score 20） | add-section | `/guides/tower-of-knowledge-walkthrough` | 新增 H2「The Skeleton Pointing Out the Window: Floor 3 Window Shortcut」：Floor 3 Poltergeist 房后骷髅指窗外 — 跳窗是回 Tower 入口的捷径、也可到外侧 Orbewa Egg 平台，计 89 Concealed Passages 之一，非主线必需；区分 another skeleton pointing upwards（升降机前古币桌）与七石像谜题；secrets 清单补一条；keywords 补 3 个，sources 补 DigitalTQ + Queen's Domain Forum 秘密门指南 | 6 行问答表（Question / Answer / Basis） |
| queensdomainwiki | queens domain bedroom boss（gsc 17 曝光，pos 7.65，score 30） | add-section | `/guides/siraatsu-castle-walkthrough` | 新增 H3「The Bedroom Boss: How the Obetda and Ubhaer Fight Starts」：床室在 2F 绿毯公寓走廊尽头 Cups 门后，与床上二人互动/拉开床帘开战；Duke Obetda 1,200 HP / 攻 109 / 弱 Slash / 抗 Impact（Cartwheel、Pike Thrust 致 Weaken）；Duchess Ubhaer 1,700 HP / 攻 82 / 弱 Impact / 抗 Pierce（Cartwheel、Wheel Beam 蓄力激光不可转向）；Wind Blaster Slash 同时打两人、Wodaso's Power Cube 眩晕、Melting Moon / Azure Torch 毒/灼烧；各 2,500 EXP（共 5,000），点亮 Foyer 第一环；不给钥匙；keywords 补 3 个，sources 补 GameHandbooks + FlipBros 两篇 | 2 行 Boss 数据表（HP / 攻击力 / 弱点 / 抗性 / 招式）+ 页面既有 7 行公寓表 |
| queensdomainwiki | queens domain first chest（gsc 15 曝光，pos 7.13，score 19）+ queens domain duck chests（gsc 19 曝光，pos 6.74，score 24） | add-section | `/guides/map-and-treasure-rooms` | 新增 H2「Captain Aganmi's Raider Crew: First Chest, Second Chest and the Raiders' Chest Key」：Aganmi 营地接任务找 4 名失踪 Iryupe Raiders（Knight's Encampment / Cemetery Precipice 隐藏开关 / Wing Altar 圆洞 / Obmuer Temple 对面小岛 Cestus 连冲）；交 4 条 Fallen Raider's Necklaces 得 Aganmi's Necklace、Raiders' Chest Key、成就；沉船在第四人附近灌木后，第一箱 **Wraith Blade**（Slash/Pierce + 魔法特殊技）、第二箱 **Elegant Compass**；FAQ 新增「What are the duck chests?」（两个黄色 Umbada's Lost Merchandise 箱，与 duck figurines 区分）；keywords 补 4 个，sources 补 XboxPlay + Prima Games | 4 行船员位置表 + 2 行宝箱表 |
| laceysflashgameswiki | how to break maisie's magical potions（autocomplete，score 45） | add-section | `/guides/all-minigames-list` | 第 11 节改写：**无 confirmed break**（SteamAH 进度指南同样无法触发 broken state）；已知序列 Sheep(Ovelha)→Ruler(Regra)→Person(Pessoa)→Saturn(Saturno)→Rain Cloud(Nuvem de chuva) 不解「Super Nova」；正常完成触发 Gracie 说 Maisie 是她最爱「so smart, just like Gracie」；跨游戏步骤：Masie's School Escape broken 段 303 房取 heart necklace，保持该游戏开着、开 Magic Potions 把项链拖进大锅（对话暗示 intended completion，仍可继续玩）；Horse 给金发、Snake/Robot 反映 Rocio 对 Gracie 看法；sources 补 SteamAH | 5 行步骤/说法表（Step or claim / Detail / Status） |
| shiftatmidnightwiki | shift at midnight keith hargreaves（gsc 16 曝光，pos 8.31，score 19）+ shift at midnight maya davila（gsc 15 曝光，pos 6.13，score 19） | add-section | `/guides/all-doppelgangers-list` | 新增「Who Is Keith Hargreaves?」：Shift 4 假客；真人 Train Conductor、DOB 02/11/1946、Alive、白发、口头禅 chap、EmotiScope Lonely、被问职业指制服反问「doesn't it give it away already?」；假客 Jolly、自称 bus driver（city routes / afternoon shifts）、帽子遮不住白发、Difficulty 0；新增「Who Is Maya Davila?」：Shift 12 假客；Tax Accountant、DOB 02/09/1965、Alive、左眼小/左眼下痣；tell=自称刚与丈夫约会回来，报纸登丈夫失踪；主表各加一行、keywords 补 4 个，sources 补 FuxoLogy(2026-12-22 抓取) + GamesRef Keith + ShiftAtMidnightDB Maya | 5 行 Keith 人/假对比表（Attribute / Human / Doppelganger）+ 页面既有 17 行主表 |

## 跳过（其余 199 行已写进 `logs/maintenance/2026-12-22/skips-round2.json`：已覆盖/meta/前轮已处理 167 / 错配·导航·噪音 26 / 无来源·指向不明 6）

- **queensdomainwiki 96 行**：前轮已覆盖 88 行（top of tower / stuck / silver skulls / platinum / bosses / ending 2 等由 12-15～12-18 补过的小节覆盖）；新词 9 行写跳过：character creation（beginner-guide FAQ 已答无角色创建）、second ending（endings 页覆盖）、ancient coin farm ×2（shop 页 Money Farm 节）、tower stuck（tower 页 blockers 表）、open tower of knowledge（tower 三信标 + ancient world 三塔）、third tower（ancient-world 三塔）、dodge（beginner 战斗段无 dodge roll）、okjubo / diempo 拼写变体、emergency shutdown 前轮已处理；留队列：ending 2 speedrun（无来源）、auto put away items（无可靠来源）。
- **shiftatmidnightwiki 33 行**：Keith / Maya 两条本轮已补；其余 31 行沿用前轮（new-customers / antler-men / norbert / story-walkthrough Shift 11 等已覆盖；gnome guy=Norbert、net monk=Net Pongsak 变体）。
- **bigwalkwiki 24 行**：local / same room / 2 player map / controller or keyboard 均为已覆盖（multiplayer-coop-guide FAQ「Is there couch co-op?」答首发在线未公布同屏；controls-guide 覆盖键鼠+手柄；island-exploration 无地图）；big walk wikipedia 为导航词；join mid game 为 12-20 已处理。
- **restorywiki 20 行**：含本轮新词 7 行（iCloud/streak 恢复、5 个医疗手术恢复期查询）与其余 13 行均为错配（GTA/赛博朋克/RDR2/塞尔达/动漫/现实生活词）。
- **laceysflashgameswiki 7 行**：Maisie's Magic Potions 本轮已补；其余已覆盖（all-minigames-list / walkthrough-all-endings）；magic potion drink recipe 为现实饮品错配；how to play tv game 指向不明留队列。
- **monomoonwiki 5 行**：first golden feather 已由 elevator-codes-guide + golden-feathers-locations 覆盖；其余已覆盖或导航词；golden feather of ajax 无来源留队列。
- **tearsofmetalwiki 3 行**：characters tier list / character list / character builds 已覆盖；steel tier list 指向不明。
- **footballlifesimulatorwiki 3 行**：how to play football life 27 为 SP Football Life 2027 错配；其余已覆盖 / 流行语噪音。
- **casualtiesunknownwiki 2 行**：multiplayer 已由 multiplayer-and-coop-guide 覆盖；chest drain 由 medical-and-injury-guide 覆盖。
- **lunariumwiki 2 行**：exploration-guide 的 map / interactive map 已由 12-19 新节 + SVG 覆盖。
- **mistfallhunterwiki 2 行**：duo tier list 已覆盖；bellring games studio location 指向不明留队列。
- **boneholdwiki 2 行**：how to play bones game 无来源留队列；how to get bonehilda 为 The Sims 4 错配。

## 验证证据

- `node scripts/lint-guides.mjs <site> --changed`：3 站 0 ERROR（queensdomainwiki 3 WARN length；shiftatmidnightwiki 2 WARN h1/length（既有）；laceysflashgameswiki 全部通过）
- `node scripts/check-site-residue.mjs <site>`：3 站无模板残留（exit 0）
- `node scripts/seo-check.mjs --site <site> --live --report logs/seo-fix-<site>.md`：3 站 exit 0，ERROR 0（queensdomain 13 WARN / laceysflashgames 12 / shiftatmidnight 81，均为既有 canonical、title/description 长度、词数等）
- `node scripts/check-ad-slots.mjs <site> --live`：3 站 exit 0（1/1 通过）
- `pnpm build`：3 站 exit 0；构建 HTML H1=1，`tower-of-knowledge-walkthrough.html` 含「The Skeleton Pointing Out the Window」×4、`siraatsu-castle-walkthrough.html` 含「The Bedroom Boss」、`map-and-treasure-rooms.html` 含「Captain Aganmi」/「Wraith Blade」、`all-minigames-list.html` 含「No break method has been confirmed」/「heart necklace」、`all-doppelgangers-list.html` 含「Who Is Keith Hargreaves」/「Who Is Maya Davila」
- 部署：3 站 `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh deploy-wiki-site.sh <site>` exit 0，写入 `logs/deploy-log.jsonl`（queensdomain / laceysflashgames / shiftatmidnight）；脚本报 alias → 未知，下方线上复验确认
- 线上复验（`dig +short @1.1.1.1` + `curl --resolve`）：
  - `https://queensdomainwiki.vercel.app/guides/tower-of-knowledge-walkthrough` HTTP 200、H1=1、命中「The Skeleton Pointing Out the Window」×4、「skeleton-pointed window」×1；sitemap 含 tower-of-knowledge-walkthrough
  - `https://queensdomainwiki.vercel.app/guides/siraatsu-castle-walkthrough` HTTP 200、H1=1、命中「The Bedroom Boss」「Wheel Beam」「5,000 total」；sitemap 含 siraatsu-castle-walkthrough
  - `https://queensdomainwiki.vercel.app/guides/map-and-treasure-rooms` HTTP 200、H1=1、命中「Captain Aganmi」「Wraith Blade」「Elegant Compass」「duck chests」；sitemap 含 map-and-treasure-rooms
  - `https://laceysflashgameswiki.vercel.app/guides/all-minigames-list` HTTP 200、H1=1、命中「No break method has been confirmed」「Sheep (Ovelha)」「heart necklace」；sitemap 含 all-minigames-list
  - `https://shiftatmidnightwiki.vercel.app/guides/all-doppelgangers-list` HTTP 200、H1=1、命中「Who Is Keith Hargreaves」「Who Is Maya Davila」「Train Conductor」；sitemap 含 all-doppelgangers-list
- 本轮 5 处均为原页 add-section（无新增/删除 URL，无 301 需求）；非文字元素为新增结构化数据表（6 行 / 2 行 + 既有 7 行表 / 4+2 行 / 5 行 / 5 行 + 既有 17 行表），未新增图片文件。未改 `lib/seo-config.ts` / `lib/adsterra-zones.ts`，未新建站点。

## 剩余队列

207 条队列中 8 条由本次 5 个页面级事项覆盖；其余 199 条在 `logs/maintenance/2026-12-22/skips-round2.json` 按行记录跳过理由（已覆盖/meta/前轮已处理 167 / 错配·导航·噪音 26 / 无来源·指向不明 6：queensdomain `ending 2 speedrun` / `auto put away items`、laceysflashgames `how to play tv game`、bonehold `how to play bones game`、monomoon `golden feather of ajax location`、mistfallhunter `bellring games studio location`）。

---

# 旧站维护补页执行结果 2026-12-22（03:12 队列）

队列：`logs/maintenance/2026-12-22/queue.json`（生成时间 2026-12-21T19:12:27Z / 本地 03:12 轮，157 条，12 站：godzillameleewiki / warhammersurvivorswiki / gotownwiki / cpm2wiki / moonlightpeakswiki / neonabyss2wiki / sovereigntowerwiki / themoundwiki / gonefishingwiki / zedzonewiki / mycopunkwiki / groundbranchwiki；GSC 窗口 2026-11-23 → 2026-12-20）。

说明：157 行中 132 行与 12-15～12-22 前几轮逐页复核结论一致（GSC 窗口滚动重复出现），沿用前轮判定；25 行为首次评估的新词。首次评估里 8 行落成 **5 个页面级 add-section（覆盖 8 条队列行，4 站）**；其余 149 行写进 `logs/maintenance/2026-12-22/skips-round3.json`。

## 已处理（5 个页面级事项，覆盖 8 条队列行）

| 站点 | 关键词（代表） | 动作 | 目标页 / 线上 URL | 补充内容 | 非文字元素 |
|---|---|---|---|---|---|
| gonefishingwiki | gone fishing swamp boss（autocomplete，新词，score 45） | add-section | `/guides/gone-fishing-enemies-guide` | 新增 H2「GONE Fishing Swamp Map Bosses: Father Shark and GigaToad」：Swamp 无开发者命名 boss，玩家通常指 Alpha V8（2026-05-29）重做 Swamp 时加入的 Father Shark（被注视触发；31 May 补丁后隔水看不再触发、极近距离即使移开视线也会激怒——仅 Swamp 刷新）与 GigaToad（舌抓 radius 2000→1800、pull 3→4s、cooldown 1→3s、每日 Swamp 刷新 4→2，Space 挣脱、喂鱼可安抚）；9 Jun Aquarium 起两者分别成为 Arctic/Jungle 稀有刷新；终盘 boss 是 Lake Entity（链到专页）；Swamp 常驻威胁 Troll/Frog Tonguer/Blob Man/Pufferboar/Frog Tribe camp 列成表。keywords 补 4 个，sources 补 3 条 Steam 官方公告（Alpha V8 / FIX IT FLOUNDER IS ANGRY / AQUARIUM）+ 2 条社区地图指南（gonefishingwiki.com、gamesomg.com） | 6 行 Swamp 威胁表（Creature / Where / Trigger / How to handle / Source） |
| zedzonewiki | zed zone map size / zed zone full map / zed zone interactive map / z zone map（autocomplete，score 45/45/45/40） | add-section | `/guides/zed-zone-base-building` | 新增 H2「ZED ZONE Map Size, Full Map and Interactive Map」：地图尺寸表（SMALL 16×10 chunks=1,536×960 / MEDIUM 默认 32×20=3,072×1,920 / LARGE 64×40=6,144×3,840，1 chunk=96×96 units，wikily.gg 数据引 1.1.2，并标注其他 fan wiki 口径不同、无官方尺寸）；主岛程序生成、无 seed、无 canonical full map，Far Island 铁路/站点固定布局；无官方 interactive map，wikily.gg 交互地图只覆盖 Far Island 铁路，主岛靠游戏内 PDA（POI/车辆/橙色辐射区/waypoints）；Far Island 船修复材料清单；Far Island 四线十站表。keywords 补 4 个，sources 补 4 条社区 wiki（wikily.gg / zedzone.wiki / thezedzone.wiki / zedzonewiki.wiki） | 3 行地图尺寸表 + 10 行 Far Island 铁路站点表（Station / Line / Notes） |
| warhammersurvivorswiki | warhammer survivors enhancements tier list（autocomplete，score 45） | add-section | `/guides/warhammer-survivors-unlock-guide` | 重写「What about permanent upgrades?」并新增 H2「Warhammer Survivors Enhancements Tier List: Best Permanent Upgrades to Buy First」：Enhancements 为 Coins 购买的 between-run 永久升级；isgame.org 表（2026-11-17 更新，hotfix v2.1.6）列出各效果/上限/基础价；Refund Enhancements 全额退 Coins；23 行分级表（S: Attacks / Strength / Save / Redeployment；A: Reload / Wounds / Veterancy / Tithe / Aura / Ability 等；B 六项；Utility: Reroll / Skip / Banish / Seal；Avoid: Corruption / Bait；Late: Retribution / Fervour）+ 6 条购买建议；标明来源对排序有分歧、ranks 共享/分宇宙口径不一致需游戏内核验。keywords 补 4 个，sources 补 5 条社区来源（isgame / GameWith / GamerBlurb / GameRant+HardcoreGamer+Boostroom 交叉） | 23 行 Enhancements 数据表（Tier / Enhancement / Effect per rank / Max / Base price / Notes） |
| warhammersurvivorswiki | warhammer survivors imperial shipyard walkthrough（autocomplete，score 45） | add-section | `/guides/warhammer-survivors-stages-guide` | 新增 H2「Imperial Shipyard Walkthrough: Boss Schedule, Relics and Saint Celestine」：解锁（Ork Stronghold Lv50 或 code `navisimperialis`）、Lv60 开 Death World Invasion、'Eavy Metal 第 7 分钟无伤（Beast of Nurgle 同分钟）、敌速 ×1.25；10 行 Boss 时间表（1 Plague Marines → 15 Typhus 5,000HP → 25 Great Unclean One Extremis）；6 行遗物/救援表：Saint Celestine（起点东 15 / 北 146 tiles、6 只 Beast of Nurgle 或 `faithandduty`；另一路线为 1 层电梯→2 层平台→6 层电梯）、Emperor's Tarot（3 层，电梯 1→电梯 3，Theomancer）、Tactical Rock（Auspex；Lv8 Ardent Blade + Lv9 Tactical Rock → Weapon of the Matriarch）、Maelstrom Key（Auspex 解 40K Endless War）、Astropathic Relay—Daedalosus、通关 500 gold；Nurglings 时段（0–2/7/10/13–14/17–18/20 分）与 Max Mahon 1,000 杀；列 3 条未确认项。keywords 补 3 个，sources 补 6 条社区来源（GameHandbooks / Fextralife / GameWith / wikily.gg / TrueAchievements / Playground.ru） | 10 行 Boss 时间表 + 6 行遗物/救援表 |
| sovereigntowerwiki | sovereign tower tier list maker（autocomplete，score 45） | add-section | `/guides/tier-list` | 新增 H2「Sovereign Tower Tier List Maker: Every Knight by Tier」：无官方 tier list maker；把编辑部分档扁平化为 23 行全骑士表（Knight / Tier / Why / Recruit act-route，数值取 Tpose Gaming 表，路线引 Knight Recruitment guide）；4 条使用规则（席位 6/8/10 且不能解雇、Brunhilda/Tarcus 与 Wolf/Silgur 互斥、Ursula Immortal / The Wolf −2 cycle / Chester 随机属性、不要把别的游戏 roster 混进来）。keywords 补 tier list maker，sources 补招募路线来源 | 23 行全骑士分级表（Knight / Tier / Why they sit here / Recruit act / route） |

## 跳过（其余 149 行已写进 `logs/maintenance/2026-12-22/skips-round3.json`）

- **沿用前轮判定 132 行**（12-15～12-22 前几轮已逐页复核，GSC 窗口滚动重复）：godzillameleewiki 45、warhammersurvivorswiki 20、cpm2wiki 14、moonlightpeakswiki 14、zedzonewiki 8、sovereigntowerwiki 7、gonefishingwiki 5、mycopunkwiki 3、neonabyss2wiki 4、gotownwiki 6、groundbranchwiki 5、themoundwiki 1（含 12-16/12-17 已补的 two largest cities / tier list / rage / super knockdown / gold farm / loot respawn 等）。
- **本轮首次评估且跳过 17 行**：
  - cpm2wiki 3 行：`how to collect coins in cpm2` / `car parking 2 coins` 已覆盖（cpm2-coins-money-guide + beginner-guide day-one money loop）；`cpm2 coin injection` 为作弊/修改器词（社区报告货币服务端校验、修改器失败或被拒，官方无此机制），不产页。
  - zedzonewiki 2 行：`ez pass zone map`（EZ-Pass 高速收费）、`z time zone map`（时区地图）错配。
  - warhammersurvivorswiki 5 行：`tier list weapons` / `40k weapon tier list` 已覆盖（weapon-evolutions 武器榜）；`early gold farm` / `best way to farm gold warhammer survivors` 已覆盖（unlock-guide Gold Farm 节 Early/Mid/Late 表）；`can you play warhammer solo` 已覆盖（beginner-guide「Is Warhammer Survivors co-op?」+ release-date-platforms 都答 Steam 仅 Single-player）。
  - mycopunkwiki 2 行：`mycopunk character builds` 已覆盖（builds-guide 专页）；`mycopunk ouroboros how many rooms` 已覆盖（mycopunk-computer-codes 已写 28 rooms + Amalgam fight；coop-guide 已写 mid-run join / room 5 catch-up）。
  - godzillameleewiki 3 行：`character tier list` / `destroy all monsters melee tier list` 已覆盖（tier-list-guide 12-16）；`largest cities` 已覆盖（stages-guide 12-16）。
  - moonlightpeakswiki 2 行：`moon palace grand vs sunrise` 错配（坎昆现实度假村 Moon Palace Grand/Sunrise）；`can you date multiple characters` 已覆盖（romance-guide H2）。
  - 以上 17 行合计 3+2+5+2+3+2；首次评估 25 行 = 8 已处理 + 17 跳过。另 3 条前轮已处理但备注为空的行（warhammer survivors tier list / godzilla super knock down / zedzone does loot respawn）本轮补齐了可读理由。

## 验证证据

- `node scripts/lint-guides.mjs <site> --changed`：4 站 0 ERROR（gonefishingwiki 2 WARN：h1 既有、length 1903；zedzonewiki 2 WARN：h1 既有、length 2067；warhammersurvivorswiki 2 WARN length（stages 2229 / unlock 2992）；sovereigntowerwiki 全部通过）
- `node scripts/check-site-residue.mjs <site>`：4 站无模板残留（exit 0）
- `node scripts/seo-check.mjs --site <site> --live --report logs/seo-fix-<site>.md`：4 站 exit 0，ERROR 0（gonefishing 17 WARN / zedzone 12 / warhammersurvivors 11 / sovereigntower 71，均为既有 canonical、title/description 长度等）
- `node scripts/check-ad-slots.mjs <site> --live`：4 站 exit 0（1/1 通过）
- `pnpm install && pnpm build`：4 站 build exit 0（gonefishingwiki / sovereigntowerwiki 的 `pnpm install` exit 1 为 pnpm ignored-builds 告警：unrs-resolver@1.12.2，build 仍成功）；构建 HTML 验证 H1=1：`gone-fishing-enemies-guide.html` 命中「GONE Fishing Swamp Map Bosses: Father Shark and GigaToad」×2 /「Frog Tribe camp」×2；`zed-zone-base-building.html` 命中「ZED ZONE Map Size, Full Map and Interactive Map」×2 /「1,536 x 960」×2 /「Old Airport」×2；`warhammer-survivors-unlock-guide.html` 命中「Warhammer Survivors Enhancements Tier List」×2 /「Redeployment」×4；`warhammer-survivors-stages-guide.html` 命中「Imperial Shipyard Walkthrough」×2 /「Great Unclean One」×3；`tier-list.html` 命中「Sovereign Tower Tier List Maker: Every Knight by Tier」×2 /「Ursula」×5
- 部署：4 站 `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh deploy-wiki-site.sh <site>` exit 0，写入 `logs/deploy-log.jsonl`（gonefishing 2026-12-22T03:20:46+0800 / zedzone 03:21:26 / warhammersurvivors 03:22:07 / sovereigntower 03:23:51 左右；脚本报 alias → 未知，下方线上复验确认；sovereigntower 另报 rootDirectory PATCH 失败 token 过期，忽略且部署成功）
- 线上复验（`dig +short @1.1.1.1` + `curl --resolve`）：
  - `https://gonefishingwiki.vercel.app/guides/gone-fishing-enemies-guide` HTTP 200、H1=1、命中「GONE Fishing Swamp Map Bosses: Father Shark and GigaToad」×4、「Frog Tribe camp」×4；sitemap 含 gone-fishing-enemies-guide
  - `https://zedzonewiki.vercel.app/guides/zed-zone-base-building` HTTP 200、H1=1、命中「ZED ZONE Map Size, Full Map and Interactive Map」×4、「1,536 x 960」×4、「Old Airport」×4；sitemap 含 zed-zone-base-building
  - `https://warhammersurvivorswiki.vercel.app/guides/warhammer-survivors-unlock-guide` HTTP 200、H1=1、命中「Warhammer Survivors Enhancements Tier List」×4、「Redeployment」×14、「Corruption」×8；sitemap 含 warhammer-survivors-unlock-guide
  - `https://warhammersurvivorswiki.vercel.app/guides/warhammer-survivors-stages-guide` HTTP 200、H1=1、命中「Imperial Shipyard Walkthrough」×4、「Great Unclean One」×6；sitemap 含 warhammer-survivors-stages-guide
  - `https://sovereigntowerwiki.vercel.app/guides/tier-list` HTTP 200、H1=1、命中「Sovereign Tower Tier List Maker: Every Knight by Tier」×4、「Ursula」×8；sitemap 含 tier-list
- 本轮 5 处均为原页 add-section（无新增/删除 URL，无 301 需求）；非文字元素均为新增结构化数据表（6 / 3+10 / 23 / 10+6 / 23 行），未新增图片文件。未改 `lib/seo-config.ts` / `lib/adsterra-zones.ts`，未新建站点。

## 剩余队列

157 条队列中 8 条由本次 5 个页面级事项覆盖；其余 149 条在 `logs/maintenance/2026-12-22/skips-round3.json` 按行记录（沿用前轮 132 / 本轮新判跳过 17）。无因「无可靠来源」留队列的条目——首次评估项全部有了判定（唯一作弊词 cpm2 coin injection 记为无可靠来源/作弊词跳过）。
