# 旧站维护补页执行结果 2026-12-23（01:12 队列）

队列：`logs/maintenance/2026-12-23/queue.json`（102 条，12 站，PV(30d)>100 且 状态=加码/维持；GSC 窗口 2026-11-24 → 2026-12-21）

说明：102 行里大部分与前轮逐页复核结论一致（GSC 窗口滚动重复出现，已有专门小节/独立页），沿用前轮判定。首次复核中 4 行落成 **3 个页面级 add-section**（3 站）；其余 98 行写进 `logs/maintenance/2026-12-23/skips.json`。

## 已处理（3 个页面级事项，覆盖 4 条队列行）

| 站点 | 关键词（代表） | 动作 | 目标页 / 线上 URL | 补充内容 | 非文字元素 |
|---|---|---|---|---|---|
| voidbreakerwiki | void breaker corrupted mods（GSC 22 曝光，pos 4.05，score 29）/ void/breaker corrupted mods（GSC 17 曝光，pos 4.24，score 22） | add-section | `/guides/beginner-guide` | 新增 H2「VOID/BREAKER Corrupted Mods: The Risk-Reward Module Tier」：明确 corrupted 是游戏内 module 的 risk-reward 层（非社区 mod）；官方成就文本确认 GAME/BREAKER（Equip a corrupted module）与 [ACHIEVEMENT[]CORRUPT]（Have at least 3 corrupted modules equipped at once，Steam 全球解锁 5.1%）；官方命名 corrupted 模块只有 TheFloorIsLava（HARD RESET，2026-02-17：踩地受伤但提高整体武器伤害）、Invoker Nuke、360 No Scope（Chaos Terminal，2025-11-06 列表标注 Corrupted，效果官方不公开）；Dark Influence「Use 50 corruptors」确认 corruptor 系统；来源与掉率无官方文档 → [Unconfirmed]；FAQ 补一条；keywords 补 4 个，updated 2026-12-23；sources 补 5 条（Steam 成就列表官方、HARD RESET 公告、Chaos Terminal 更新、voidbreakerguide.wiki、cheatbook） | 7 行「Entry / What it is / Official text or community reports say / Source」表 |
| waterparksimulatorwiki | how long is a day in waterpark simulator（GSC 15 曝光，pos 7.73，score 18） | add-section | `/guides/faq` | Gameplay 节新增「How long is a day in Waterpark Simulator?」：官方未公布 real-time day length（不编数字）；写明 day 结构（Pre-Opening → Open Hours → ~6 PM 经典关门；1.0 night mode 可延后开放但员工工资更高）；官方 patch notes 以 game hours 计：1.0.43 起关闭前 30 分钟不再溺水、2026-08-13 起关闭前 1 小时不再生成新游客；keywords 补 2 个，updated 2026-12-23；sources 补 1.0.43 与 2026-08-13 官方 patch notes | 6 行「Day phase / When / What it means for you / Source」表 |
| dirttownwiki | dirt town more than 4 players（GSC 18 曝光，pos 6.50，score 22） | add-section | `/guides/multiplayer-guide`（+ faq 一句） | multiplayer-guide 新增 H3「Can More Than Four Players Join?」：明确答 online cap = 4，无更大 lobby / dedicated server / 模组记录，>4 组只能轮换；既有「The Crew Pay Multiplier」表补 1 行扩到 5 行；faq「How Many Players Can Play Co-op?」补一句；keywords 补 2 个，updated 2026-12-23 | 5 行「Players / Multiplier / Effective pay」（新增 5+ = Not documented 行）+ 新 H3 问答 |

## 跳过（其余 98 行已写进 `logs/maintenance/2026-12-23/skips.json`：已覆盖约 78 / 错配约 15 / 无可靠来源或指向不明 5）

- **voidbreakerwiki 19 行已跳过**：`void breaker greed test` 5 变体（39+16+16+15+12 曝光）为 **错配** — "Greed Test" 属于 Gamble With Your Friends 的 Floor 2 Crash challenge，VOID/BREAKER 官方商店描述、Steam 新闻、成就列表均无此词；mods / multiplayer / scream trigger 3 变体 / chaos fragments 2 变体 / trophy guide / tips 2 变体 / entity rifle / additional execution 均由既有专节覆盖；`how many rooms can be on one breaker` 无任何可靠来源给数量（不编）。
- **aincradwiki 13 行全部已覆盖**：max level（127 曝光）与 level cap → beginner-guide Max Level 节 + progression-guide Level Cap 节；mods（38 曝光）→ pc-mods-guide 独立页；3 条 multiplayer 变体 → multiplayer-coop-guide 专页；dual wield 2 变体 → builds-guide 节 + dual-wield-build；fastest way to level up → leveling-guide 节；dagger build → beginner-guide 节；multijoueur 为法语代词；`how many blood echoes to max level` 为 Bloodborne 错配。
- **sephiriawiki 16 行全部已覆盖**：planet build 家族（69 曝光 + autocomplete 变体）→ combo-system-guide「Planet builds」节；builds tier list / build preset / build code → builds-guide + inventory-side-bag-guide；best companion build → combo-system-guide Companion Combo + costume 页；hard mode rewards → 专节；guardian build → chapter-guide 节；highest dps → crossbow-build-guide；`sephiria builds korean` 指向不明。
- **dirttownwiki 8 行已覆盖**：dedicated server（105 曝光）→ faq 专节；max players（45 曝光）→ multiplayer-guide + faq；play with friends / valley map / sand beach / who made / first mission / ironstone / azurite 均有专节；`how to play dirty town in mobile` faq 已答无 mobile。
- **nivalisnightswiki 9 行已覆盖**：photo 3 变体 → photo-mode-snapshot-quest-guide 独立页（queue 目标页错误）；honeycomb → no-customers-venue-empty-guide Honeycomb 节；best second business → best-business-guide Expansion Paths；stealing → security-level-guide；buffet → Kitchen Buffet 存储表；retirement party → quest-marker 页专节；cyberpunk noodle shop → 对比专页。
- **sovereigntowerwiki 7 行**：characters tier list / knights ranked → tier-list 专页；其余 5 条为 Seven Knights / Tower Heroes / Ultimate Tower Defense / Soul Knight / 通用 tower defense 错配。
- **witchspirewiki 6 行**：elements 2 变体 → elements-mechanics-guide；base locations → hearth-upgrade-guide；character creation → 独立页；`build base near me` 噪音；`malphon best build` 为 Hades 错配。
- **spiritvalewiki 5 行**：scout 2 变体 + acolyte → class-leveling-guide 分节；fps boost → connection-server-guide 专节；`how to reset stats in skyrim` 为 Skyrim 错配。
- **waterparksimulatorwiki 3 行**：coop → co-op-multiplayer-guide 独立页；research points farm → research-tree-guide 专节；`chaos water park coupon code` 错配。
- **blinddescentwiki 5 行**：infection fungi location 无来源（hazards 页已有 infection clusters 节，无坐标/位置来源）；其余 4 条为现实/Descenders 错配。
- **neonabyss2wiki 4 行**：wonder room walkthrough → wonder-room 独立页；teddy bear room 2 行无可靠来源（仅单条 OPPO 论坛口述）；wonder room cat 指向不明。
- **grainrotwiki 1 行**：`how to fix wood that is rotting` 为现实木材腐烂错配。

