# 候选分析报告 2026-11-07（Phase A：硬门槛 + 竞争）

> 任务：ANALYST-2026-11-07-phaseA（候选分析员，岗位卡 `docs/agents/22`，Profile `docs/agents/23`）
> 材料版本：2026-11-07 美东下午轮发现轮产出（`keyword-results/discovery-2026-11-07.md`）
> 分析范围：候选池 `待分析` 25 条（#318–#342）
> 本轮**不做四维评分**：25 个候选全部没有 `keyword-results/{slug}.md` 词库报告，按规则不得打分。

---

## §0 摘要

| 项 | 数量 | 说明 |
|----|:---:|------|
| 本轮候选 | 25 | #318–#342 |
| 硬门槛放弃 | **0** | 25 个都有可分解机制/物品/成长/建造/经营系统，无纯叙事/纯休闲/纯 PvP/视觉小说 |
| 竞争硬否决（P≥3） | **0** | 8 个优先候选 `P = 0`，其余 17 个 SERP 留 phase B |
| 进入 `需采集` | **25** | 全部缺词库报告，四维分保持 `—` |
| SERP 实跑 | **48 条** | 8 个优先候选（#318–#325）× 6 条固定查询，无 403/超时 |
| 域名实测 | **48 个** | 8 × `{slug}.wiki` / `.wiki.gg` / `guide.com` / `wiki.com` / `.guide` / `game.com` |
| 不可判定项 | **0** | 本轮 SERP 与探测全部有返回 |
| 四维评分 | **0 个** | 无词库报告 → 不评分（规则：MUST NOT 给没有词库报告的候选打四维分） |

**一句话结论**：本批 25 个候选内容侧全部可写，竞争侧 8 个优先候选在英文 SERP 与域名实测上均为零专属攻略站（`P = 0`），但全部缺词库报告，需按 `复采 YYYY-MM-DD` 采词后再进评分。

---

## §1 硬门槛（25 个逐个判）

判定口径：有可分解成独立页的机制 / 物品 / 角色 / 成长 / Boss / 建造 / 经营系统，且有可核验来源（Steam 商店页 + 官方公告 / 评测）。纯叙事、纯休闲、纯 PvP、视觉小说 → 放弃。

| # | 游戏 | 可分解系统（来源） | 硬门槛 |
|:--:|------|------|:--:|
| 318 | Saloon Simulator | 酒馆改造 / 雇工 / 顾客关系 / 西部事件 / 定价与库存（Steam 店页 + 1.0 公告） | ✅ 通过 |
| 319 | Cheater's Table | ~12 张具名特殊牌（Draw/Acid/Paint Can/Gift/Cadillac…）+ 7 种模式（Solo/Story/Tournament/Lab/Mixed…）+ 作弊-抓作弊-陷阱诱饵机制（Steam 店页 + v7.9.5 补丁说明） | ✅ 通过（可建页数疑 <10，见备注） |
| 320 | TFC2: The Fertile Crescent 2 | 基地建造 / 青铜时代科技树 / 车队生存 / 故事线 / 资源链（Steam 店页 EA + 3 条上线公告） | ✅ 通过 |
| 321 | Realm of Advent | 300+ 卡 / 遗物 / 连携 combo / 多角色（Steam 店页） | ✅ 通过 |
| 322 | Noa and the Bandits' Den | 潜行视野规避 / 资源管理 / 多区域路线 / 多结局（Steam 店页 + Steam 中文评测） | ✅ 通过（可建页数疑 <10，见备注） |
| 323 | PIX Football Manager | 350+ 俱乐部球探 / 拍卖竞价 / 战术 / 周联赛（Steam 店页 EA） | ✅ 通过 |
| 324 | Crystalyn | 弹幕 / 掉落 / build 堆叠 / Boss / 武器（Steam 店页） | ✅ 通过 |
| 325 | Amber of The End | 卡组构筑 / 时间循环 / 角色关系 / 战斗（Steam 店页） | ✅ 通过 |
| 326 | 20 Floors Down | 20 层地牢 / 道具管理 / 升级树 / 恐怖事件（Steam 店页） | ✅ 通过 |
| 327 | Timberline Factory | 原木物理 / 传送带 / 产线布局 / 市场 / 废料发电（Steam 店页 EA + 3 条公告） | ✅ 通过 |
| 328 | Crowns of Medieval Europe | 10 国 / 经济 / 军队 / 外交 / 回合制（Steam 店页 EA） | ✅ 通过 |
| 329 | Hero Slayers | 回合制战斗 / 分支选择 / Roguelite 成长（Steam 店页 EA） | ✅ 通过 |
| 330 | Ragnarok Roads | 车队 / 搜刮 / 招募 / 车辆战术战斗 / mod（Steam 店页） | ✅ 通过 |
| 331 | Grimoire of Blanks | 填词造法术 / 牌组构筑 / 1–4 人（Steam 店页） | ✅ 通过 |
| 332 | The Resonance Initiative | 波形供能 / 工厂产线 / 开放世界探索（Steam 店页 EA + 上线公告） | ✅ 通过 |
| 333 | Rogue Braver | 随机地牢 / 回合制 / 职业成长（Steam 店页） | ✅ 通过 |
| 334 | Italian Street Food Simulator | 备料 / 设备 / 客流 / 扩张（Steam 店页 EA） | ✅ 通过 |
| 335 | HEAVENBREAK | 波次 / 武器升级 / build（Steam 店页） | ✅ 通过 |
| 336 | Relicta In Memoriam | 线索调查 / 民俗怪物 / 回合战斗（Steam 店页） | ✅ 通过 |
| 337 | Arcane Whispers: The Last Stand | 四元素切换 / 战斗 / 解谜（Steam 店页） | ✅ 通过 |
| 338 | Cinema Theater Tycoon | 百年影史排片 / 影院扩建 / 装饰 / 员工与定价（Steam 店页 + demo 70 评测） | ✅ 通过 |
| 339 | Wild Hive | 蜂巢 hex 建造 / 6 蜂后 / 5 生物群系 / 9 级筒仓 4 类蜜 / 股市 / 7 档难度（Steam 店页 + demo） | ✅ 通过（本批内容最富之一） |
| 340 | Music Manager | 签艺人 / 合约 / 巡演 / 发片 / 趋势与声望 / 1952–2026 时代（Steam 店页） | ✅ 通过 |
| 341 | ONE FENIX DOWN | 14+ 可玩角色 / 250+ 敌人 / 300+ 装备 / 14 武器类型 / Excedo 技能（Steam 店页 + Kickstarter） | ✅ 通过（本批内容最富） |
| 342 | Void Reaver | 300+ 物品 / 背包网格 / 相邻加成 / 合成升稀有度 / 技能树 / Boss（Steam 店页 + GOG） | ✅ 通过 |

