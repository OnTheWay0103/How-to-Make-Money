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