## 验证证据

- `node scripts/lint-guides.mjs <site>`：3 站 0 ERROR（voidbreakerwiki 1 WARN：beginner-guide 3311 字超 1600 提示；waterparksimulatorwiki / dirttownwiki 全通过）
- `node scripts/check-site-residue.mjs <site>`：3 站无模板残留
- `node scripts/seo-check.mjs --site <site> --live --report logs/seo-fix-<site>.md`：3 站 exit 0、ERROR 0（voidbreaker 11 WARN / waterpark 52 WARN / dirttown 14 WARN，均为既有 canonical、词数、首段、内链等）
- `node scripts/check-ad-slots.mjs <site> --live`：3 站 exit 0（1/1 通过）
- `pnpm install && pnpm build`：3 站 build exit 0；构建产物 `beginner-guide.html` H1=1、含「VOID/BREAKER Corrupted Mods」×4 + TheFloorIsLava ×12；`faq.html` H1=1、含「How long is a day in Waterpark Simulator」×2 +「Visitors cannot drown」×2；`multiplayer-guide.html` H1=1、含「Can More Than Four Players Join」×4 +「Not documented — cap is four」×2
- 部署：3 站 `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh deploy-wiki-site.sh <site>` exit 0，写入 `logs/deploy-log.jsonl`（voidbreakerwiki 01:21:29 / waterparksimulatorwiki 01:22:22 / dirttownwiki 01:23:17）；脚本报 alias → 未知，下方线上复验确认
- 线上复验（`dig +short @1.1.1.1` + `curl --resolve`）：
  - `https://voidbreakerwiki.vercel.app/guides/beginner-guide` HTTP 200、H1=1、命中「VOID/BREAKER Corrupted Mods」×4、「Have at least 3 corrupted modules equipped at once」×6；sitemap 含 beginner-guide
  - `https://waterparksimulatorwiki.vercel.app/guides/faq` HTTP 200、H1=1、命中「How long is a day in Waterpark Simulator」×2、「No new visitors spawn」×2；sitemap 含 /guides/faq
  - `https://dirttownwiki.vercel.app/guides/multiplayer-guide` HTTP 200、H1=1、命中「Can More Than Four Players Join」×4、「Not documented — cap is four」×2；sitemap 含 multiplayer-guide
- 本轮 3 处均为原页 add-section（无新增/删除 URL，无 301 需求）；非文字元素均为新的 ≥5 行结构化数据表（7 行 / 6 行 / 5 行），未新增图片文件。未改 `lib/seo-config.ts` / `lib/adsterra-zones.ts`，未新建站点。

## 剩余队列

102 条队列中 4 条由本次 3 个页面级事项覆盖；其余 98 条在 `logs/maintenance/2026-12-23/skips.json` 按行记录跳过理由（已覆盖 / 错配 / 无可靠来源或指向不明）。无因「素材不足」留待明天处理的条目——首次评估项均已给出判定。

---

# 旧站维护补页执行结果 2026-12-23（02:12 队列）

队列：`logs/maintenance/2026-12-23/queue.json`（生成时间 2026-12-22T18:12:28Z，54 条，12 站：mystralia / dragonsword / relicfirstguardian / ironnest / tapetotape / expeditionssamurai / fallentear / boosterpackheroes / psychosleuth / vahrinscall / sailwind / deadlydaysroadtrip；GSC 窗口 2026-11-24 → 2026-12-21）。本批是 02:12 轮批次（与 01:12 轮队列不同站点，queue.json/report.md 已被本轮覆盖；01:12 轮结果见上方）。

说明：54 行中 49 行与 12-19～12-22 各轮逐页复核/执行结论一致（GSC 窗口滚动重复出现），沿用前轮判定；5 行为首次评估（ironnest 2 条下拉词 / sailwind map oasis / deadlydaysroadtrip 长 road trip / ironnest levels GSC 缺口）。首次评估中 4 条为错配或已覆盖（写进 `logs/maintenance/2026-12-23/skips-round2.json`），1 条落成 **1 个页面级 add-section**；其余 53 行写进 `logs/maintenance/2026-12-23/skips-round2.json`。

## 已处理（1 个页面级事项，覆盖 1 条队列行）