**备注（不构成放弃，但 phase B 需重点看）**

- **#319 Cheater's Table**：核心是 2–4 人在线 UNO 式出千对战，虽有 Solo/Story 模式，但可核验的具名内容只有约 12 张特殊牌 + 7 种模式。预估可建页数约 6–8 页，**低于 `预估可建页数 ≥10` 门禁**；采词后若可归因数不足 20 或页数 <10，按需求门禁淘汰。
- **#322 Noa and the Bandits' Den**：纯潜行逃脱、无战斗，Steam 中文评测明确「流程偏短、谜题不难」。预估可建页数约 5–7 页，**同样低于 ≥10 门禁**；phase B 重点核内容量。

> 两者都不满足「无角色/物品/成长/Boss/建造/经营系统」的放弃条件，按规则不写「放弃」。

---

## §2 SERP 记录（8 个优先候选 × 6 条固定查询）

查询口径（`docs/STRATEGY-选词与评分.md` §3.2）：EN `wiki` / `guide` / `codes`，ZH `攻略` / `wiki 中文`，JA `攻略 ゲーム`。每条记前 10 域名；**只数专门攻略站**（独立域名 + 围绕该游戏 + 持续更新），Reddit / Steam / YouTube / 数据库 / 商店页 / 大站单篇不计。

### 2.1 #318 Saloon Simulator（[Steam 1876930](https://store.steampowered.com/app/1876930/)，1.0 2026-11-06，882 条 89%）

| 查询 | 前 10 域名（按返回顺序） | 专门站 |
|------|------|:--:|
| `Saloon Simulator wiki` | gamerblurb.com, gry-online.pl, gamepressure.com, checkmydeck.ofdgn.com, topchikmix.ru, m.18183.com, 233leyuan.com, jidiyouxi.com, fhyx.com | 0 |
| `Saloon Simulator guide` | vgtimes.com, community.wemod.com, plitch.com, apocanow.es, wemod.com, megagames.com | 0 |
| `Saloon Simulator codes` | gamerblurb.com, gry-online.pl, steamdb.info, m.18183.com, vgtimes.com, topchikmix.ru, gl.ali213.net, gamepressure.com, apocanow.es | 0 |
| `Saloon Simulator 攻略` | gamerblurb.com, steamdb.info, topchikmix.ru, vgtimes.com, gl.ali213.net, apocanow.es, gry-online.pl, apocanow.it | 0 |
| `Saloon Simulator wiki 中文` | gamepressure.com, gamersgate.com, vgtimes.com, goodonpc.com, checkmydeck.ofdgn.com, steambase.io, voidu.com, vorythic.com, gamerblurb.com | 0 |
| `Saloon Simulator 攻略 ゲーム` | douban.com, youxione.com, 3cgame.top, fhyx.com, btdj.net, qxunye.com, sgcy.org, jiyouxing.cn, mp.weixin.qq.com | 0 |

**SERP P = 0.0**。说明：gamerblurb 有 2 篇 how-to 单篇、ali213 有中文聚合页，均非「围绕该游戏的独立攻略站」，不计。

### 2.2 #319 Cheater's Table（[Steam 3951810](https://store.steampowered.com/app/3951810/)，2026-11-05，88 条 94%）

