# 旧站维护补页执行结果 2026-12-16

队列：`logs/maintenance/2026-12-16/queue.json`（162 条，12 站，PV>100 且状态=加码/维持）

## 已处理（5 个页面级事项，去重后覆盖 8 条同义/同意图行）

| 站点 | 关键词（代表） | 动作 | 目标页 / 线上 URL | 补充内容 | 非文字元素 |
|---|---|---|---|---|---|
| groundbranchwiki | ground branch console commands（55 曝光，pos 7.27，score 68） | add-section（队列 targetPage 判到 game-modes 是 token 误匹配，实际归入 settings-controls） | `/guides/groundbranch-settings-controls` | 新增 H2「Console Commands: Opening the Developer Console」：控制台开启方式（Tilde `~` / NumPad `*` / `^` `§` / `` ` `` `\` / 自定义 `+ConsoleKeys=F5` 与 `DefaultInput.ini` 路径）、Bot 指令（addbots / removebots / killbots / freezebots / unfreezebots + team ID 0/1/255 + 官方示例）、Admin 指令表（admin setup / admin / kick / ban / unban / say / motd / changemap / nextmap / resurrect / resurrectnear / restartserver）、无 RCON、editmission 历史备注；明确标注 2020–2021 构建说明、1.0 未重述处为 [Unconfirmed] | 两张表：控制台键位表 5 行 + Admin 指令表 8 行；另 Bot 指令表 5 行 |
| casualtiesunknownwiki | casualties unknown npcs（23 曝光，pos 7.74，score 40）+ casualties unknown personajes（22 曝光，score 39） | new-page | `/guides/npcs-and-traders-guide` | 新页（lint 通过，seo-check 词数达标）：唯一 NPC = 层 1–8 救生舱里的 survivor trader；三类 Experiment/Milky/Dune 血量/拥抱门槛/库存差异；各预设刷出率与库存倍率；以物易物 60 价值上限、三档库存表（×0.7/+7、×1/+4、×1.5/0）、声望价格倍率表（0→×2.003、100→×1.0、200→×0.501）、声望初始公式与 Haggle/Hug/Threaten/Rest/Move/Friendly Bite 规则、敌对化与击杀后果、6 条实用建议、4 条 NPC FAQ；官方 1.0/1.0.1/1.0.2 补丁提及 trader 佐证 | 四张结构化表（3 行类型表、6 行预设表、3 档库存表、5 行价格倍率表） |
| restorywiki | restory robot rerun（33 曝光，pos 7.42，score 58） | add-section | `/guides/assembly-competitions-guide` | 新增 H2「Robby the Robot Dog and Rerunning Competitions」：Robby 机器狗与竞赛许可证（25 部件 + 10 螺丝、参赛费 ¥2,830 / 奖励 ¥9,500 / 初始最佳 03:51，标社区来源）；能否重跑比赛（官方 1.0.035「reopen a completed competition」+ 社区练习仍可拿奖但不推进锦标赛、四阶段由剧情触发、无下一阶段时检查清单）；机器狗盒子消失的社区个案与手动多存档建议（官方 1.0.013r 新增 5 存档位）；frontmatter 补齐 sources 与 keywords | 新增 6 行重跑行为表 + 页面原有表 |
| laceysflashgameswiki | how to play lacey games on mobile / for free / on mac（3 条 autocomplete，score 50） | add-section | `/guides/faq` | 新增 H2「How can I play Lacey's Flash Games on mobile, Mac, or for free?」：6 行平台/途径表（Windows、SteamOS/Linux、macOS 未上架、Android/iOS 未上架、免费仅 demo、第三方网页/镜像非官方）；分 mobile / Mac / free 三段解释，警告 APK 与网页镜像不是 Steam 版本；引用 Steam 商店与 demo 页 2026-12-16 复查结果 | 6 行平台对照表 |
| dragonswordwiki | dragonsword: awakening team builder（18 曝光，pos 4.94，score 33） | add-section | `/guides/team-compositions` | 新增 H2「Is There a DragonSword: Awakening Team Builder?」：无官方 Hound13 组队工具；介绍两个社区工具（dragonswordawakening.wiki/tools/team-builder：3 英雄状态异常覆盖分析、缺 Stun/Bleed 提示、19 名首发英雄、localStorage；dragonswordawakening.com Team Combo Simulator：3-hero synergy canvas，均非官方关联）；5 条把 builder 当检查表的用法与站内规则对照；frontmatter 补 sources/keywords | 新表 2 行（页面原有 boss 弱点、英雄 kit、推荐阵容等多张 ≥5 行表，满足非文字要求） |

## 跳过（本轮 14 组 154 行，已写进 `skips.json`）

- voidbreakerwiki 19 行：greed test / scream trigger 无来源；multiplayer、mods、chaos fragments、entity rifle、trophy guide、tips 均已被现有页覆盖；xeno crisis / rooms on one breaker 错配；additional execution 无可靠来源（疑 Mod Maxxing 误写）。
- shiftatmidnightwiki 41 行：tv tropes 无词条；人名/角色名查询均已在 all-doppelgangers-list 与 new-customers-guide 覆盖；deer man / norbert / bad ending / stocking shelf / dentist / controller 等均有专页或章节；final warning / net monk 低置信留待复核。
- casualtiesunknownwiki 9 行：multiplayer 系列已被 multiplayer-and-coop-guide 全页覆盖（队列 targetPage 误判）；chest drain / cpr / ringer's solution 已在 medical-and-injury-guide / beginner-guide。
- groundbranchwiki 7 行：maps list / map editor / map size / console version 均有现有页覆盖或无数值；grounded 与 vs operator 错配。
- restorywiki 24 行：hltb / playtime 已由 game-length-guide + faq-content 覆盖；how long to complete/finish 系列为其他游戏/生活词噪音。
- laceysflashgameswiki 5 行：maisie's magic potions / lacey's slacking 已有独立 H3 小节；lacey chabert 同名搜索；how to play tv game 低置信。
- cpm2wiki 17 行：drag race rewards 与全部 coin/money 查询均被 cpm2-coins-money-guide 覆盖；cpm 20cv 错配；coin car list 官方无表。
- ironnestwiki 11 行：scout plane vs star shell（昨日已补）、triangulate / medals / tutorial / second mission / liberation / size 均有现有页覆盖；dry shell beans / hornet's nest 错配；playtest 低置信。
- blinddescentwiki 5 行、phantomtowerwiki 7 行：全部为医学/其他游戏错配噪音。
- zombieassaultresurgencewiki 5 行：SAS 4 是前作 SAS: Zombie Assault 4（另一 appid），本站已声明旧作数值不适用。
- dragonswordwiki 4 行：best team comps 已覆盖；sotn 错配；Charlotte 完整 kit 官方未公布，不编。

## 验证证据

- `lint-guides.mjs <site> --changed`：5 站 0 ERROR（groundbranch 1 条 length WARN / restory 1 条既有 H1 WARN / dragonsword 3 条既有 WARN；新页 casualties 0 WARN）
- `seo-check.mjs --site <site> --live --report logs/seo-fix-<site>.md`：5 站 exit 0，ERROR 0（casualties 新页补到 description 157 字符、词数过线，本地 WARN 从 13 降至 11，均为既有 canonical/静态页描述 WARN）
- `check-ad-slots.mjs <site> --live`：5 站 exit 0
- `pnpm build`：5 站 exit 0（restorywiki / dragonswordwiki 先 `pnpm install`，因 ignored build scripts 返回 1 但 node_modules 已就位，随后 build 成功）
- 部署：5 站 `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" ./deploy-wiki-site.sh <site>` exit 0，均写入 `logs/deploy-log.jsonl`
- 线上复验（`dig +short @1.1.1.1` + `curl --resolve`）：
  - groundbranch `/guides/groundbranch-settings-controls` HTTP 200、H1=1、命中 Console Commands ×4；sitemap 含 slug
  - casualties `/guides/npcs-and-traders-guide` HTTP 200、H1=1、命中 Survivors, Traders and Reputation ×12；sitemap 含 npcs-and-traders-guide
  - restory `/guides/assembly-competitions-guide` HTTP 200、H1=1、命中 Rerunning Competitions ×4；sitemap 含 slug
  - laceys `/guides/faq` HTTP 200、H1=1、命中 on mobile, Mac, or for free ×4；sitemap 含 faq
  - dragonsword `/guides/team-compositions` HTTP 200、H1=1、命中 DragonSword: Awakening Team Builder ×4；sitemap 含 slug
- 未新增/删除既有 URL（仅新增 `/guides/npcs-and-traders-guide`），无 301 需求。

## 剩余队列

162 条未删行；5 个页面级事项覆盖 8 条，154 条已在 `skips.json` 记录跳过理由，队列文件保留原样，剩 154 条未处理。

## 备注

- 队列 targetPage 仍有 token 误匹配：`ground branch console commands` 判到 game-modes（因页面含 console version 字样），实际应进 settings-controls；`casualty unknown multiplayer` 判到 console-commands-and-cheats，实际已有 multiplayer 专页。
- 工作区另有 180 个 `keyword-results/*-gsc-gaps.md` / `*-weak-pages.md` 的既有未提交改动（非本维护轮产生），本轮只提交本维护相关文件，未触碰这些改动。
- 未改 `lib/seo-config.ts` / `lib/adsterra-zones.ts`，未新建站点。