| 站点 | 关键词（代表） | 动作 | 目标页 / 线上 URL | 补充内容 | 非文字元素 |
|---|---|---|---|---|---|
| ironnestwiki | iron nest levels（GSC 15 曝光，pos 7.67，score 13；队列 targetPage=cat-companion-guide 误命中其「Which Levels the Cat Can Reach」） | add-section | `/guides/story-walkthrough-guide` | 新增 H2「How Many Levels Does IRON NEST Have?」：直接答无编号关卡——故事战役是 3 阶段 15 个命名任务 + 最终围攻、15 个程序化区域，另有 2 个 Skirmish 挑战模式；6 行「What you might call a "level" / How many / What it actually is / Source」表（区域 15 官方 Steam/GOG「15x Regions」、命名任务 15+final siege 社区 Whisper of the House + ironnest.app/missions、3 阶段+Final Siege、3 种特殊任务格式、2 个 Skirmish 模式、每次部署程序化生成）；澄清 cat-companion-guide 的「levels」指炮塔楼层而非关卡；frontmatter 补 sources 5 条（Official ×2 + Community ×2 + Editorial ×1）、keywords 补 3 个（iron nest levels / how many levels in iron nest / iron nest how many missions）、related 补 map-terrain-guide、updated 2026-12-23（正文 Updated 同步） | 6 行结构化数据表 |

## 跳过（其余 53 行已写进 `logs/maintenance/2026-12-23/skips-round2.json`）

- **沿用前轮判定 49 行**（12-19～12-22 已逐页复核/执行，GSC 窗口滚动重复）：tapetotapewiki 18（tips and tricks → talents-tier-list 12-08 专节；benchwarmers / benchwarmer boost / size / controls / crit chance / difficulty 均已覆盖；how to make/binding/kinesiology/extensions/cutter/cassette 为现实胶带/实体磁带错配）、ironnestwiki 8（scout plane vs star shell → reconnaissance-guide；early/playtest/tutorial/second mission → beginner-guide / story-walkthrough-guide；triangulate → requisition-upgrade-guide；medals → achievements-medals-guide + glossary-guide；liberation gold medals → story-walkthrough-guide）、boosterpackheroeswiki 6（last relic / more relics / best relic setup 已由 best-relic-builds + how-to-get-all-relics 覆盖；pokemon booster packs ×3 为 Pokémon TCG 错配）、fallentearwiki 8（full map / lilac mire / golem ruins ×2 → map-regions-guide；trophy guide → faq-content 12-20 已补；ending explained / fallen explained → endings-guide / fated-bonds-guide；purist isle ×2 与 golem ruins walkthrough 12-22 已补 map-regions-guide）、sailwindwiki 4（ships list / scurvy / how to get gold 12-20 已补 ships-guide / fishing-cooking-guide / money-trading-guide）、deadlydaysroadtripwiki 2（how long should a road trip be 现实错配；meta-progression heading 已覆盖）、relicfirstguardianwiki 2（how to start relic guardian wow forever 为 WoW 错配；full walkthrough 已有 walkthrough 专页）、dragonswordwiki 1（endgame build → endgame-guide + hero-builds-guide 已覆盖）。
- **本轮首次评估且跳过 4 行**：ironnestwiki `how to dry shell beans`（错配：现实烹饪问题，与游戏无关）、ironnestwiki `how can you preserve a hornet's nest`（错配：现实蜂巢保存问题）、sailwindwiki `sailwind map oasis`（已覆盖：sailwind-interactive-map 已有 Oasis / Mirage 行与正文段落，ship-guide 亦有 Oasis Baghlah 节）、deadlydaysroadtripwiki `how to survive a long road trip`（错配：通用现实长途旅行建议词，无游戏名且无来源）。

## 验证证据

- `node scripts/lint-guides.mjs ironnestwiki --changed`：0 ERROR / 1 WARN（story-walkthrough-guide 加节后正文 1936 字超 1600 提示）
- `node scripts/check-site-residue.mjs ironnestwiki`：无模板残留
- `node scripts/seo-check.mjs --site ironnestwiki --live --report logs/seo-fix-ironnestwiki.md`：exit 0，ERROR 0（WARN 75 为既有 canonical / 首段词数 / 静态页 canonical 等）
- `node scripts/check-ad-slots.mjs ironnestwiki --live`：exit 0（1/1 通过）
- `pnpm install && pnpm build`（ironnestwiki）：install exit 1 为 pnpm ignored-builds 告警；build exit 0；构建产物 `.next/server/app/guides/story-walkthrough-guide.html` H1=1、含「How Many Levels Does IRON NEST Have」×4、含「Campaign regions」表内容、4 张 table
- 部署：`NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh deploy-wiki-site.sh ironnestwiki` exit 0，写入 `logs/deploy-log.jsonl`；脚本报 alias → 未知，下方线上复验确认
- 线上复验（`dig +short @1.1.1.1` + `curl --resolve`）：`https://ironnestwiki.vercel.app/guides/story-walkthrough-guide` HTTP 200、H1=1、命中「How Many Levels Does IRON NEST Have」×4、「Campaign regions」×2；sitemap 含 story-walkthrough-guide
- 本轮为原页 add-section（无新增/删除 URL，无 301 需求）；非文字元素为新增 6 行结构化数据表，未新增图片文件。未改 `lib/seo-config.ts` / `lib/adsterra-zones.ts`，未新建站点。

## 剩余队列

54 条队列中 1 条由本次 1 个页面级事项覆盖；其余 53 条在 `logs/maintenance/2026-12-23/skips-round2.json` 按行记录跳过理由（已覆盖或前轮已处理 38 / 错配 15，无「素材不足」留待明日的条目）。

---

# 旧站维护补页执行结果 2026-12-23（03:12 队列）

队列：`logs/maintenance/2026-12-23/queue.json`（生成时间 2026-12-22T19:12:28Z，214 条，12 站：carnivalhuntwiki / shiftatmidnightwiki / queensdomainwiki / monomoonwiki / tearsofmetalwiki / laceysflashgameswiki / mistfallhunterwiki / restorywiki / bigwalkwiki / casualtiesunknownwiki / boneholdwiki / skillsandraidswiki；GSC 窗口 2026-11-24 → 2026-12-21）。