| 查询 | 前 10 域名 | 专门站 |
|------|------|:--:|
| `Cheater's Table wiki` | soketgames.com, thechoicervoicer.io, gamarplay.com, isitdoneyet.gg, srec.ai, questlog.app, store.steampowered.com, ku.gamersky.com, dekudeals.com | 0 |
| `Cheater's Table game guide` | bbs.3dmgame.com, fearlessrevolution.com, github.com, itch.io, soketgames.com, gamarplay.com | 0 |
| `Cheater's Table codes` | ld0.indienova.com, ku.gamersky.com, store.steampowered.com, isitdoneyet.gg, srec.ai, thechoicervoicer.io, soketgames.com, retrogames.blog, gamarplay.com | 0 |
| `Cheater's Table 攻略` | thechoicervoicer.io, soketgames.com, katkat.com, playgamor.com, gamarplay.com, jump2.bdimg.com, taptap.io, patch.ali213.net, dekudeals.com, store.steampowered.com | 0 |
| `Cheater's Table wiki 中文` | store.steampowered.com, soketgames.com, thechoicervoicer.io, katkat.com, gamaloplay.com, gamarplay.com, taptap.io, dekudeals.com, a.9game.cn, slopranks.com | 0 |
| `Cheater's Table 攻略 ゲーム` | soketgames.com, thechoicervoicer.io, gamarplay.com, taptap.io, dekudeals.com, store.steampowered.com, ku.gamersky.com, isitdoneyet.gg, steamdb.info | 0 |

**SERP P = 0.0**。说明：katkat.com 是 1 篇出千技巧单篇；soketgames.com 是该作的浏览器版（厂商渠道，非攻略站）。**撞名**：Cheater's Table 另有一款浏览器霰弹枪小游戏，相关结果不计。

### 2.3 #320 TFC2: The Fertile Crescent 2（[Steam 4158610](https://store.steampowered.com/app/4158610/)，EA 2026-11-06，45 条 84%）

| 查询 | 前 10 域名 | 专门站 |
|------|------|:--:|
| `The Fertile Crescent 2 wiki` | dl.3dmgame.com, steamdb.info, mobygames.com, shuri.gg, weloveit.io, dogsofwarvu.com, rockpapershotgun.com, vorythic.com, in.ign.com, store.steampowered.com | 0 |
| `The Fertile Crescent 2 guide` | pcgameres.com, ld0.indienova.com, m.3dmgame.com, btdj.net, 163.com, xdgamer.com, txiaw.com, damaogame.com, retrogames.blog, newswire.games | 0 |
| `The Fertile Crescent 2 codes` | gamerbase.net, bigbossbattle.com, jidiyouxi.com, gamingonlinux.com, wanjiazhan.com, pcgameres.com, shuri.gg, truesteamachievements.com, gameinja.com, univ-tours.fr | 0 |
| `The Fertile Crescent 2 攻略` | 52steamgame.com, isitdoneyet.gg, steambase.io, bbs.3dmgame.com, store.steampowered.com, steamdb.info, btdj.net, dl.3dmgame.com, txiaw.com | 0 |
| `The Fertile Crescent 2 wiki 中文` | gamerbase.net, bigbossbattle.com, truesteamachievements.com, wanjiazhan.com, pcgameres.com, steamcommunity.com, gameinja.com, gamingonlinux.com, microprose.com, steamdb.info | 0 |
| `The Fertile Crescent 2 攻略 ゲーム` | bigbossbattle.com, gamerbase.net, wanjiazhan.com, truesteamachievements.com, steamcommunity.com, gamingonlinux.com, pcgameres.com, microprose.com, gameinja.com, steamdb.info | 0 |

**SERP P = 0.0**。说明：gamerbase.net 有 1 篇西班牙语成就指南（单篇），不计。

### 2.4 #321 Realm of Advent（[Steam 3060830](https://store.steampowered.com/app/3060830/)，2026-11-05，30 条 93%）

| 查询 | 前 10 域名 | 专门站 |
|------|------|:--:|
| `Realm of Advent wiki` | steambase.io, srec.ai, analytics.berries-studios.com, store.steampowered.com, games-stats.com, youyinli.com, 52steamgame.com, datahumble.com | 0 |
| `Realm of Advent guide` | adventbirmingham.org, store.steampowered.com, vgover.com, 52steamgame.com, youyinli.com, xiaohongshu.com, curseforge.com, srec.ai | 0 |
| `Realm of Advent codes` | youyinli.com, 52steamgame.com, news.qq.com, vgover.com, m.fhyx.hk, steambase.io, mastodon.rip, upcominggames.org, steamcommunity.com, elin.huijiwiki.com | 0 |
| `Realm of Advent 攻略` | bilibili.com, truesteamachievements.com, store.steampowered.com, vgover.com, 52steamgame.com, xiaoheihe.cn | 0 |
| `Realm of Advent wiki 中文` | store.steampowered.com, vgover.com, srec.ai, analytics.berries-studios.com, steambase.io, steamdb.info, xmodhub.com | 0 |
| `Realm of Advent 攻略 ゲーム` | bilibili.com, store.steampowered.com, indie-guider.games, vgover.com, youyinli.com, 52steamgame.com, xiaohongshu.com | 0 |

