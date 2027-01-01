# 游戏攻略站 — 站点统计

> 最后更新：2026-12-16 | 115 站 · 1688 篇攻略（表格与汇总由 `scripts/update-stats.mjs` 重算；12/16 04:00 轮新建 beatblockwiki 8 篇；扩充 shiftatmidnightwiki +1 / godzillameleewiki +1）

---

## 一、站点总览

<!-- AUTO-START:overview-table -->
| # | 站点 | 上线日 | 攻略 | 域名 | Vercel | GA4 | GSC | 备注 |
|---|------|:--:|:--:|------|:--:|:--:|:--:|------|
| 1 | Witchspire | 6/29 | 36 | witchspirewiki.vercel.app | ✅ | ✅ | ✅ | 8/1 反馈驱动 +3 新 +4 纠错；8/11 AdSense Phase1 合规：46→34，8 组合并（精灵/事件/配方/飞行/基建等），去 Patch 版本声明，虚构数字/元素清理 |
| 2 | Mistfall Hunter | 7/01 | 39 | mistfallhunterwiki.vercel.app | ✅ | ✅ | ✅ | 8/11 AdSense Phase1 合规：53→38，9 组合并（PvP/新手/经济/撤离/赛季等），清除虚构职业/地图/Boss，patch-notes 重写为可验证模式 |
| 3 | Aincrad | 7/07 | 40 | aincradwiki.vercel.app | ✅ | ✅ | ✅ | 8/11 AdSense Phase1 合规：47→38，9 组合并（伙伴/EX-Mod/Boss/楼层/成长等），武器/Boss/楼层设定校准，去 Patch 版本声明 |
| 4 | The Mound | 7/14 | 45 | themoundwiki.vercel.app | ✅ | ✅ | ✅ | 8/11 AdSense Phase1 合规：54→32，12 组合并，系统配置对齐 Steam 官方，Patch Notes 去 1.02 未验证声明；8/27 反馈驱动扩充 +1（weapon-durability-repair-guide，QA quick PASS 已部署）；9/2 EXPAND-011 反馈驱动扩充 +1（multiplayer-connection-fix-guide，QA quick PASS 已部署，geist 字体自托管）；9/3 EXPAND-013 反馈驱动扩充 +1（isolation-guide 离队隔离惩罚，QA quick PASS 已部署）；9/11 SKIP（1.04/1.05 均单通道，严格同尺）+ P0 7/7（EX-Mod 跨站污染、5 处 404 内链、编造地名 Mira Isle、AdSense ID 双源、补丁史 1.01–1.05），QA PASS 已部署；10/24 反馈驱动扩充 +1（tulu-cylinders-unlock-the-mound 圆筒契约不触发，QA quick PASS 已部署复验） |
| 5 | SpiritVale | 7/12 | 51 | spiritvalewiki.vercel.app | ✅ | ✅ | ✅ | 8/1 内容配比规则 +1 世界 Boss 速查表（Echoing Spire）；8/28 EXPAND-007 反馈驱动扩充 +1（echoing-spire-endgame-guide 终点爬塔）+ P0 事实校准（免费→$14.99 买断、拍卖行 8/4 回归、职业名 Scout→Gunslinger/Weaver），QA 有条件 PASS 已部署；8/30 R1 P0 职业名旧体系批量修正完成（19 文件：Sniper 虚构职业全清、Gunslinger=Scout 进阶、Weaver=特殊进阶，QA PASS 已部署）；9/9 EXPAND-023 反馈驱动扩充 +1（account-ban-appeal-guide 封禁原因与申诉，结束 5 连 SKIP，QA quick PASS 已部署）；9/11 SKIP（0.31.0 仍单源）+ 线上 🔴 /guides/tier-list 404 修复，QA PASS 已部署；10/24 扩充 +1（advanced-artifacts-grimoires-guide 高级神器/Grimoires，官方系统驱动；当日反馈源均被现有页覆盖，反馈驱动缺口记 SKIP 待补，QA quick PASS 已部署复验） |
| 6 | Skills & Raids | 7/15 | 19 | skillsandraidswiki.vercel.app | ✅ | ✅ | ✅ | 7/27 游戏上线 |
| 7 | MineGeon | 7/20 | 28 | minegeonwiki.vercel.app | ✅ | ✅ | ✅ | 7/28 游戏上线；8/3 Coordinator 扩充 +2（Walkthrough、Review） |
| 8 | Sephiria | 7/21 | 58 | sephiriawiki.vercel.app | ✅ | ✅ | ✅ | 7/31 1.0 上线；8/11 AdSense Phase1 合规：48→29，5 组合并（武器/Boss/章节/Builds/物品/更新），清除虚构武器/Boss/神器目录/NG+/第七章，去 Patch 版本声明；8/26 每日扩充 +1（save-file-guide 存档备份恢复，反馈驱动，QA quick PASS）；9/1 EXPAND-010 反馈驱动扩充 +1（dagger-build-guide）；9/3 EXPAND-012 反馈驱动扩充 +1（katana-build-guide，QA quick PASS 已部署）；9/11 EXPAND-025 反馈驱动扩充 +1（patch-1-0-31-build-changes-guide，官方 1.0.31=9/10）+ 跨页版本一致性刷新 8 处，QA quick PASS ×2 已部署；10/24 反馈驱动扩充 +1（stuck-soft-lock-recovery-guide 卡关/软锁恢复，QA quick PASS 已部署复验） |
| 9 | DinoBlade | 7/21 | 16 | dinobladewiki.vercel.app | ✅ | ✅ | ✅ | 8/3 Coordinator 扩充 +3；8/11 AdSense Phase1 合规：27→15，8 组合并，清除 The Mound 残留/虚构 Boss/机制名/联机 PvP，价格对齐 $19.99 |
| 10 | Mystralia | 7/22 | 30 | mystraliawiki.vercel.app | ✅ | ✅ | ✅ | 8/11 EA 上线；8/11 AdSense Phase1 合规：40→29，8 组合并，虚构区域/法术/地牢/货币清理，Memories 110→100+ 校准，系统配置对齐 Steam 官方 |
| 11 | Tears of Metal | 7/23 | 41 | tearsofmetalwiki.vercel.app | ✅ | ✅ | ✅ | 8/1 反馈驱动 +3 新 +2 纠错（英雄名校准）；8/1 内容配比 +5（Wallace/Brienne/Ruadh 独立 Build 页、Corruption 机制、装备指南）+ 修复旧英雄/Boss 名残留；8/30 EXPAND-008 反馈驱动扩充 +1（healing-guide 治疗与回血经济，QA 有条件 PASS 已部署）；9/3 EXPAND-015 反馈驱动扩充 +1（crash-launch-fix-guide，QA quick PASS 已部署）；9/11 SKIP（无 v0.15+）+ patch-notes 扩为完整版本表 v0.8→v0.14 + 官方路线图（标注 plan not shipped）+ 🔴 平台纠错 7 文件（非 Steam PC-only，7/22 首发即 Steam+MS Store+PC Game Pass 且互通），QA PASS 已部署；10/24 反馈驱动扩充 +1（trials-mother-stone-challenges-guide：Trials/Mother Stone 与局内 Challenge 两系统辨析 + 联机进度规则，QA quick PASS 已部署复验） |
| 12 | Grain Rot | 7/24 | 38 | grainrotwiki.vercel.app | ✅ | ✅ | ✅ | 8/7 游戏上线；8/3 1.0 内容更新（全量内容清单、生物群系+2、wishlist 25万→250k）；8/31 EXPAND-009 反馈驱动扩充 +1（rot-debuff-guide，QA PASS 已部署）；9/3 EXPAND-016 反馈驱动扩充 +1（multiplayer-matchmaking-guide，QA quick PASS 已部署）；9/11 EXPAND-024 反馈驱动扩充 +1（patch-notes-guide，终结 4 连 SKIP）+ 事实纠错（v1.07 确已实装 public server browser）+ 页脚/Terms IP 归属修正，QA quick PASS 已部署；10/24 反馈驱动扩充 +1（legendary-gumball-constructs-guide 传奇 gumball 与 Vibe Modulator，QA quick PASS 已部署复验）；同批 patch-notes 补齐 1.1/1.11–1.13 |
| 13 | DragonSword | 7/25 | 26 | dragonswordwiki.vercel.app | ✅ | ✅ | ✅ | 7/22 游戏上线；8/3 Coordinator 扩充 +3（Reina/Kalsion/Cerese 角色指南） |
| 14 | Dwarf Delve | 7/26 | 18 | dwarfdelvewiki.vercel.app | ✅ | ✅ | ✅ |  |
| 15 | Lunarium | 7/26 | 20 | lunariumwiki.vercel.app | ✅ | ✅ | ✅ |  |
| 16 | Taival | 7/27 | 20 | taivalwiki.vercel.app | ✅ | ✅ | ✅ | GSC 待验证 |
| 17 | Vahrin's Call | 7/28 | 25 | vahrinscallwiki.vercel.app | ✅ | ✅ | ✅ | 7/27 游戏上线；8/4 +2（Stealth+Backstab、Parrying）；8/5 +2（PC Performance、Lore & Story）；8/6 +3（Skill Book Hunting、NPCs & Characters、Unique Weapons），GSC 待验证 |
| 18 | The Relic | 7/28 | 32 | relicfirstguardianwiki.vercel.app | ✅ | ✅ | ✅ | 7/31 已上线；8/5 Coordinator 扩充 +2（Enemy Types、Status Effects），GSC 待验证 |
| 19 | Graphite | 7/29 | 17 | graphitewiki.vercel.app | ✅ | ✅ | ✅ | 7/27 游戏上线，GSC 待验证 |
| 20 | Shift At Midnight | 7/29 | 99 | shiftatmidnightwiki.vercel.app | ✅ | ✅ | ✅ | 7/22 游戏上线；8/4 +2（All Doppelgangers、Special Monsters）；8/5 +2（PC Performance、Patch Notes）；8/25 关键词驱动扩充 +3（结局解析/角色图鉴/联机 FAQ）+ 站级编造元数据修复（Fiddlesticks→Bun Muen/Kwalee、$9.99、3 结局），QA FAIL→修复→重部署验证 |
| 21 | Moonlight Peaks | 7/31 | 18 | moonlightpeakswiki.vercel.app | ✅ | ✅ | ✅ | 7/7 游戏上线，20万销量，GSC 待验证 |
| 22 | Bonehold | 7/30 | 24 | boneholdwiki.vercel.app | ✅ | ✅ | ✅ | 8/6 +3（System Requirements、Review Guide、Similar Games），GSC 待验证 |
| 23 | Phantom Tower | 7/30 | 21 | phantomtowerwiki.vercel.app | ✅ | ✅ | ✅ | 8/25 关键词驱动扩充 +3（平台购买/道具图鉴/评测社区）+ best-builds 扩充，QA quick PASS 已重部署 |
| 24 | Ardent Wilds | 7/31 | 26 | ardentwildswiki.vercel.app | ✅ | ✅ | ✅ | 8/4 +2（Enemies+Eldran、Artifacts+Loot）；8/5 +2（Weapons、Story Quests），GSC 待验证 |
| 25 | Go-Go Town! | 8/01 | 18 | gotownwiki.vercel.app | ✅ | ✅ | ✅ | 7/16 1.0 上线，93% 好评，GSC 待验证 |
| 26 | Expeditions: Samurai | 8/01 | 34 | expeditionssamuraiwiki.vercel.app | ✅ | ✅ | ✅ | 20/20 最高分，8/7 EA 上线；8/7 Coordinator +8（Companion Recruitment、Party Comp、Combat Deep Dive、3 Pillars、Progression、Injuries、Factions、Mistakes），GSC 待验证 |
| 27 | Delverium | 8/02 | 18 | delveriumwiki.vercel.app | ✅ | ✅ | ✅ | 8/2 Coordinator auto-build，19/20，9/22 EA，80k wishlist；8/7 +5；GA4 ✅ |
| 28 | Low-Budget Repairs | 8/03 | 37 | lowbudgetrepairswiki.vercel.app | ✅ | ✅ | ✅ | 8/3 Coordinator auto-build，21/20，8/13 上线，1M+ wishlist，零 wiki 竞争；8/7 +13；8/10 Coordinator +8（Electrical Work、Bathroom、Kitchen、Demolition、Achievements、Permits、Room Strategy、Hidden Secrets）+ QA fix 预发布来源标记；GA4 ✅ |
| 29 | Big Walk | 8/04 | 17 | bigwalkwiki.vercel.app | ✅ | ✅ | ✅ | 上线当日建站 — 21/25，House House/Panic，8/4 发售，799K wishlist，零 wiki 竞争；GA4 ✅ |
| 30 | Iron Nest | 8/06 | 22 | ironnestwiki.vercel.app | ✅ | ✅ | ✅ | 8/6 Coordinator auto-build，18/25，843K wishlist，柴油朋克重炮模拟；8/9 Coordinator 扩充 +11（Crew Stations、Enemy Types、Story Walkthrough、Achievements、Advanced Ballistics、Multiplayer、Tips、Map Terrain、Requisition Farming、Lore、Glossary）；GA4 ✅ |
| 31 | Nivalis Nights | 8/07 | 31 | nivalisnightswiki.vercel.app | ✅ | ✅ | ✅ | 8/7 Coordinator auto-build，22/25，9/29 上线，932K wishlist，ION LANDS/505；GA4 ✅ |
| 32 | ReStory | 8/08 | 18 | restorywiki.vercel.app | ✅ | ✅ | ✅ | 8/8 auto-build，22/20，8/6 上线，Mandragora/tinyBuild，700K wishlist，98% 好评；8/9 Coordinator 扩充 +10（Cleaning、Soldering、Reprogramming、Valuable Devices、Shop Management、Easter Eggs、Characters、Walkthrough、Game Length、Known Issues）；GA4 ✅ |
| 33 | Beast of Reincarnation | 8/08 | 25 | beastreincarnationwiki.vercel.app | ✅ | ✅ | ✅ | 8/8 auto-build，21/20，8/4 发售，Game Freak 首款原IP，718K wishlist；8/9 Coordinator 扩充 +12（6 Boss 攻略 + 武器防具 + Bloom Arts + Ch.1-2 Walkthrough + Endings + NG+）；GA4 ✅ |
| 34 | Waterpark Simulator | 8/08 | 31 | waterparksimulatorwiki.vercel.app | ✅ | ✅ | ✅ | 8/8 auto-build，17/20，7/31 1.0 上线，CayPlay（50M YouTuber），1M+ 下载，96% 好评；GA4 ✅ |
| 35 | DOLOC TOWN | 8/22 | 21 | doloctownwiki.vercel.app | ✅ | ✅ | ✅ | 8/22 BUILD-001，22/20，后末日温馨农场模拟 (RedSaw Games/Logoi Games)，8/6 1.0 发售，95% 好评 2.4K 评测，零 wiki；QA PASS；8/25 deep QA 补 GSC 文件；GA4 ⏳ 待人工配置 |
| 36 | Sovereign Tower | 8/25 | 20 | sovereigntowerwiki.vercel.app | ✅ | ✅ | ✅ | 8/25 BUILD-002，18/20，圆桌管理模拟 RPG (WILD WITS/Curve Games)，8/6 发售，~1,640 评测 91% Very Positive，$19.99，首周 50K 销量（Curve 官方），英中日零 wiki；8/25 QA quick PASS 已部署；GA4 ⏳ 待人工配置 |
| 37 | Crimson Moon | 8/28 | 17 | crimsonmoonwiki.vercel.app | ✅ | ✅ | ✅ | 8/28 BUILD-003，18/20，9/1 发售（ProbablyMonsters 魂系动作 RPG，PC/PS5/Xbox，$19.99/$29.99 Deluxe），~365K wishlist 榜#130，英中日韩零 wiki；裸词同名污染→SEO 主攻专属长尾（Gildenarch/Dead Gods/incursions）；16 guides，QA 有条件 PASS；GA4 ⏳ 待人工配置 |
| 38 | Welcome to Elderfield | 8/30 | 18 | welcomeelderfieldwiki.vercel.app | ✅ | ✅ | ✅ | 8/30 BUILD-004，20/20，9/10 发售（Chris Cote/Kwalee cosy horror RPG，单人开发），~85.1K wishlist + 6.2K 关注，demo（App 3195680）96% 好评 ~550 评测，双难度 Cozy/Challenge，最低配置 [Unconfirmed] 待人工核验；wiki.gg 官方 wiki 早期占位（非零 wiki，主打 demo 实测 + 预发售诚实标注）；17 guides，QA 有条件 PASS（R1 配置人工核验已登记、R2 顺手修、已重部署）；GA4 ⏳ 待人工配置 |
| 39 | Fallen Tear: The Ascension | 9/16 | 18 | fallentearwiki.vercel.app | ✅ | ✅ | ✅ | 8/31 BUILD-005，18/20，9/16 1.0 发售（Winter Crew Studios/CMD Studios，手绘 2D Metroidvania），EA 2026-03 $19.99、1.0 $24.99（前 14 天 -10%），20 区域 / 33 Boss（11 主+22 支）/ 21 Fated Bonds、主线 35-40h 全收集 80h、Temple of Oras 枢纽；零 wiki（预发售，仅 Game8 发售文 + Fextralife 2022 新闻稿）；17 guides，QA PASS（6 🟡 中 4 项已修复，home-content 孤儿文件记录在案）；GA4 ⏳ 待人工配置 |
| 40 | BOMBANANA! | 9/2 | 11 | bombananawiki.vercel.app | ✅ | ✅ | ✅ | 9/1 BUILD-006，19/20，9/2 发售（Lefto Studio/TARK，3人 Co-op 拆弹派对），demo 97% Overwhelmingly Positive（5,000+ 评测）、600 万试玩、峰值 CCU 4 万、1M+ wishlist，零 wiki；10 guides（入门/三角角色/模块/手册/发售FAQ），QA 待审核；GA4 ⏳ 待人工配置 |
| 41 | Anomaly President | 9/6 | 17 | anomalypresidentwiki.vercel.app | ✅ | ✅ | ✅ | 9/6 BUILD-007，9/3 门禁开（19/20），Phew Phew Games EA roguelike（Roguelike 动作+竞选管理双循环），EA 满月评测 ~1,300（92% Very Positive）、英日中零 wiki，9/6 首部署 QA PASS（16 guides）；GA4 ⏳ 待人工配置；GSC 验证文件已核实到位（9/16 更正此前「缺失待补」的错误记录） |
| 42 | 🆕 dressmakerwiki | ❓ | 13 | dressmakerwiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 43 | Silver Pines | 9/16 | 11 | silverpineswiki.vercel.app | ✅ | ✅ | ✅ | 9/16 BUILD-009（门禁 17/20 开），Wych Elm/Team17 恐怖 Metroidvania，10/8 发售（**预售期建站，早于发售 22 天**）；~83–112K wishlist；英中日零 wiki；**裸词污染已独立复现**（裸词探针 10 条建议仅 3 条指向本作，锚词 `silver pines game` 下 10/10 命中）；10 篇 P0 共 15,129 词，QA PASS（0 🔴 / 5 🟡 / 3 🟢），线上 23/23 路由 200；⚠️ 门禁的「12 条已验证机制」有 **5 条本轮无法复核**（gun locker code / herbs / camera photo map / hip pouch / stiletto）→ 已降级为不写或标注，**未当事实写出**；⚠️ 20 条机制种子 **17 条零建议** → 机制页定位为发售后抢位，非当前流量来源；价格/通关时长/区域名/武器清单/伤害值全站 [Unconfirmed]（123 处）；GA4 ⏳ 待人工配置（`googleAnalyticsId=''` 空串，**无 G-XXX 假回退值**）；GSC 文件已就位待提交；Phase 2（P1 攻略）未做 |
| 44 | Cozy Game Restoration | 10/24 | 9 | cozygamerestorationwiki.vercel.app | ✅ | ✅ | ✅ | 10/24 BUILD-010（16/20 开），Parasol Corp 单人开发复古卡带清洁/修复模拟，11/4 发售 $14.99，400K+ wishlist、Next Fest demo 17.1 万下载，19 语言，Windows/macOS/Steam Deck，无计时器无失败；英日中零 wiki；9 篇 12,327 词，QA 复核 PASS（删「八件工具」「toothpaste」两处未证实细节）；GA4 G-YHTL4KQ97P；GSC 验证文件就位待提交 |
| 45 | DREADMOOR | 10/24 | 9 | dreadmoorwiki.vercel.app | ✅ | ✅ | ✅ | 10/24 BUILD-011（17/20），Dream Dock/Digital Vortex 末日钓鱼生存恐怖，11/9 EA $19.99，~400K wishlist（厂商口径），单人 PC only，12 语言；demo 10/6 上线；竞品 whisperofthehouse demo hub，内容走差异化；9 篇 12,490 词，QA 复核 PASS（wishlist 数字已标注非独立审计）；GA4 G-264X3F7FYX；GSC 验证文件就位待提交 |
| 46 | 🆕 neonabyss2wiki | ❓ | 11 | neonabyss2wiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 47 | GONE Fishing | 10/26 | 7 | gonefishingwiki.vercel.app | ✅ | ✅ | ✅ | 10/26 BUILD-R3（17/20），ABCT…→**Steam 实测开发/发行 GONE Studios**，1–8 人合作恐怖钓鱼，EA 2025-06-16 → 1.0 2026-10-20，近 30 天 220 条 84%、峰值 CCU 1,631；7 篇 9,950 词，P0 覆盖 100%；刻意绕开厚 Fandom（不做鱼种/鱼饵表）；GA4/GSC 待人工 |
| 48 | REKA | 10/26 | 7 | rekawiki.vercel.app | ✅ | ✅ | ✅ | 10/26 BUILD-R3（17/20 保守口径），Emberstorm/Fireshine，女巫生活模拟，EA 2024-09-12 → 1.0 2026-10-26 当日加简中，近 30 天 113 条 92%；7 篇 9,290 词；`REKA` 单字撞名 → 标题锚定 `REKA game`；`/tier-list` 空壳待决策；GA4/GSC 待人工 |
| 49 | 🆕 blinddescentwiki | 10/28 | 8 | blinddescentwiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 50 | 🆕 probablystolenwiki | 10/28 | 6 | probablystolenwiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 51 | 🆕 demonbluffwiki | ❓ | 6 | demonbluffwiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 52 | Zombie Assault: Resurgence | 10/30 | 6 | zombieassaultresurgencewiki.vercel.app | ✅ | ✅ | ✅ | 10/30 BUILD（#130，14/20 压线，需求封顶 3），Ninja Kiwi 丧尸合作射击 RPG，**10/28 发售当日 +2 天**，$11.99，单机/4 人 co-op；Steam 170 条 68% Mixed（D+2）；竞争者 `saszombieassault.wiki.gg`（厚）+ `zombieassaultresurgence.wiki`（16 页×3 语言）；6 篇 8,713 词（3 职业构筑 + 武器 tier list + 武器全表 + 改装升级），未建 codes 页（买断无兑换码）；seo-check --live exit 0；**Adsterra 两位 + GA4 + GSC 待人工** |
| 53 | 🆕 deadlydaysroadtripwiki | ❓ | 7 | deadlydaysroadtripwiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 54 | 🆕 casualtiesunknownwiki | ❓ | 8 | casualtiesunknownwiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 55 | 🆕 sulfurwiki | ❓ | 8 | sulfurwiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 56 | 🆕 laceysflashgameswiki | ❓ | 6 | laceysflashgameswiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 57 | 🆕 silicagamewiki | ❓ | 8 | silicagamewiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 58 | 🆕 airframeultrawiki | ❓ | 7 | airframeultrawiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 59 | 🆕 lightyearfrontierwiki | ❓ | 6 | lightyearfrontierwiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 60 | 🆕 voidbreakerwiki | ❓ | 6 | voidbreakerwiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 61 | 🆕 tapetotapewiki | ❓ | 7 | tapetotapewiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 62 | 🆕 saloonsimulatorwiki | ❓ | 8 | saloonsimulatorwiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 63 | 🆕 godzillameleewiki | ❓ | 30 | godzillameleewiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 64 | 🆕 zedzonewiki | ❓ | 8 | zedzonewiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 65 | 🆕 warhammersurvivorswiki | ❓ | 9 | warhammersurvivorswiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 66 | 🆕 tcgcardshopsimulatorwiki | ❓ | 8 | tcgcardshopsimulatorwiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 67 | 🆕 groundbranchwiki | ❓ | 9 | groundbranchwiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 68 | 🆕 aviassemblywiki | ❓ | 8 | aviassemblywiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 69 | 🆕 9kingswiki | ❓ | 8 | 9kingswiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 70 | 🆕 castlevaniabelmontscursewiki | ❓ | 8 | castlevaniabelmontscursewiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 71 | 🆕 enshroudedwiki | ❓ | 8 | enshroudedwiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 72 | 🆕 paraliveswiki | ❓ | 8 | paraliveswiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 73 | 🆕 deeprockgalacticroguecorewiki | ❓ | 8 | deeprockgalacticroguecorewiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 74 | 🆕 cpm2wiki | ❓ | 11 | cpm2wiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 75 | 🆕 electoralcarnagewiki | ❓ | 8 | electoralcarnagewiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 76 | 🆕 killerbeanwiki | ❓ | 8 | killerbeanwiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 77 | 🆕 1666amsterdamwiki | ❓ | 8 | 1666amsterdamwiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 78 | 🆕 breathedge2wiki | ❓ | 8 | breathedge2wiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 79 | 🆕 footballlifesimulatorwiki | ❓ | 7 | footballlifesimulatorwiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 80 | 🆕 backroomscodeyellowwiki | ❓ | 8 | backroomscodeyellowwiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 81 | 🆕 mycopunkwiki | ❓ | 9 | mycopunkwiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 82 | 🆕 carnivalhuntwiki | ❓ | 8 | carnivalhuntwiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 83 | 🆕 queensdomainwiki | ❓ | 12 | queensdomainwiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 84 | 🆕 shroomandgloomwiki | ❓ | 6 | shroomandgloomwiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 85 | 🆕 justvolleyballwiki | ❓ | 3 | justvolleyballwiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 86 | 🆕 spiritcrossingwiki | ❓ | 6 | spiritcrossingwiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 87 | 🆕 mainsequencewiki | ❓ | 7 | mainsequencewiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 88 | 🆕 nekoparasekaiconnectwiki | ❓ | 6 | nekoparasekaiconnectwiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 89 | 🆕 pixelgun2wiki | ❓ | 7 | pixelgun2wiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 90 | 🆕 huntingsimulator3wiki | ❓ | 8 | huntingsimulator3wiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 91 | 🆕 foundationgalacticfrontierwiki | ❓ | 8 | foundationgalacticfrontierwiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 92 | 🆕 chronoccgwiki | ❓ | 6 | chronoccgwiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 93 | 🆕 underkeepwiki | ❓ | 8 | underkeepwiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 94 | 🆕 pitofgoblinwiki | ❓ | 8 | pitofgoblinwiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 95 | 🆕 legendofdefenderswiki | ❓ | 8 | legendofdefenderswiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 96 | 🆕 horsesofhoofprintbaywiki | ❓ | 8 | horsesofhoofprintbaywiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 97 | 🆕 arkheronwiki | ❓ | 8 | arkheronwiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 98 | 🆕 arestheironvanguardwiki | ❓ | 8 | arestheironvanguardwiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 99 | 🆕 monomoonwiki | ❓ | 7 | monomoonwiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 100 | 🆕 raymanlegendsretoldwiki | ❓ | 8 | raymanlegendsretoldwiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 101 | 🆕 paydayaceshighwiki | ❓ | 8 | paydayaceshighwiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 102 | 🆕 psychosleuthwiki | ❓ | 8 | psychosleuthwiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 103 | 🆕 dirttownwiki | ❓ | 8 | dirttownwiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 104 | 🆕 sailwindwiki | ❓ | 9 | sailwindwiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 105 | 🆕 boosterpackheroeswiki | ❓ | 8 | boosterpackheroeswiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 106 | 🆕 steclassbuildswiki | ❓ | 4 | steclassbuildswiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 107 | 🆕 lyssawiki | ❓ | 8 | lyssawiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 108 | 🆕 aminimawiki | ❓ | 8 | aminimawiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 109 | 🆕 groundworksimulatorwiki | ❓ | 8 | groundworksimulatorwiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 110 | 🆕 gunfirerebornbuildswiki | ❓ | 0 | gunfirerebornbuildswiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 111 | 🆕 hooplandwiki | ❓ | 8 | hooplandwiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 112 | 🆕 stagetourwiki | ❓ | 8 | stagetourwiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 113 | 🆕 gunsofeschatonwiki | ❓ | 8 | gunsofeschatonwiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 114 | 🆕 redball4wiki | ❓ | 8 | redball4wiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 115 | 🆕 beatblockwiki | ❓ | 8 | beatblockwiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 116 | 🆕 tyrwiki | ❓ | 9 | tyrwiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 117 | 🆕 funnelrunnerswiki | ❓ | 8 | funnelrunnerswiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 118 | 🆕 winxclubmoonlightquestwiki | ❓ | 8 | winxclubmoonlightquestwiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 119 | 🆕 dumpstergangwiki | ❓ | 8 | dumpstergangwiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 120 | 🆕 glorytotheheroeswiki | ❓ | 8 | glorytotheheroeswiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 121 | 🆕 rejecteddraftwiki | ❓ | 8 | rejecteddraftwiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 122 | 🆕 agameaboutdiggingaholetogetherwiki | ❓ | 8 | agameaboutdiggingaholetogetherwiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 123 | 🆕 mudandbloodwiki | ❓ | 8 | mudandbloodwiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 124 | 🆕 helaofmicemagicwiki | ❓ | 8 | helaofmicemagicwiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 125 | 🆕 quadrillioncarrotswiki | ❓ | 8 | quadrillioncarrotswiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 126 | 🆕 freestylefootball2wiki | ❓ | 9 | freestylefootball2wiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 127 | 🆕 motocrossthegamewiki | ❓ | 8 | motocrossthegamewiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 128 | 🆕 grimkeepwiki | ❓ | 8 | grimkeepwiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 129 | 🆕 abyssallapidarywiki | ❓ | 9 | abyssallapidarywiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 130 | 🆕 drunkengoddessrefluxwiki | ❓ | 9 | drunkengoddessrefluxwiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 131 | 🆕 defiladewiki | ❓ | 8 | defiladewiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 132 | 🆕 professorlaytonandthenewworldofsteamwiki | ❓ | 8 | professorlaytonandthenewworldofsteamwiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
| 133 | 🆕 meltdowncrewwiki | ❓ | 8 | meltdowncrewwiki.vercel.app | ✅ | ✅ | ✅ | ⚠️ 新站点，需手动补全信息 |
<!-- AUTO-END:overview-table -->