说明：214 行中 196 行与 12-19～12-22 各轮逐页复核/执行结论一致（GSC 窗口滚动重复出现），沿用前轮判定；18 行为首次评估（queensdomainwiki 5 / shiftatmidnightwiki 2 / skillsandraidswiki 8 / monomoonwiki 1 / bigwalkwiki 1 / laceysflashgameswiki 1）。首次评估中 3 条落成 **3 个页面级 add-section（2 站）**，其余 15 条为已覆盖或错配，全部 211 条跳过行写进 `logs/maintenance/2026-12-23/skips-round3.json`。

## 已处理（3 个页面级事项，覆盖 3 条队列行）

| 站点 | 关键词（代表） | 动作 | 目标页 / 线上 URL | 补充内容 | 非文字元素 |
|---|---|---|---|---|---|
| queensdomainwiki | queens domain cant jump（GSC 15 曝光，pos 8.60，score 26） | add-section | `/guides/beginner-guide` | 新增 H2「Why Can't You Jump Higher in Queen's Domain?」：直接答无二段跳；Wind Dash 由 Shrine Guardian 解锁（独立按键 Ctrl / R1 / right bumper，装备其他武器也能用，跳后按住 dash 连段）；5 个 Wind Gem 各加一次空中 dash；Cestus uppercut（Umbada 商店 20 Ancient Coins）为早期伪二段跳、空顶触发；Pandora Blade 下落前冲；蓄力时不能 dash/throw；FAQ 补「Why can't I jump across this gap?」；keywords 补 4 个，sources 补 3 条社区来源（queensdomain.xyz / queensdomain.forum / gamesror，2026-12-23 抓取） | 5 行移动方式数据表（Method / What it does / How to unlock / Notes） |
| queensdomainwiki | queens domain skull collector（GSC 15 曝光，pos 7.33，score 26） | add-section | `/guides/silver-skulls-and-mementos` | 新增 H2「The Skull Collector: Where to Hand In Skulls」：skull collector = Strange Voices（Petrified Garden 下方圆门，游戏内未命名 NPC）；四步路线：Wing Altar 传送中途离开 → Stone Hut 水晶碑 → 5 把 Trident Keys（Sapphire / Emerald / Ruby / Amethyst / Onyx，Onyx 来自 Lost King Ojjama）唤园 → 4 封印（Mask of Second Sight + 四镜片 Puwema/Wodaso/Jigeki/Sipeha）→ Stone Hut 地板洞 → 传送垫 → 洞窟到门 → 任意批量交 Strange Silver Etched Skulls，累计 10/20/30/40/50/69 奖励、无游戏内计数；FAQ 补「Who is the Skull Collector in Queen's Domain?」；keywords 补 3 个，sources 补 2 条社区来源（queens-domain.wiki Petrified Garden / queensdomain.wikitactics Strange Voices，2026-12-23 抓取） | 新增原创 SVG 路线流程图 `public/images/skull-collector-route.svg`（正文带 alt + 图注） |
| shiftatmidnightwiki | shift at midnight good ending（GSC 15 曝光，pos 7.20，score 18） | add-section | `/guides/endings-explained-guide` | 新增 H2「Which Shift At Midnight Ending Is the Good Ending?」：直接答 True Ending 即 good ending（拒绝 Clyde 的提议 + 个人现金 ≥$250 自付手术费，宠物与 Clyde 均存活，菜单不标 good/bad，标签来自社区）；Grave Decision（叫 Clyde → 宠物活/Clyde 死）与 Empty Home（不叫且 <$250 → Clyde 活/宠物死）；杀真 Clyde 锁全部三结局；链到 endings-guide；keywords 补 3 个，sources 补 Tpose Gaming（2026-12-23 抓取） | 5 行搜索词→结局对照表（What players search for / Ending / How to get it / Outcome / Source） |

## 跳过（其余 211 行已写进 `logs/maintenance/2026-12-23/skips-round3.json`）

- **沿用前轮判定 196 行**（12-19～12-22 已逐页复核/执行，GSC 窗口滚动重复）：queensdomainwiki 101、shiftatmidnightwiki 34、carnivalhuntwiki 3、monomoonwiki 5、tearsofmetalwiki 3、laceysflashgameswiki 3（另有本轮首评 1）、mistfallhunterwiki 2、restorywiki 13、bigwalkwiki 23、casualtiesunknownwiki 2、boneholdwiki 2 等；逐行理由见 skips-round3.json。
- **本轮首次评估且跳过 15 行**：
  - skillsandraidswiki 8 行全部错配（`skill tier list umamusume` / `division 2` / `deadlock` / `mcoc` / `jjs` / `ssbu` / `sword x staff` / `survivor io` 均为其他游戏，与 Skills & Raids 无关；`Sword x Staff` 为另一独立手游）。
  - queensdomainwiki 3 行已覆盖：`last boss` → all-bosses「Final Boss and Skeleton Bosses」指向 Queen Siraatsu；`eat ending explained` → endings-and-achievements「Ending 4: Eat, the secret ending」；`how many endings does queens domain have` → endings-and-achievements 首段/FAQ 直答四结局。
  - shiftatmidnightwiki 1 行已覆盖：`aria romero` → all-doppelgangers-list 表行 + anomaly-lens-guide 节。
  - monomoonwiki 1 行已覆盖：`elevator top floor` → elevator-codes-guide「The 79 Sequence」已答四层唤醒后 79 + swamp→castle→coast→dragon 到顶。
  - bigwalkwiki 1 行已覆盖：`can you play with 2 people` → multiplayer-coop-guide「Player Count: 2-12 Players」。
  - laceysflashgameswiki 1 行已覆盖：`lacey love meter answer` → codes-and-arg-secrets Love Meter 12 行名字对照表。

## 验证证据