**SERP P = 0.0**。说明：adventbirmingham.org 是教堂（撞名）、elin.huijiwiki 是 Elin 的 wiki（他作）；B 站为开发者连携说明动态，非攻略站。

### 2.5 #322 Noa and the Bandits' Den（[Steam 4337040](https://store.steampowered.com/app/4337040/)，2026-11-06，22 条 90%）

| 查询 | 前 10 域名 | 专门站 |
|------|------|:--:|
| `Noa and the Bandits' Den wiki` | dekudeals.com, itch.io, niklasnotes.com, forum.psnprofiles.com, questlog.app, igdb.com, xd.deals, steamdb.info, xmodhub.com | 0 |
| `Noa and the Bandits' Den guide` | dekudeals.com, igdb.com, xd.deals, xmodhub.com, steamdb.info, niklasnotes.com, gamefaqs.gamespot.com, itch.io | 0 |
| `Noa and the Bandits' Den codes` | igdb.com, dekudeals.com, questlog.app, gamefaqs.gamespot.com, datahumble.com, niklasnotes.com, xd.deals, zh.gamesensor.info, gamesensor.info, de.gamesensor.info | 0 |
| `Noa and the Bandits' Den 攻略` | igdb.com, questlog.app, dekudeals.com, niklasnotes.com, xd.deals, gamefaqs.gamespot.com, zh.gamesensor.info, datahumble.com, xmodhub.com, de.gamesensor.info | 0 |
| `Noa and the Bandits' Den wiki 中文` | niklasnotes.com, dekudeals.com, xmodhub.com, questlog.app, igdb.com, steamdb.info, xd.deals, gamefaqs.gamespot.com | 0 |
| `Noa and the Bandits' Den 攻略 ゲーム` | steamcommunity.com, questlog.app, igdb.com, xmodhub.com, dlsite.com, ku2nm.jugem.jp, pcgamedojo.xsrv.jp | 0 |

**SERP P = 0.0**。说明：结果几乎全是数据库/比价站，无任何专门攻略站。

### 2.6 #323 PIX Football Manager（[Steam 4195140](https://store.steampowered.com/app/4195140/)，EA 2026-11-05，19 条 84%）

| 查询 | 前 10 域名 | 专门站 |
|------|------|:--:|
| `PIX Football Manager wiki` | vandal.elespanol.com, weloveit.io, gamedata.wtf, mmo13.ru, steambase.io, gamebrain.co, questlog.app, steamdb.info, grouvee.com, store.steampowered.com | 0 |
| `PIX Football Manager guide` | insertcoins.press, fm-base.co.uk, lestrades.com, vzone.gg, weloveit.io, soccergaming.com, mmo13.ru, playnest.dev, store.steampowered.com, generationamiga.com | 0 |
| `PIX Football Manager codes` | insertcoins.press, fm-base.co.uk, vzone.gg, weloveit.io, soccergaming.com, lestrades.com, vandal.elespanol.com, mmo13.ru, store.steampowered.com, generationamiga.com | 0 |
| `PIX Football Manager 攻略` | steamdb.info, store.steampowered.com, gamedata.wtf, mygamingbacklog.com, soccergaming.com, weloveit.io, sohu.com, gamebrain.co | 0 |
| `PIX Football Manager wiki 中文` | keysforgames.ca, xmodhub.com, kalendarhrace.cz, weloveit.io, steamlease.cn, lestrades.com, mygamingbacklog.com, soccergaming.com, gamedata.wtf | 0 |
| `PIX Football Manager 攻略 ゲーム` | insertcoins.press, vzone.gg, store.steampowered.com, steamcommunity.com, weloveit.io, vandal.elespanol.com, mmo13.ru, soccergaming.com | 0 |

**SERP P = 0.0**。说明：fm-base.co.uk / vzone.gg / soccergaming 是 SEGA《Football Manager》社区，**不是本作**，按意图错位不计。

### 2.7 #324 Crystalyn（[Steam 4754460](https://store.steampowered.com/app/4754460/)，2026-11-06，18 条 100%）

| 查询 | 前 10 域名 | 专门站 |
|------|------|:--:|
| `Crystalyn game wiki` | mmo13.ru, crystal-project.fandom.com, gamewith.jp, shuri.gg, itch.io, steamlease.cn, weloveit.io, isitdoneyet.gg, store.steampowered.com, vorythic.com | 0 |
| `Crystalyn game guide` | vorythic.com, igdb.com, weloveit.io, gamebrain.co, store.steampowered.com, shuri.gg, playnest.dev, questlog.app, isitdoneyet.gg | 0 |
| `Crystalyn game codes` | gamebrain.co, playnest.dev, en.oicq88.com, shuri.gg, krystal.fandom.com, store.steampowered.com, more4kids.info, questlog.app | 0 |
| `Crystalyn 攻略` | store.steampowered.com, steamlease.cn, shuri.gg, rpgmn.com, gamebrain.co, playnest.dev, questlog.app, gamewith.jp | 0 |
| `Crystalyn wiki 中文` | krakenkeys.com, isitdoneyet.gg, igdb.com, gamebrain.co, shuri.gg, playnest.dev, weloveit.io, dekudeals.com, store.steampowered.com, gamescriptions.com | 0 |
| `Crystalyn 攻略 ゲーム` | apps.apple.com, store.steampowered.com, krystaradb.com, mwm.ai, shuri.gg, gamebrain.co, gamewith.jp | 0 |