---

## 二、SOP 步骤完成情况

<!-- AUTO-START:sop-table -->
| # | 站点 | 上线日 | ①选品 | ②关键词 | ③初始化 | ④GA4 | ⑤部署 | ⑥GSC | ⑦Dashboard | ⑧本文档 |
|---|------|:--:|:--:|:--:|:--:|:--:|:--:|:--:|:--:|:--:|
| 1 | Witchspire | 6/29 | ✅ | ✅ 88 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 2 | Mistfall Hunter | 7/01 | ✅ | ✅ 89 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 3 | Aincrad | 7/07 | ✅ | ✅ 107 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 4 | The Mound | 7/14 | ✅ | ✅ 46 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 5 | SpiritVale | 7/12 | ✅ | ✅ 116 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 6 | Skills & Raids | 7/15 | ✅ | ✅ 20 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 7 | MineGeon | 7/20 | ✅ | ✅ 70 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 8 | Sephiria | 7/21 | ✅ | ✅ 79 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 9 | DinoBlade | 7/21 | ✅ | ✅ 70 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 10 | Mystralia | 7/22 | ✅ | ✅ 37 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 11 | Tears of Metal | 7/23 | ✅ | ✅ 55 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 12 | Grain Rot | 7/24 | ✅ | ✅ 62 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 13 | DragonSword | 7/25 | ✅ | ✅ 62 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 14 | Dwarf Delve | 7/26 | ✅ | ✅ 60 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 15 | Lunarium | 7/26 | ✅ | ✅ 63 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 16 | Taival | 7/27 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 17 | Vahrin's Call | 7/28 | ✅ | ✅ 68 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 18 | The Relic | 7/28 | ✅ | ✅ 44 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 19 | Graphite | 7/29 | ✅ | ✅ 65 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 20 | Shift At Midnight | 7/29 | ✅ | ❌ WebSearch | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 21 | Moonlight Peaks | 7/31 | ✅ | ✅ WebSearch | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 22 | Bonehold | 7/30 | ✅ | ❌ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 23 | Phantom Tower | 7/30 | ✅ | ❌ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 24 | Ardent Wilds | 7/31 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 25 | Go-Go Town! | 8/01 | ✅ | ✅ 25 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 26 | Expeditions: Samurai | 8/01 | ✅ | ✅ 25 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 27 | Delverium | 8/02 | ✅ | ✅ 13 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 28 | Low-Budget Repairs | 8/03 | ✅ | ✅ 65 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 29 | Big Walk | 8/04 | ✅ | ✅ 12 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 30 | Iron Nest | 8/06 | ✅ | ✅ WebSearch | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 31 | Nivalis Nights | 8/07 | ✅ | ✅ WebSearch | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 32 | ReStory | 8/08 | ✅ | ✅ WebSearch | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 33 | Beast of Reincarnation | 8/08 | ✅ | ✅ WebSearch | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 34 | Waterpark Simulator | 8/08 | ✅ | ✅ WebSearch | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 35 | DOLOC TOWN | 8/22 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 36 | Sovereign Tower | 8/25 | ✅ | ✅ 报告 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 37 | Crimson Moon | 8/28 | ✅ | ✅ 报告 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 38 | Welcome to Elderfield | 8/30 | ✅ | ✅ 报告 | ✅ | ❓ | ✅ | ❓ | ✅ | ✅ |
| 39 | Fallen Tear: The Ascension | 9/16 | ✅ | ✅ 报告 | ✅ | ❓ | ✅ | ❓ | ✅ | ✅ |
| 40 | BOMBANANA! | 9/2 | ✅ | ✅ 报告 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 41 | Anomaly President | 9/6 | ✅ | ✅ 报告 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
<!-- AUTO-END:sop-table -->