- `node scripts/lint-guides.mjs queensdomainwiki --changed`：0 ERROR / 2 WARN（两篇既有长度提示）；`node scripts/lint-guides.mjs shiftatmidnightwiki --changed`：0 ERROR / 3 WARN（既有 h1 / 长度提示）
- `node scripts/check-site-residue.mjs`：queensdomainwiki / shiftatmidnightwiki 均无模板残留
- `pnpm build`：queensdomainwiki、shiftatmidnightwiki 均 exit 0；构建产物 `beginner-guide.html` H1=1 含「Why Can't You Jump Higher」×3、`silver-skulls-and-mementos.html` H1=1 含「The Skull Collector」×4 + `skull-collector-route.svg` ×2、`endings-explained-guide.html` H1=1 含「Which Shift At Midnight Ending Is the Good Ending」×4
- 部署：2 站 `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh deploy-wiki-site.sh <site>` exit 0，写入 `logs/deploy-log.jsonl`；脚本报 alias → 未知，下方线上复验确认
- `node scripts/seo-check.mjs --site <site> --live --report logs/seo-fix-<site>.md`：2 站 exit 0、ERROR 0（queensdomainwiki 13 WARN / shiftatmidnightwiki 81 WARN，均为既有 canonical、description 长度、内链等）
- `node scripts/check-ad-slots.mjs <site> --live`：2 站 exit 0（1/1 通过）
- 线上复验（`dig +short @1.1.1.1` + `curl --resolve`）：
  - `https://queensdomainwiki.vercel.app/guides/beginner-guide` HTTP 200、H1=1、命中「Why Can't You Jump Higher」×1、「Cestus uppercut」×4；sitemap 含 beginner-guide
  - `https://queensdomainwiki.vercel.app/guides/silver-skulls-and-mementos` HTTP 200、H1=1、命中「The Skull Collector」×4、`skull-collector-route.svg` ×2；`/images/skull-collector-route.svg` HTTP 200；sitemap 含 silver-skulls-and-mementos
  - `https://shiftatmidnightwiki.vercel.app/guides/endings-explained-guide` HTTP 200、H1=1、命中「Which Shift At Midnight Ending Is the Good Ending」×4；sitemap 含 endings-explained-guide
- 本轮 3 处均为原页 add-section（无新增/删除 URL，无 301 需求）；非文字元素为 2 个 ≥5 行结构化数据表 + 1 个原创 SVG 路线图。未改 `lib/seo-config.ts` / `lib/adsterra-zones.ts`，未新建站点。

## 剩余队列

214 条队列中 3 条由本次 3 个页面级事项覆盖；其余 211 条在 `logs/maintenance/2026-12-23/skips-round3.json` 按行记录跳过理由（沿用前轮 196 / 已覆盖 6 / 错配 9）。无因「素材不足」留待明天处理的条目。

---

# 旧站维护补页执行结果 2026-12-23（07:41 队列，round 4）

队列：`logs/maintenance/2026-12-23/queue.json`（generatedAt 2026-12-22T23:41:00Z，128 条，12 站：sephiriawiki / themoundwiki / cpm2wiki / moonlightpeakswiki / gonefishingwiki / gotownwiki / zedzonewiki / mycopunkwiki / groundbranchwiki / warhammersurvivorswiki / footballlifesimulatorwiki / spiritvalewiki；GSC 窗口 2026-11-24 → 2026-12-21）。

说明：128 行中 113 行与 12-19～12-23 前几轮逐页复核/执行结论一致（GSC 窗口滚动重复出现），沿用前轮判定；15 行为首次评估（zedzone 7 / warhammer 2 / themound 5 / gotown 1 / mycopunk 1）。首次评估中 3 条落成 **3 个页面级事项（2 个 add-section + 1 个 new-page）**，其余 12 条为已覆盖或错配，全部 125 条跳过行写进 `logs/maintenance/2026-12-23/skips-round4.json`。

## 已处理（3 个页面级事项，覆盖 3 条队列行）

| 站点 | 关键词（代表） | 动作 | 目标页 / 线上 URL | 补充内容 | 非文字元素 |
|---|---|---|---|---|---|
| mycopunkwiki | mycopunk enemies（GSC 16 曝光，pos 5.94，score 20） | add-section | `/guides/beginner-guide` | 新增 H2「Mycopunk Enemies: Shells, Cores and What to Break First」：shell/core 机制（1.9 敌人更新，官方）、9 行敌人表（Rocket Grunt / Pixie / Hornet / Autocannon / Pummeler / Brute / Missilehead / Devastator / Optical Jammer：角色、core 位置、元素/对策、备注）；Overclocked 段（官方 1.0 notes + 社区 0.1%/10%/50% 概率标 [Community]）；Amalgamation 核心爆发打法；keywords 补 3 个，updated 2026-12-23；sources 补 3 条（官方 1.0 notes 敌人条目 + Mycopunk Wiki Enemy Types 2026-10-21 + mycopunks.wiki Enemies 2026-10-25） | 9 行结构化数据表 |
| gotownwiki | gogo town safe code（autocomplete，coverage none，score 40） | new-page | `https://gotownwiki.vercel.app/guides/safe-code-guide`（新文件 `safe-code-guide.md`） | 新建页：无固定通用 safe code，代码由 Agent Peanut 在 Train Station 给（开发者 Steam 讨论回复 "Look for some Town Co. Agents"）；前置条件表 7 行；安全箱位置（Town Centre 西北，Drill Tool，购买地块不解锁）；bunker key / Town Deed 9 步路线；Bunker Network 4 区域表；Jailbreak codes 与平台解锁序列（10 个一次性码表）与安全箱区分；FAQ 5 条；sources 6 条（Official 1 + Community 4 + Editorial 1）；related 5 条 | 3 张结构化数据表（前置条件 7 行 / Bunker 5 行 / Jailbreak 码 10 行） |
| themoundwiki | the mound creature codex locations（autocomplete，score 40） | add-section | `/guides/enemy-bestiary` | 新增 H2「The Mound Creature Codex: 13 Entries and Where to Find the Pages」：标注 [Third-party]；13 条目与成就阈值（Pages Best Left Blank 7 页 / The Horrors Named 13 页）；13 行 Codex 表（4 个已公布坐标：Tue Tue 10629/7066、Haunter of the Dark 10382/8662、Faceless One 7327/11968、Shoggoth Worm 8455/13151，其余 9 条未公布）；说明不采信 Bandurria（前审计 0 命中）；keywords 补 3 个，related 补 maps-locations-guide / interactive-map-guide，updated 2026-12-23；sources 补 2 条 Community（Gamer Guides Creature Codex 数据库 403 经搜索索引读取 + NTGame 2026-12-06 复核） | 13 行结构化数据表 |