**SERP P = 0.0**。**撞名**：crystal-project.fandom（Crystal Project）、krystal.fandom（Star Fox Krystal）、gamewith 的相关页均为他作，不计。

### 2.8 #325 Amber of The End（[Steam 3422590](https://store.steampowered.com/app/3422590/)，2026-11-05，15 条 100%）

| 查询 | 前 10 域名 | 专门站 |
|------|------|:--:|
| `Amber of The End wiki` | itch.io, 3dm.fhyx.hk, m.fhyx.hk, 10wan.fhyx.hk, mobygames.com, youyinli.com, igdb.com, the-backrooms-roblox-official.fandom.com, feedback.minecraft.net, archive.ambermd.org | 0 |
| `Amber of The End guide` | mobygames.com, feedback.minecraft.net, 3dm.fhyx.hk, youyinli.com, en.namu.wiki, 10wan.fhyx.hk, store.steampowered.com, m.fhyx.hk, rule-of-claw.fandom.com, endfield.wiki.gg | 0 |
| `Amber of The End codes` | itch.io, feedback.minecraft.net, youyinli.com, justadventure.com, store.steampowered.com, 3dm.fhyx.hk, mobygames.com, 10wan.fhyx.hk | 0 |
| `Amber of The End 攻略` | youyinli.com, coop.fhyx.hk, ali213.fhyx.hk, mobygames.com, wiki.biligame.com, skland.com, downloads.ctfassets.net, boh.huijiwiki.com, m.read.qq.com, wiki.lostsouls.org | 0 |
| `Amber of The End wiki 中文` | itch.io, feedback.minecraft.net, ku.gamersky.com, youyinli.com, store.steampowered.com, mobygames.com, 3dm.fhyx.hk, gamesindustrydb.com | 0 |
| `Amber of The End 攻略 ゲーム` | itch.io, youyinli.com, ku.gamersky.com, store.steampowered.com, ku2nm.jugem.jp, 3dm.fhyx.hk, 10wan.fhyx.hk | 0 |

**SERP P = 0.0**。**撞名污染严重**：endfield.wiki.gg（明日方舟终末地角色 Amber）、feedback.minecraft.net（Minecraft 琥珀）、boh.huijiwiki（其他游戏）均不计。Gamersky 只有游戏库页。

### §2 小结

| # | 游戏 | SERP P | 厚站 T | 薄站 t | 判定 |
|:--:|------|:--:|:--:|:--:|------|
| 318 | Saloon Simulator | 0.0 | 0 | 0 | 通过 |
| 319 | Cheater's Table | 0.0 | 0 | 0 | 通过 |
| 320 | TFC2 | 0.0 | 0 | 0 | 通过 |
| 321 | Realm of Advent | 0.0 | 0 | 0 | 通过 |
| 322 | Noa and the Bandits' Den | 0.0 | 0 | 0 | 通过 |
| 323 | PIX Football Manager | 0.0 | 0 | 0 | 通过 |
| 324 | Crystalyn | 0.0 | 0 | 0 | 通过 |
| 325 | Amber of The End | 0.0 | 0 | 0 | 通过 |

**8 个优先候选竞争硬否决 = 0**。其余 **17 个（#326–#342）SERP 未跑**，竞争留 phase B；仅各跑 1 条 `{Game} wiki` 抽查，**均未发现专属 wiki**（结果见 §4 证据列）。

---

## §3 域名实测（8 个优先候选 × 6 个候选域名）

方法：`dig @1.1.1.1` 取真实 IP + `curl --resolve` 直连（规避本机 DNS 污染），记录 HTTP 状态与 sitemap 条数。

| # | 游戏 | `{slug}.wiki` | `{slug}.wiki.gg` | `{slug}guide.com` | `{slug}wiki.com` | `{slug}.guide` | `{slug}game.com` | 探测 P |
|:--:|------|------|------|------|------|------|------|:--:|
| 318 | Saloon Simulator | NXDOMAIN | 401 未认领 | NXDOMAIN | NXDOMAIN | NXDOMAIN | NXDOMAIN | 0 |
| 319 | Cheater's Table | NXDOMAIN | 401 未认领 | NXDOMAIN | NXDOMAIN | NXDOMAIN | NXDOMAIN | 0 |
| 320 | TFC2 | NXDOMAIN | 401 未认领 | NXDOMAIN | NXDOMAIN | NXDOMAIN | NXDOMAIN | 0 |
| 321 | Realm of Advent | NXDOMAIN | 401 未认领 | NXDOMAIN | NXDOMAIN | NXDOMAIN | NXDOMAIN | 0 |
| 322 | Noa and the Bandits' Den | NXDOMAIN | 401 未认领 | NXDOMAIN | NXDOMAIN | NXDOMAIN | NXDOMAIN | 0 |
| 323 | PIX Football Manager | NXDOMAIN | 401 未认领 | NXDOMAIN | NXDOMAIN | NXDOMAIN | NXDOMAIN | 0 |
| 324 | Crystalyn | NXDOMAIN | 401 未认领 | NXDOMAIN | NXDOMAIN | NXDOMAIN | NXDOMAIN | 0 |
| 325 | Amber of The End | NXDOMAIN | 401 未认领 | NXDOMAIN | NXDOMAIN | NXDOMAIN | NXDOMAIN | 0 |