---

## 三、待处理事项

### 🔴 P0 — 阻塞

无

### 🟡 P1 — 需要你处理

**GSC 验证**：43/43 站**均已部署** GSC 验证文件 `google12f8715471cef7b7.html`（2026-09-16 逐目录复核，无缺失）。⚠️ 此前本文档记的「anomalypresidentwiki 缺该文件待补」是**错误信息**——该文件一直在位，本次已更正。实际 GSC **后台**验证状态仍无法从代码确认，建议登录 GSC 逐站检查。

> ✅ **GA4 已全部完成**（34/34）— 8/9 最后一批 8 站已填入。<br>
> ✅ **Dashboard propertyId 已全部补齐**（34/34）。

### 🟢 P2 — 上线日跟进

| 日期 | 游戏 | 站点 | 状态 |
|:--:|------|------|------|
| ~~8/7~~ | Expeditions: Samurai | expeditionssamuraiwiki | ✅ EA 已上线，33 篇 |
| ~~8/7~~ | Grain Rot | grainrotwiki | ✅ 已上线，30 篇 |
| **8/11** | Mystralia | mystraliawiki | ✅ EA 今日上线，合规后 29 篇 |
| ~~8/13~~ | Low-Budget Repairs | lowbudgetrepairswiki | ✅ 已上线，41 篇 |
| ~~9/1~~ | ~~Crimson Moon~~ | crimsonmoonwiki | ✅ **9/1 已发售，8/28 建站 16 篇，~365K wishlist 榜#130** |
| **9/2** | **BOMBANANA!** | bombananawiki | ✅ **9/2 今日发售，9/1 建站 10 篇，demo 97% 好评/600 万试玩/1M+ wishlist，零 wiki** |
| **9/16** | **Fallen Tear: The Ascension** | fallentearwiki | 🔜 **9/16 1.0 发售，8/31 建站 17 篇，18/20，零 wiki** |
| 9/22 | Delverium | delveriumwiki | 14 篇 |
| 9/29 | Nivalis Nights | nivalisnightswiki | 20 篇，932K wishlist |