## 跳过（其余 125 行已写进 `logs/maintenance/2026-12-23/skips-round4.json`）

- **沿用前轮判定 113 行**（12-19～12-23 已逐页复核/执行，GSC 窗口滚动重复）：sephiriawiki 16、cpm2wiki 17、moonlightpeakswiki 17、zedzonewiki 9、warhammersurvivorswiki 24、themoundwiki 1（elder guardian minecraft 错配）、gotownwiki 5、gonefishingwiki 4、mycopunkwiki 4、groundbranchwiki 5、footballlifesimulatorwiki 3、spiritvalewiki 5。逐行理由见 skips-round4.json。
- **本轮首次评估且跳过 12 行**：
  - zedzonewiki 7 行均为已覆盖：best negative traits → zed-zone-best-build 负 traits 表（8 行）；map size / full map / interactive map / z zone map → zed-zone-base-building 已有 H2「ZED ZONE Map Size, Full Map and Interactive Map」三小节；dedicated server → zed-zone-multiplayer 已写明未确认（[Unconfirmed]）。
  - warhammersurvivorswiki 2 行均为已覆盖：enhancements tier list → unlock-guide H2「Warhammer Survivors Enhancements Tier List」；imperial shipyard walkthrough → stages-guide H2「Imperial Shipyard Walkthrough」+ 四个 H3。
  - themoundwiki 4 行为错配（棒球投手丘 ×2 / can the pitcher be on the mound without the ball / Mount & Blade solo）。

## 验证证据

- `node scripts/lint-guides.mjs <site>`：3 站 0 ERROR（mycopunkwiki 1 WARN：beginner-guide 1958 字超 1600 提示；gotownwiki 4 WARN 均为既有页面 sources-tier；themoundwiki 3 WARN 含既有 H1/长度）
- `node scripts/check-site-residue.mjs <site>`：3 站无模板残留
- `node scripts/seo-check.mjs --site <site> --live --report logs/seo-fix-<site>.md`：3 站 exit 0、ERROR 0（mycopunk 11 WARN / gotown 56 WARN / themound 94 WARN，均为既有 canonical、词数、首段、内链等）
- `node scripts/check-ad-slots.mjs <site> --live`：3 站 exit 0（1/1 通过）
- `pnpm build`：3 站 exit 0；构建产物：`beginner-guide.html` H1=1、含「Mycopunk Enemies: Shells, Cores」×4、4 张 table；`safe-code-guide.html` H1=1、含「Go-Go Town Safe Code」×12、3 张 table；`enemy-bestiary.html` H1=1、含「The Mound Creature Codex」×4、6 张 table
- 部署：`NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh deploy-wiki-site.sh <site>` exit 0，写入 `logs/deploy-log.jsonl`（mycopunkwiki 07:44:22 / gotownwiki 07:45:06 / themoundwiki 07:45:50）；脚本报 alias → 未知，下方线上复验确认
- 线上复验（`dig +short @1.1.1.1` + `curl --resolve`）：
  - `https://mycopunkwiki.vercel.app/guides/beginner-guide` HTTP 200、H1=1、命中「Mycopunk Enemies: Shells, Cores」×4；sitemap 含 beginner-guide
  - `https://gotownwiki.vercel.app/guides/safe-code-guide` HTTP 200、H1=1、命中「Go-Go Town Safe Code」×12；sitemap 含 safe-code-guide
  - `https://themoundwiki.vercel.app/guides/enemy-bestiary` HTTP 200、H1=1、命中「The Mound Creature Codex」×4；sitemap 含 enemy-bestiary
- 本轮 1 个新 URL（gotownwiki safe-code-guide，新页面无旧 URL 需 301），2 个原页 add-section；非文字元素均为结构化数据表（9 行 / 3 张表 / 13 行），未新增图片文件。未改 `lib/seo-config.ts` / `lib/adsterra-zones.ts`，未新建站点。

## 剩余队列

128 条队列中 3 条由本次 3 个页面级事项覆盖；其余 125 条在 `logs/maintenance/2026-12-23/skips-round4.json` 按行记录跳过理由（已覆盖 116 / 错配 9），无因「素材不足」留待明天处理的条目。

---

# 旧站维护补页执行结果 2026-12-23（07:49 队列，round 5）

队列：`logs/maintenance/2026-12-23/queue.json`（generatedAt 2026-12-22T23:49:15Z，117 条，12 站：waterparksimulatorwiki / dragonswordwiki / voidbreakerwiki / nivalisnightswiki / dirttownwiki / witchspirewiki / aincradwiki / blinddescentwiki / grainrotwiki / neonabyss2wiki / sovereigntowerwiki / shiftatmidnightwiki；GSC 窗口 2026-11-24 → 2026-12-21）。

说明：117 行中 116 行与 12-15～12-23 前几轮逐页复核/执行结论一致（GSC 窗口滚动重复出现），沿用前轮判定；唯一首次评估为 blinddescentwiki 下拉词 `blind descent how to craft arrows`（score 45，队列建议 new-page），核实后落成 **1 个页面级 add-section**（站点已有 crafting 承接页，按「默认 add-section、不新开重复页」处理）；其余 116 条写进 `logs/maintenance/2026-12-23/skips-round5.json`。

## 已处理（1 个页面级事项，覆盖 1 条队列行）