说明：
- `.wiki.gg` 返回 **401 / 5946 字节**是 wiki.gg 的「未创建 wiki」占位页，**不计为站**（Profile §竞争补测口径）。
- 其余 5 个后缀全部 NXDOMAIN（`dig @1.1.1.1` 与 `@8.8.8.8` 双查均无 A 记录）。
- **探测 P 与 SERP P 一致，均为 0**，竞争结论不需要覆盖修正。

---

## §4 机器可读采集清单（25 条）

格式：`slug | 官方写法 | genre | 复采日期 | 优先级 | 依据`。
复采日期按规则：已发售 → 发售日 + 7 天；未发售 → 上线日 + 7 天；算出的日期已过则今天 + 7（本轮无此情况）。

| # | slug | 官方写法 | genre | 复采 | 优先级 |
|:--:|------|------|------|:--:|:--:|
| 318 | saloonsimulator | Saloon Simulator | Simulation | 2026-11-13 | 高（882 条 89%，SERP P=0） |
| 319 | cheaterstable | Cheater's Table | Casual/Strategy | 2026-11-12 | 高（88 条 94%，SERP P=0；页数疑 <10） |
| 320 | tfc2 | TFC2: The Fertile Crescent 2 | Strategy/EA | 2026-11-13 | 高（45 条 84%，SERP P=0） |
| 321 | realmofadvent | Realm of Advent | Casual/Strategy | 2026-11-12 | 高（30 条 93%，SERP P=0） |
| 322 | noaandthebanditsden | Noa and the Bandits' Den | Indie/RPG | 2026-11-13 | 高（22 条 90%，SERP P=0；页数疑 <10） |
| 323 | pixfootballmanager | PIX Football Manager | Simulation/Sports/EA | 2026-11-12 | 高（19 条 84%，SERP P=0） |
| 324 | crystalyn | Crystalyn | Action/RPG | 2026-11-13 | 高（18 条 100%，SERP P=0） |
| 325 | amberoftheend | Amber of The End | Indie/RPG | 2026-11-12 | 高（15 条 100%，SERP P=0；撞名严重） |
| 326 | 20floorsdown | 20 Floors Down | Action/Adventure | 2026-11-13 | 中（0 评测，wiki 抽查无专属） |
| 327 | timberlinefactory | Timberline Factory | Simulation/EA | 2026-11-13 | 中（0 评测，新闻活跃） |
| 328 | crownsofmedievaleurope | Crowns of Medieval Europe | Strategy/EA | 2026-11-13 | 中（0 评测） |
| 329 | heroslayers | Hero Slayers | RPG/Strategy/EA | 2026-11-13 | 中（0 评测，撞名 Skul） |
| 330 | ragnarokroads | Ragnarok Roads | Strategy | 2026-11-13 | 中（0 评测） |
| 331 | grimoireofblanks | Grimoire of Blanks | Indie/Strategy | 2026-11-13 | 中（0 评测，机制新颖） |
| 332 | resonanceinitiative | The Resonance Initiative | Simulation/EA | 2026-11-13 | 中（0 评测，新闻活跃） |
| 333 | roguebraver | Rogue Braver | Indie/RPG | 2026-11-13 | 中（0 评测，日式命名） |
| 334 | italianstreetfoodsimulator | Italian Street Food Simulator | Casual/Simulation/EA | 2026-11-13 | 中（0 评测） |
| 335 | heavenbreak | HEAVENBREAK | Action | 2026-11-13 | 中（0 评测） |
| 336 | relictamemoriam | Relicta In Memoriam | Adventure/Indie/RPG | 2026-11-13 | 中（0 评测，撞名） |
| 337 | arcanewhispers | Arcane Whispers: The Last Stand | Action/Adventure | 2026-11-13 | 中（0 评测） |
| 338 | cinematheatertycoon | Cinema Theater Tycoon | Casual/Simulation/Strategy | 2026-11-15 | 低（未发售 11-08） |
| 339 | wildhive | Wild Hive | Casual/Simulation/Strategy | 2026-11-16 | 低（未发售 11-09；内容最富之一） |
| 340 | musicmanager | Music Manager | Indie/Simulation/Strategy | 2026-11-16 | 低（未发售 11-09） |
| 341 | onefenixdown | ONE FENIX DOWN | Adventure/Indie/RPG | 2026-11-16 | 低（未发售 11-09；内容最富） |
| 342 | voidreaver | Void Reaver | Action/RPG | 2026-11-18 | 低（未发售 11-11） |