---

## 四、汇总

<!-- AUTO-START:summary -->
| 指标 | 数值 |
|------|:--:|
| **总站点数** | 133 |
| **总攻略数** | 1900 |
| **Vercel 部署** | 133/133 ✅ |
| **GA4 已配置** | 133/133 |
| **GSC 文件部署** | 133/133 ✅（账户级令牌，所有站共用同一文件） |
<!-- AUTO-END:summary -->

| **Dashboard 注册** | 39/41（anomalypresidentwiki 本次已加入，PENDING；⚠️ doloctownwiki/sovereigntowerwiki 未注册 dashboard——预存在缺口，待主 Agent 补）；PENDING 待 GA4 Property 后补 propertyId：bombananawiki/crimsonmoonwiki/welcomeelderfieldwiki/fallentearwiki/anomalypresidentwiki |
| **GSC 后台验证** | 验证文件 43/43 已部署（9/16 复核，无缺失）；后台手动验证进行中 |
| **关键词待采集** | 3（Shift At Midnight、Bonehold、Phantom Tower） |

---

## 五、已知问题

### 5.1 GA4 组件历史 Bug（已修复）

| 时间线 | 事件 |
|--------|------|
| 建站初期 | GoogleAnalytics 用 `NEXT_PUBLIC_GA_MEASUREMENT_ID \|\| 'G-XXX'`，硬编码 fallback |
| 结果 | 15 站 GA ID 是模板残留，数据全发到错误 Property |
| 7/27 修复 | 改为 `import SITE_CONFIG` 读取，单点配置。全部 19 站重新部署 |
| 副作用 | 原 5 站 seo-config.ts 的 GA4 ID 为空（靠 fallback 工作），修复后需补填 |