| 站点 | 关键词（代表） | 动作 | 目标页 / 线上 URL | 补充内容 | 非文字元素 |
|---|---|---|---|---|---|
| blinddescentwiki | blind descent how to craft arrows（autocomplete，score 45，coverage none） | add-section | `/guides/blind-descent-scanning-crafting-guide` | 新增 H2「How to craft arrows in Blind Descent: bow, sharp reeds and payloads」：直接答标准箭不在工作台制作——弹药是爆炸植物产出的 Sharp Reeds（Codex「straight enough to serve directly as arrows」），从远处用投石/射箭触发、爆后按住 F 采集、装备弓时自动补弹药；H3「Make the bow first: Crude Bow recipe」+ 3 行组件表（Mountain Mite Leg 近 Waterfall Cave / Utility Line Spool 前哨与 Waterfall Cave 物资箱 / Vine 洞壁植被）+ C 开手工制作、F 组装、拾取 mite leg 触发 Holowatch 蓝图；H3「Arrow payloads: hold R」+ 6 行 payload 表（Basic reed / Acid / Electric（Blue Creeper Shell） / Infectious purple / Slime / Refined fluid charge，逐行标单源 Community）；穿透抗性段（Slicer Beetle 弱穿透；Giant Frog / Silkworm Queen / Crusted Bug / Flame Spitter 抗穿透；Infected Silkworm Queen 弱酸抗穿透）；回收段（走过落点回收、部分会碎、宰杀回收）；Early Access 弓/箭改动 0.1.1.4 / 0.1.1.7 / 0.1.1.8（Official）；frontmatter 补 keywords 5 个、sources 6 条（Official ×2 + Community ×3 + Editorial ×1 既有）、related 补 hazards-creatures；version 改 0.1.2.1、updated 2026-12-23、Last verified 同步 | 6 行结构化数据表（Arrow type / What you add / Where it comes from / Best used for / Confidence）+ 3 行组件表 |

## 跳过（其余 116 行已写进 `logs/maintenance/2026-12-23/skips-round5.json`）

- **沿用前轮判定 116 行**（12-15～12-23 已逐页复核/执行，GSC 窗口滚动重复）：shiftatmidnightwiki 35、voidbreakerwiki 21、aincradwiki 13、dirttownwiki 11、nivalisnightswiki 9、sovereigntowerwiki 7、witchspirewiki 6、blinddescentwiki 5（另 1 条本轮已处理）、neonabyss2wiki 4、waterparksimulatorwiki 3、dragonswordwiki 1、grainrotwiki 1。其中已覆盖/已处理/独立页约 96、错配（含其他游戏/现实主题/拼写变体）约 13、无可靠来源 7（沿用，未采信）；逐行理由见 skips-round5.json。

## 验证证据

- `node scripts/lint-guides.mjs blinddescentwiki --changed`：0 ERROR / 1 WARN（正文 1975 字超 1600 提示）
- `node scripts/check-site-residue.mjs blinddescentwiki`：无模板残留
- `node scripts/seo-check.mjs --site blinddescentwiki --live --report logs/seo-fix-blinddescentwiki.md`：exit 0，ERROR 0（WARN 12，均为既有 canonical / 内链 / 静态页 canonical 等）
- `node scripts/check-ad-slots.mjs blinddescentwiki --live`：exit 0（1/1 通过）
- `pnpm install && pnpm build`（blinddescentwiki）：exit 0；构建产物 `.next/server/app/guides/blind-descent-scanning-crafting-guide.html` H1=1、含「How to craft arrows in Blind Descent」×4、6 张 table、含「Sharp Reeds」×10
- 部署：`NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh deploy-wiki-site.sh blinddescentwiki` exit 0，写入 `logs/deploy-log.jsonl`；脚本报 alias → 未知，下方线上复验确认
- 线上复验（`dig +short @1.1.1.1` + `curl --resolve`）：`https://blinddescentwiki.vercel.app/guides/blind-descent-scanning-crafting-guide` HTTP 200、H1=1、命中「How to craft arrows in Blind Descent」×4、6 张 table、「Sharp Reeds」×10；sitemap 含 blind-descent-scanning-crafting-guide
- 本轮为原页 add-section（无新增/删除 URL，无 301 需求）；非文字元素为新增 6 行 payload 结构化数据表 + 3 行组件表，未新增图片文件。未改 `lib/seo-config.ts` / `lib/adsterra-zones.ts`，未新建站点。

## 剩余队列

117 条队列中 1 条由本次 1 个页面级事项覆盖；其余 116 条在 `logs/maintenance/2026-12-23/skips-round5.json` 按行记录跳过理由（均已覆盖/错配/沿用前轮，无因「素材不足」留待明天处理的条目）。

---

# 旧站维护补页执行结果 2026-12-23（07:55 队列，round 6）

队列：`logs/maintenance/2026-12-23/queue.json`（generatedAt 2026-12-22T23:55:38Z，103 条，12 站：relicfirstguardianwiki / ironnestwiki / tapetotapewiki / expeditionssamuraiwiki / fallentearwiki / boosterpackheroeswiki / psychosleuthwiki / vahrinscallwiki / mystraliawiki / sailwindwiki / deadlydaysroadtripwiki / godzillameleewiki；GSC 窗口 2026-11-24 → 2026-12-21）。

说明：103 行中 101 行已在 12-15～12-23 前几轮逐页复核/执行（GSC 窗口滚动重复出现），沿用前轮判定；首次评估 2 行（均为 godzillameleewiki 新变体）核实后**均为已覆盖**。本轮 **0 个内容改动**（0 add-section / 0 new-page），全部 103 行写进 `logs/maintenance/2026-12-23/skips-round6.json`。

## 已处理

无。本轮队列所有条目均已覆盖、已处理或属错配，无需改动任何页面。

## 跳过（103 行写进 `logs/maintenance/2026-12-23/skips-round6.json`：已覆盖/已处理 88、错配 15）