**复采日期分布**：`2026-11-12` × 4（#319/321/323/325）；`2026-11-13` × 16（#318/320/322/324 + #326–337）；`2026-11-15` × 1（#338）；`2026-11-16` × 3（#339/340/341）；`2026-11-18` × 1（#342）。合计 25。

---

## §5 未做 / 交接

### 本轮未做（按任务边界）

| 未做项 | 原因 | 交给谁 |
|------|------|------|
| 四维评分 | 25 个候选全部无 `keyword-results/{slug}.md` | 候选分析员 phase B（采词后） |
| 关键词采集 | 分析员不采词 | 关键词研究员（按 §4 名单与日期） |
| Trends 四项记录 | 只对进评分的候选强制 | phase B |
| 成本/回本模型 | 依赖评分结果 | phase B |
| 17 个候选的 6 条 SERP | 本轮只跑 8 个优先候选；其余留 phase B | 候选分析员 phase B |
| commit | 任务明确 MUST NOT commit | 主 Agent |

### 交接

- **给主 Agent**：本报告 §4 的 25 条名单即采词入口；`复采 2026-11-12` 的 4 条最早到期，`check-stale-actions.mjs` 会按日期拉出。
- **给关键词研究员**：按 §4 slug 采词，产出 `keyword-results/{slug}.md`；两个页数疑不足的候选（#319、#322）优先核「可归因数 / 预估可建页数」。
- **给候选分析员（self, phase B）**：采词后对 #318–#325 先评分（竞争数据已齐，SERP P=0 + 探测 P=0）；#326–#342 需补 6 条 SERP。
- **风险提示**：
  1. #319、#322 预估可建页数 <10，很可能过不了需求门禁，采词后可能转 `放弃`。
  2. #325 Amber of The End 撞名污染最重（Arknights Endfield、Minecraft、ambermd），采词时锚定率需先核。
  3. #324 Crystalyn 与 Crystal Project / Star Fox Krystal 撞名，同上。
  4. 未发售 5 个（#338–#342）采词日期在发售日 + 7 天，避免 Suggest 收录滞后的假阴性。

---

## §6 结论表（25 条）