### 5.2 GSC 验证文件说明

所有 34 站部署的是**同一个** GSC 验证文件（`google12f8715471cef7b7.html`）。这是**正常行为**——Google 的验证令牌绑定到账户而非站点，同一账号下所有 Property 共用同一令牌。Google 通过域名/URL 区分不同 Property，而非通过验证文件内容。

### 5.3 GitHub 自动部署缺失（34/34 站）

`vercel link` 只创建项目，不配置 Git 集成（需浏览器 OAuth）。需手动逐站配置。

### 5.4 Root Directory 双重路径（8/14 已彻底解决）

**根源**：旧部署脚本在每次部署后把 `rootDirectory` 恢复为 `games-site/<site>`。该设置仅用于 Git 集成部署（monorepo 场景），但 Git 集成从未启用（需浏览器 OAuth）。CLI 部署时读到非空 rootDirectory 会叠加路径 → "path does not exist" 报错。部署中途失败时恢复步骤跳过，问题被掩盖，导致「时不时出现」。

**解决**：`deploy-wiki-site.sh` 已移除恢复步骤，rootDirectory 永久保持为空（34/34 站已确认）。脚本保留防御性清空，防止意外设置。若未来启用 Git 集成，Vercel Dashboard 会自动配置。

### 5.5 Next.js 版本统一 + Root Lockfile 清理（8/9 已修复）