- **沿用前轮判定 101 行**（12-15～12-23 已逐页复核/执行，GSC 窗口滚动重复）：godzillameleewiki 48（除下方 2 条新变体外的 48 条均沿用 12-22 判定：two largest cities 系列 → stages-guide 12-16 专节；tier list 系列 → tier-list-guide 12-16 专节；rage 系列 → beginner-guide 12-16 专节；characters/roster/kaiju → all-characters-guide；sightings → sightings-guide；beyond the boundary → unlock-all-monsters-guide）、tapetotapewiki 18、ironnestwiki 11、fallentearwiki 9、boosterpackheroeswiki 6、sailwindwiki 4、deadlydaysroadtripwiki 3、relicfirstguardianwiki 2。
- **本轮首次评估 2 行，均为已覆盖**：
  - godzillameleewiki `godzilla destroy all monsters melee remastered sightings guide`（GSC 17 曝光 / pos 7.82 / score 21）→ 站点已有独立页 `guides/sightings-guide`（title「Godzilla Melee Remastered Sightings: Gallery Coins Guide」，9 个 H2 含 Gallery Coins 生成 / 刷取路线 / 缺失 sighting 排查 / Sighting-Hunting Route），keywords 已含原词；本条为加 `guide` 后缀的变体，无需重写。
  - godzillameleewiki `godzilla destroy all monsters melee remastered all maps`（GSC 15 曝光 / pos 4.27 / score 20）→ `stages-guide` 已有 H2「All 8 Stages in the Remaster」+ 8 行全图表格（Tokyo / San Francisco / Osaka / London / Los Angeles / Seattle / Monster Island / Vortaak Mothership）与 keywords `godzilla melee remastered maps`；队列 targetPage=beginner-guide 为 "map" 词匹配误挂，正确承接页是 stages-guide，已覆盖。

## 验证证据

- 本轮无内容文件改动，无新增/删除 URL，无 301 需求；未改 `lib/seo-config.ts` / `lib/adsterra-zones.ts`，未新建站点，未触发 build / 部署（沿用前轮已部署页面）。

## 剩余队列

103 条队列全部有判定（已覆盖/已处理 88、错配 15），无因「素材不足」留待明天处理的条目。

---

# 旧站维护补页执行结果 2026-12-23（07:59 队列，round 7）

队列：`logs/maintenance/2026-12-23/queue.json`（generatedAt 2026-12-22T23:59:01Z，193 条，12 站：queensdomainwiki 106 / bigwalkwiki 24 / sephiriawiki 16 / restorywiki 13 / skillsandraidswiki 10 / monomoonwiki 6 / laceysflashgameswiki 6 / carnivalhuntwiki 4 / tearsofmetalwiki 3 / mistfallhunterwiki 2 / casualtiesunknownwiki 2 / boneholdwiki 1；GSC 窗口 2026-11-24 → 2026-12-21）。

说明：193 行中 191 行已在 12-15～12-23 前几轮逐页复核/执行（GSC 窗口滚动重复出现），沿用前轮判定；首次评估 2 行（restorywiki、skillsandraidswiki 各 1 条 autocomplete）核实后**均为错配**。本轮 **0 个内容改动**（0 add-section / 0 new-page），全部 193 行写进 `logs/maintenance/2026-12-23/skips-round7.json`。

## 已处理

无。本轮队列所有条目均已覆盖、已处理或属错配，无需改动任何页面。

## 跳过（193 行写进 `logs/maintenance/2026-12-23/skips-round7.json`：已覆盖 122 / 前轮已处理 34 / 错配 27 / 无可靠来源或指向不明 10）

- **沿用前轮判定 191 行**（12-15～12-23 已逐页复核/执行，GSC 窗口滚动重复）：queensdomainwiki 106（tower of knowledge 系列 → tower-of-knowledge-walkthrough 专节；boss 系列 → all-bosses；silver etched skull 系列 → silver-skulls-and-mementos；endings/platinum → endings-and-achievements；ancient coin → shop-and-ancient-coins；等）、bigwalkwiki 24（wikipedia 导航词 / 2 players / push to talk 等已有对应页或沿用判定）、sephiriawiki 16（planet build → combo-system-guide；builds tier list → builds-guide / crossbow-build-guide 等）、restorywiki 12（how to reshare stories / gta 6 等错配或已覆盖）、skillsandraidswiki 9（raid rush skills list、palworld / umamusume 等错配或已覆盖，另 1 条本轮首次评估见下）、moonmoonwiki 6、laceysflashgameswiki 6、carnivalhuntwiki 4、tearsofmetalwiki 3、mistfallhunterwiki 2、casualtiesunknownwiki 2、boneholdwiki 1。
- **本轮首次评估 2 行，均为错配**：
  - restorywiki `how long to complete mw4 campaign`（autocomplete，score 45，new-page）→ 错配：MW4 / Modern Warfare 4 campaign 属 Call of Duty 系列，与 ReStory: Chill Electronics Repairs（Mandragora / tinyBuild 东京电子维修模拟）无关；站内无 MW4/Modern Warfare/Call of Duty 提及；ReStory 自身时长已在 `game-length-guide` 覆盖。
  - skillsandraidswiki `skill tier list marvel rivals`（autocomplete，score 40，new-page）→ 错配：Marvel Rivals 是 NetEase 英雄射击游戏，与 Skills & Raids（Eddie H. Hinestroza 的三人小队动物英雄撤离 RPG：Shelldon / Clawrk / Owlivia）无关；站内 `tier-list` 页对应 Skills & Raids 自身分级，不含 Marvel Rivals。

## 验证证据

- 本轮无内容文件改动，无新增/删除 URL，无 301 需求；未改 `lib/seo-config.ts` / `lib/adsterra-zones.ts`，未新建站点，未触发 build / 部署（沿用前轮已部署页面）。

## 剩余队列

193 条队列全部有判定（已覆盖 122 / 前轮已处理 34 / 错配 27 / 无可靠来源或指向不明 10），无因「素材不足」留待明天处理的条目。