| # | 游戏 | 结论 | 复采 | 证据 |
|:--:|------|------|:--:|------|
| 318 | Saloon Simulator | ⏳ 需采集（硬门槛通过；无词库报告，未采词不评分） | 2026-11-13 | 6 条 SERP 0 专属站（gamerblurb 单篇 / ali213 聚合不计）+ 6 域名 NXDOMAIN（.wiki.gg 401）→ P=0 |
| 319 | Cheater's Table | ⏳ 需采集（硬门槛通过；无词库报告，未采词不评分） | 2026-11-12 | 6 条 SERP 0 专属站（katkat 单篇 / 浏览器版撞名不计）+ 6 域名 NXDOMAIN → P=0；页数疑 <10 |
| 320 | TFC2 | ⏳ 需采集（硬门槛通过；无词库报告，未采词不评分） | 2026-11-13 | 6 条 SERP 0 专属站（gamerbase 西班牙语单篇不计）+ 6 域名 NXDOMAIN → P=0 |
| 321 | Realm of Advent | ⏳ 需采集（硬门槛通过；无词库报告，未采词不评分） | 2026-11-12 | 6 条 SERP 0 专属站（教堂撞名 / B 站开发动态不计）+ 6 域名 NXDOMAIN → P=0 |
| 322 | Noa and the Bandits' Den | ⏳ 需采集（硬门槛通过；无词库报告，未采词不评分） | 2026-11-13 | 6 条 SERP 全为数据库/比价站，0 专属站 + 6 域名 NXDOMAIN → P=0；页数疑 <10 |
| 323 | PIX Football Manager | ⏳ 需采集（硬门槛通过；无词库报告，未采词不评分） | 2026-11-12 | 6 条 SERP 0 专属站（fm-base/vzone 属 SEGA FM，意图错位不计）+ 6 域名 NXDOMAIN → P=0 |
| 324 | Crystalyn | ⏳ 需采集（硬门槛通过；无词库报告，未采词不评分） | 2026-11-13 | 6 条 SERP 0 专属站（Crystal Project/Krystal 撞名不计）+ 6 域名 NXDOMAIN → P=0 |
| 325 | Amber of The End | ⏳ 需采集（硬门槛通过；无词库报告，未采词不评分） | 2026-11-12 | 6 条 SERP 0 专属站（Endfield/Minecraft 撞名不计）+ 6 域名 NXDOMAIN → P=0 |
| 326 | 20 Floors Down | ⏳ 需采集（硬门槛通过；无词库报告，未采词不评分） | 2026-11-13 | SERP 未跑（phase B）；`20 Floors Down wiki` 抽查无专属 wiki（indiedb/moddb/Steam/Gamersky） |
| 327 | Timberline Factory | ⏳ 需采集（硬门槛通过；无词库报告，未采词不评分） | 2026-11-13 | SERP 未跑（phase B）；wiki 抽查无专属（indiedb/moddb/Steam/TUXDB） |
| 328 | Crowns of Medieval Europe | ⏳ 需采集（硬门槛通过；无词库报告，未采词不评分） | 2026-11-13 | SERP 未跑（phase B）；wiki 抽查无专属（Steam/weloveit/TUXDB） |
| 329 | Hero Slayers | ⏳ 需采集（硬门槛通过；无词库报告，未采词不评分） | 2026-11-13 | SERP 未跑（phase B）；wiki 抽查无专属（Steam/namu/Simutrans 撞名） |
| 330 | Ragnarok Roads | ⏳ 需采集（硬门槛通过；无词库报告，未采词不评分） | 2026-11-13 | SERP 未跑（phase B）；wiki 抽查无专属（Steam/namu/Razer） |
| 331 | Grimoire of Blanks | ⏳ 需采集（硬门槛通过；无词库报告，未采词不评分） | 2026-11-13 | SERP 未跑（phase B）；wiki 抽查无专属（indiebunny/Steam/backloggd） |
| 332 | The Resonance Initiative | ⏳ 需采集（硬门槛通过；无词库报告，未采词不评分） | 2026-11-13 | SERP 未跑（phase B）；wiki 抽查无专属（Razer/Gamersky/playthisjrpg） |
| 333 | Rogue Braver | ⏳ 需采集（硬门槛通过；无词库报告，未采词不评分） | 2026-11-13 | SERP 未跑（phase B）；wiki 抽查无专属（IGDB/namu/Grouvee） |
| 334 | Italian Street Food Simulator | ⏳ 需采集（硬门槛通过；无词库报告，未采词不评分） | 2026-11-13 | SERP 未跑（phase B）；wiki 抽查无专属（Gamersky/SteamDB/GTaku） |
| 335 | HEAVENBREAK | ⏳ 需采集（硬门槛通过；无词库报告，未采词不评分） | 2026-11-13 | SERP 未跑（phase B）；wiki 抽查无专属（Steam/questlog/backloggd） |
| 336 | Relicta In Memoriam | ⏳ 需采集（硬门槛通过；无词库报告，未采词不评分） | 2026-11-13 | SERP 未跑（phase B）；wiki 抽查无专属（playbloo/Steam/shuri） |
| 337 | Arcane Whispers: The Last Stand | ⏳ 需采集（硬门槛通过；无词库报告，未采词不评分） | 2026-11-13 | SERP 未跑（phase B）；wiki 抽查无专属（gamespark/Steam/Gamersky） |
| 338 | Cinema Theater Tycoon | ⏳ 需采集（硬门槛通过；无词库报告，未采词不评分） | 2026-11-15 | 未发售（11-08）；wiki 抽查无专属（Wikidata/SteamDB/Grouvee/Gamersky） |
| 339 | Wild Hive | ⏳ 需采集（硬门槛通过；无词库报告，未采词不评分） | 2026-11-16 | 未发售（11-09）；wiki 抽查无专属（Steam/Metacritic/shuri） |
| 340 | Music Manager | ⏳ 需采集（硬门槛通过；无词库报告，未采词不评分） | 2026-11-16 | 未发售（11-09）；wiki 抽查无专属（Steam/Bounty Board/Deku Deals） |
| 341 | ONE FENIX DOWN | ⏳ 需采集（硬门槛通过；无词库报告，未采词不评分） | 2026-11-16 | 未发售（11-09）；wiki 抽查无专属（Steam/IndieDB/Kickstarter/Questlog） |
| 342 | Void Reaver | ⏳ 需采集（硬门槛通过；无词库报告，未采词不评分） | 2026-11-18 | 未发售（11-11）；wiki 抽查无专属（Steam/GOG/Epic/Entalto 官网） |

---

## §7 规则闭环建议

1. **`wiki.gg` 401 占位页需在脚本层固定判为「未认领」**：本轮 8 个候选的 `.wiki.gg` 全部 401 / 5946 字节，是 wiki.gg 的统一占位页。建议在 `docs/agents/23` 竞争补测口径里写明「HTTP 401 + 5946 字节 = 未创建」，避免下次误判为「不可读」反复重试。
2. **撞名污染应在采词前先记**：`Amber of The End`（Endfield/Minecraft/ambermd）、`Crystalyn`（Crystal Project/Krystal）、`Realm of Advent`（教堂）、`Cheater's Table`（浏览器小游戏）四个候选的 SERP 大量为撞名结果。建议关键词研究员采词时先跑裸词锚定率，低于 30% 按 Profile 异常处理规则先查别名，MUST NOT 直接判需求低。
3. **可建页数 <10 的候选应在 phase A 标出**：本轮 #319、#322 预估 5–8 页，明显低于门禁。建议在池内证据列加 `页数疑<10` 标记，采词时优先核内容量，避免白采一轮。