| 问题 | 修复 |
|------|------|
| 4 站 Next.js 版本落后（^16.0.0 vs ^16.2.9） | 统一升级至 ^16.2.9，构建验证通过 |
| 根目录残留 `games-site/package-lock.json` | 删除，消除 Turbopack 多 lockfile 警告 |

### 5.6 AdSense P0 合规整改（9/9 已完成）

**触发**：themoundwiki 2026-08-10 被拒（低价值内容）。诊断发现两类**与事实不符的信任页表述**：

| 问题 | 范围 | 修复 |
|------|:--:|------|
| `We use Google AdSense to display advertisements`（未过审 + 0 广告位 = 不实陈述） | 33 站 | 统一为条件语气 `We may display advertisements … Where advertising is enabled …` |
| `We intend to apply for Google AdSense`（与 ads.txt + layout loader 自相矛盾） | 8 站 | 同上 |
| `og:image` 全站 404（`lib/seo-config.ts` 引用 `/icon.png` 但文件缺失） | 41 站 | 新增 `scripts/generate-site-icons.py`，按站名 SHA-256 生成差异化图标 |

- 变更范围：41 个 `app/privacy/page.tsx`（+82/-82）+ 41 个 `public/icon.png`；opt-out 链接 41/41 保留。
- 提交：`ab0cc774`；审计报告：`.agent/qa-adsense-privacy-A1.md`。
- ✅ **更正（2026-09-16）**：`public/` 在本仓**并未被 gitignore**。实测 `git check-ignore` 对 `*/public/*` 无命中；`~/.gitignore_global` 与 `~/.config/git/ignore` 中**均无** `Public/` 规则；库中已有 **171 个** public 文件在跟踪中。新增 public 资源用普通 `git add` 即可（9/16 BUILD-009 的 3 个 public 文件即如此入库）。此前「需 `git add -f`」的说法为**陈旧信息**，已作废——它会让 Agent 白做一遍强制添加。

**仍未解决的 AdSense 结构性风险**（见 `docs/AdSense复审申请清单-themoundwiki.md`）：

1. **43 站共用同一 AdSense 账号** `ca-pub-7211682665758448` —— 账号级连带风险。
2. **43 站均为 `*.vercel.app` 免费子域** —— 无域名所有权，且可被零成本聚类为同一实体。
3. **同模板复制 43 份** —— 对应 Google 2026-08 spam update 的 scaled content abuse 判定形态。
4. **内容层 0 图片 / 0 作者 / 30-37 篇零来源** —— 待按 `docs/themoundwiki-去模板化改造方案.md` 执行。

---

## 六、上线日历

```
✅ 7/22  Tears of Metal EA
✅ 7/27  Skills & Raids / Vahrin's Call / Graphite
✅ 7/28  MineGeon: Renegades
✅ 7/31  Sephiria 1.0
✅ 7/31  The Relic
✅ 7/16  Go-Go Town! 1.0（8/1 建站）
✅ 8/4   Big Walk（8/4 当日建站，21/25，零 wiki 竞争）
✅ 8/7   Expeditions: Samurai EA（8/1 建站，8/7 +8 = 33 攻略）
✅ 8/7   Grain Rot（30 攻略）
✅ 8/4   Beast of Reincarnation（8/8 建站，21/20，Game Freak 首款原IP，718K wishlist，零 wiki 竞争，14 攻略）
✅ 7/31  Waterpark Simulator 1.0（8/8 建站，17/20，CayPlay，1M+ 下载，96% 好评，零 wiki 竞争，14 攻略）
✅ 8/6   ReStory: Chill Electronics Repairs（8/8 建站，22/20，Mandragora/tinyBuild，700K wishlist，98% Overwhelmingly Positive，零 wiki 竞争，14 攻略）
✅ 8/11  Mystralia EA（8/11 上线；8/11 AdSense 合规 40→29 攻略）
✅ 8/13  Low-Budget Repairs（8/3 建站，8/7 +13，8/10 +8 = 41 攻略）
✅ 9/1   Crimson Moon（9/1 发售，8/28 建站，16 篇，ProbablyMonsters，~365K wishlist，英中日韩零 wiki）
✅ 9/2   BOMBANANA!（9/2 发售，9/1 建站，10 篇，Lefto Studio/TARK 3人 Co-op 拆弹，demo 97% 好评 600 万试玩，1M+ wishlist，零 wiki）
🔜 9/10  Welcome to Elderfield（8/30 建站，17 篇，Chris Cote/Kwalee cosy horror RPG，~85.1K wishlist，demo 96% 好评，wiki.gg 官方 wiki 早期占位）
🔜 9/16  Fallen Tear: The Ascension 1.0（8/31 建站，17 篇，18/20，Winter Crew/CMD，零 wiki，20 区域/33 Boss）
🔜 9/22  Delverium EA（8/2 建站，8/7 +5 = 14 攻略）
🔜 9/29  Nivalis Nights（8/7 建站，13 攻略）
🆕 10/24 Cozy Game Restoration（11/4 发售，9 篇，Parasol Corp，400K+ wishlist，19 语言，英日中零 wiki）
🆕 10/24 DREADMOOR（11/9 EA，9 篇，Dream Dock/Digital Vortex，~400K wishlist，单人 PC only，竞品仅 demo hub）
```
