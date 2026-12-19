# 扩充记录 — godzillameleewiki（2026-12-20）

> 任务编号：EXPAND-2026-12-20-godzillameleewiki
> 站点：`godzillameleewiki`（Godzilla: Destroy All Monsters Melee Remastered，怪兽格斗）
> 结果：built（新增 1 页）

## 1. 玩家反馈来源（URL + 抓取日期）

| 来源 | 层级 | URL | 抓取日期 | 关键内容 |
|------|------|-----|----------|----------|
| Steam 商店页（appdetails API） | Official | https://store.steampowered.com/app/4251460/ | 2026-12-20（cc=us, l=english） | categories 含 `Steam Achievements`；`achievements.total=39`，highlighted 10 个名称：Kaiju's First Adventure、Adventure Complete?、A Good Head for Research、RAAAAGE!!!、I Can Survive、Hidden Treasure、Total Rampaging Destruction、Vortaak Energy Hoarder、Don't Feel Bad...、Tank Smasher；商店不公布 39 个成就的条件 |
| Steam Web API `GetGlobalAchievementPercentagesForApp` | Official | https://api.steampowered.com/ISteamUserStats/GetGlobalAchievementPercentagesForApp/v0002/?gameid=4251460 | 2026-12-20 | 返回 39 条（内部名 ACH_B01…ACH_G03），全球解锁率 72.4%（最高）到 0.5%（最低）；不返回显示名或条件 |
| Steam 公告「Hotfix - 11/4/2026」 | Official | https://steamcommunity.com/games/4251460/announcements/detail/708913699377644294 | 2026-12-20（经 Steam News API） | 只修存档损坏锁角色名单与 Steam 音频输出设备错误；未提成就/奖杯 |
| Steam 公告「Hotfix - 11/3/2026」 | Official | https://steamcommunity.com/games/4251460/announcements/detail/708913061799398879 | 2026-12-20（经 Steam News API） | 只改 VSync 默认 On；未提成就/奖杯。News API 共 7 条，11/4 之后无更新的社区公告 |
| Steam 讨论区「How am I supposed to get the "Without a Scratch" Achievement?」 | Community | https://steamcommunity.com/app/4251460/discussions/0/563672611395118065/ | 2026-12-20（11-04 发帖，17 回复至 11-08） | OP 称军用单位持续造成「MILITARY ARE CONSTANTLY DEALING UBLOCKABLE DAMAGE TO ME」；回复称条件写的是 Adventure 或 Survival 比赛、只要满血获胜（不是全程不受伤）；打法：低血先用血包回满再补刀、Monster Island、MKG 挡光束回血、把对手扔向建筑转仇恨、别捡建筑；Orga 前+B 打 Rodan；有人报告满血胜利仍没跳 |
| Steam 讨论区「Without a scratch achievement not popping」 | Community | https://steamcommunity.com/app/4251460/discussions/0/565928216801416433/ | 2026-12-20（12-16 发帖，0 回复） | 多次无伤 Perfect 仍没解锁，OP 问「Is there something I'm missing or is it just bugged?」 |
| Steam 讨论区「Super Scales/Super Armor achievements not progressing」 | Community | https://steamcommunity.com/app/4251460/discussions/0/563673245657884186/ | 2026-12-20（11-12 发帖，5 回复至 12-02） | OP 卡在 15/25；回复：Godzilla Rage 上勾/尾/双拳砸头打 King Ghidorah（Super Scales）与 Kiryu（Super Armor），或 Destoroyah 抓投；OP 确认用这些招式解锁 Super Scales；12-02 回复称 Godzilla 解了 Kiryu、Kiryu 解了 Ghidorah |
| Steam 讨论区「Melee Mode not counting achievement progress?」 | Community | https://steamcommunity.com/app/4251460/discussions/1/563673525951584378/ | 2026-12-20（11-14 发帖，5 回复至 11-15） | OP 称 Worth the Wait / Finishing Move 进度条不走；回复：Steam 长目标计数可能延迟、光束要蓄满、Worth the Wait 在 Melee 对 3 个 CPU 有效、Finishing Move 要用该招击倒；OP 确认两个都跳了；另一 PS5 玩家称 Tank Smasher 卡 40% |
| Steam 讨论区「"Worth the wait" not counting?」 | Community | https://steamcommunity.com/app/4251460/discussions/0/563673525951699782/ | 2026-12-20（11-15 发帖，4 回复至 11-26） | 隐藏成就无可见计数；OP 编辑称已拿到、推测 custom matches 有计数；11-26 回复称满蓄力光束只记击倒分不记成就进度；OP 最后在 Adventure 里刷完 |
| Steam 讨论区「"The Alien Double" bugged」 | Community | https://steamcommunity.com/app/4251460/discussions/1/563673245658040336/ | 2026-12-20（11-13 发帖，2 回复至 12-17） | OP 卡 7/12；开发者 carfries（11-16）问设备与平台；12-17 OP 更新：「figured it out. i didn't realize i had to win matches with each of the listed characters. the wording of some of the achievements might have been a little too vague.」 |
| Steam 讨论区「Alien Double Research」 | Community | https://steamcommunity.com/app/4251460/discussions/1/563672718158873727/ | 2026-12-20（11-04 发帖，4 回复至 11-06） | OP 卡 7/12；回复称 Adventure 模式算、custom battles 似乎不算，且「only seemed to count classic Adventure Mode battles for progress but even that seemed inconsistent」；开发者 carfries（11-05）「We will get this looked into.」；玩家称 Gigan 刷到 6 后卡住，换 Megalon 完成 |
| Steam 讨论区「Stop Hitting Yourself trophy not progressing」 | Community | https://steamcommunity.com/app/4251460/discussions/1/563672718158979421/ | 2026-12-20（11-05 发帖，1 回复） | PS5 玩家称 Anguirus 招架奖杯卡 25%；开发者 carfries（11-06）「Thanks for letting us know! We'll take a look.」 |
| Steam 讨论区「Tanks Smasher - PS5」 | Community | https://steamcommunity.com/app/4251460/discussions/1/563673525951662371/ | 2026-12-20（11-15 发帖，2 回复至 11-18） | PS5 玩家称 Tank Smasher 奖杯卡 40%，已在多模式超过 2,000 分；开发者 carfries（11-16）「Thanks for letting us know, we will take a look.」；第二名 PS5 玩家称删档离线新档关同步仍卡 40% |
| Steam 讨论区「How to get hidden Treasure achievement?」 | Community | https://steamcommunity.com/app/4251460/discussions/0/563672718158980853/ | 2026-12-20（11-05 发帖，5 回复） | OP 拿到币却没解锁；回复问「Was it a red-and-white coin?」并建议 Monster Island Medium/Hard 打石塔（不是岩浆坑周围那些）；另一玩家称 Los Angeles 3 个 Easy bot 的 custom 拿到、疑在某栋楼废墟 |
| Steam 讨论区「trying to get all monsters play adventure mode achievement」 | Community | https://steamcommunity.com/app/4251460/discussions/0/563674774514078199/ | 2026-12-20（11-28 发帖，3 回复） | OP 称只记录了一个角色（已用 Godzilla 2000、Kiryu 通关），随后只回「i figured it out!」未说方法 |
| Steam 讨论区「do xp levels carry over into multiplayer?」 | Community | https://steamcommunity.com/app/4251460/discussions/0/563675149083414738/ | 2026-12-20（12-03 发帖，1 回复） | 回复「Multiplayer automatically uses lvl 10 monsters regardless of if you've progressed that far」 |
| Steam 讨论区「Leveling up」 | Community | https://steamcommunity.com/app/4251460/discussions/0/563673245657708091/ | 2026-12-20（11-11 发帖，1 回复） | 回复称 Destruction 模式光束刷经验快：「45-50k points per round with Godzilla」，建筑多的图经验更多 |
| Steam 讨论区「no xp」 | Community（含开发者回复） | https://steamcommunity.com/app/4251460/discussions/1/563673016381435718/ | 2026-12-20（11-09 发帖，1 回复） | OP 称 Destruction 显示有角色 XP/研究但没拿到角色 XP；开发者 Aleksandar（11-17）问平台、是否每次 Destruction 都发生 |
| Steam 讨论区「No longer progressing?」 | Community | https://steamcommunity.com/app/4251460/discussions/0/563672718159321642/ | 2026-12-20（11-07 发帖，0 回复） | 玩家称数小时后角色 XP 与研究进度条都不涨 |

搜索侧备注：本轮抓取 Steam General Discussions 24 页 + Bug Reports 10 页，解析 363 个唯一主题（2026-12-20），按 achievement/trophy/progress/tracking/counting/bugged/xp/level 过滤得到 16 个相关主题；其中成就/奖杯簇 15 个（含 17 回复、9 回复、5 回复、5 回复、4 回复等），时间从 11-04 覆盖到 12-17，3 个线程有开发者（carfries / Aleksandar）回复。`keyword-results/godzillamelee-gsc-gaps.md`（窗口 2026-11-21→12-18）「该新建」只有 3 条「biggest cities」观察项且判定「该写 0 条」，11 条属「只缺小节」应补在现有页（本轮任务禁止改其他页），因此本轮改从玩家反馈选题。另有音频/无声簇（约 9 个主题，最新 12-14/12-16，开发者 12-15 回复全屏 workaround、11-04 hotfix 修音频输出设备）本轮未选，留作后续候选。Steam 评测 API 本轮仍返回重定向到 Steam 首页（非 JSON），未使用；Steam 新版成就页（`steamcommunity.com/achievements/4251460`）为客户端渲染，未取到完整 39 个成就显示名/描述，仅使用官方 appdetails 的 39 总数 + 10 个 highlighted 名称与官方全球解锁率 API；第三方 trophy guide 未引用。

## 2. 所选问题

**「Godzilla Melee Remastered 的成就/奖杯怎么解锁、为什么卡住不跳：官方 39 个 Steam 成就与 10 个商店高亮名、Without a Scratch（满血获胜/军用伤害）、Super Scales 与 Super Armor（Rage 25 次 Super Knockdown）、Worth the Wait / Finishing Move（计数延迟/Melee 3 CPU）、The Alien Double（要赢每个列出的角色/Adventure vs custom）、Tank Smasher 与 Stop Hitting Yourself 的 PS5 追踪 bug、Hidden Treasure 红白币位置、XP/等级与多人规则」**——高频（15 个独立主题，含 17 回复与 9 回复长帖，最新 12-17）、具体（直接回答「为什么不跳 / 怎么解 / 开发者有没有回」），且现有 14 篇完全没有成就/奖杯专页：`faq-content` 仍写「trophy/achievement lists 无法验证，不给 checklist」，`beginner-guide` 只在 Super Knockdown 小节提 Super Scales/Super Armor 两条，`sightings-guide` 只在结尾提「gallery-related trophies exist」，`adventure-challenge-guide` 只顺带收 Kaiju Speed Run / Survival 线程。本页用官方商店 API + 官方全球成就统计 API 确认 39 个 Steam 成就，并把玩家报告的条件、修复与未解决 bug 按 `[Community]` / `[Unconfirmed]` 分层呈现，不编造完整名单。

## 3. 新页

- slug：`achievements-guide`
- 文件：`godzillameleewiki/content/guides/achievements-guide.md`
- title（59 字符）：`Godzilla Melee Remastered Achievements & Stuck Trophy Fixes`
- description（152 字符）：`Godzilla Melee Remastered achievements not unlocking? Why Without a Scratch, Tank Smasher, Super Scales and Worth the Wait get stuck, plus player fixes.`
- 字数：正文 1,489 词（去 frontmatter，按空白分词；`lint-guides` 拉丁词口径 1,387 词）；首段 54 词；单 H1（模板由 title 渲染，正文无 `#`；线上 H1=1）
- 非文字元素（2 个）：
  1. 原创 SVG 流程图 `public/images/godzilla-achievements-troubleshooting.svg`（1200×720，含 `<title>`/`<desc>`；英文图内文字：4 步排查流「看措辞 → 看模式与计数 → 看已知平台 bug → 提交报告」+ 底部官方事实条与标注说明；正文 `![alt](/images/godzilla-achievements-troubleshooting.svg)` 嵌入，带 alt 与图注；原创示意图、非游戏截图/非 AI 游戏画面）
  2. 8 行数据表「Achievement / trophy | What players report | What worked or status | Source thread」（4 列，8 行：Without a Scratch、Super Scales、Super Armor、The Alien Double、Worth the Wait / Finishing Move、Tank Smasher (PS5)、Hidden Treasure、Stop Hitting Yourself (PS5)）
- related（块状数组，6 个）：beginner-guide / military-tanks-freeze-guide / adventure-challenge-guide / sightings-guide / unlock-all-monsters-guide / combat-mechanics-guide（6 个 slug 均存在）
- 正文内链 9 处 / 7 个不同落点：military-tanks-freeze-guide、beginner-guide（2 处）、sightings-guide（2 处）、combat-mechanics-guide、adventure-challenge-guide、unlock-all-monsters-guide、faq-content（均存在）

## 4. 来源清单（页面 frontmatter `sources`，共 20 条：官方 4 / 社区 15 / 编辑 1）

- Official — Steam 商店页 `https://store.steampowered.com/app/4251460/`（2026-12-20 经 appdetails API cc=us l=english）：categories 含 `Steam Achievements`；`achievements.total=39`，highlighted 10 个名称（Kaiju's First Adventure、Adventure Complete?、A Good Head for Research、RAAAAGE!!!、I Can Survive、Hidden Treasure、Total Rampaging Destruction、Vortaak Energy Hoarder、Don't Feel Bad...、Tank Smasher）；未公布条件。
- Official — Steam Web API `GetGlobalAchievementPercentagesForApp` `https://api.steampowered.com/ISteamUserStats/GetGlobalAchievementPercentagesForApp/v0002/?gameid=4251460`（2026-12-20）：39 条内部键 ACH_*，解锁率 72.4% 最高、0.5% 最低，无显示名/条件。
- Official — Steam 公告「Hotfix - 11/4/2026」`https://steamcommunity.com/games/4251460/announcements/detail/708913699377644294`：存档损坏锁角色名单 + Steam 错误音频输出设备；未提成就/奖杯。
- Official — Steam 公告「Hotfix - 11/3/2026」`https://steamcommunity.com/games/4251460/announcements/detail/708913061799398879`：VSync 默认 On；未提成就/奖杯；News API 2026-12-20 无更晚社区公告。
- Community — Steam「How am I supposed to get the "Without a Scratch" Achievement?」`.../discussions/0/563672611395118065/`（11-04，17 回复至 11-08）：军用不可挡伤害抱怨、Adventure/Survival、满血获胜、血包/MKG 回血、Monster Island、转仇恨、Orga 打 Rodan、失败报告。
- Community — Steam「Without a scratch achievement not popping」`.../discussions/0/565928216801416433/`（12-16，0 回复）：多次无伤 Perfect 仍不跳。
- Community — Steam「Super Scales/Super Armor achievements not progressing」`.../discussions/0/563673245657884186/`（11-12，5 回复至 12-02）：卡 15/25、Godzilla Rage 招式 vs Ghidorah/Kiryu、Destoroyah 抓投、OP 确认、12-02 交叉解。
- Community — Steam「Melee Mode not counting achievement progress?」`.../discussions/1/563673525951584378/`（11-14，5 回复至 11-15）：Worth the Wait / Finishing Move 进度条、Steam 计数延迟、蓄满光束、Melee 3 CPU、OP 确认两个都跳、PS5 Tank Smasher 40%。
- Community — Steam「"Worth the wait" not counting?」`.../discussions/0/563673525951699782/`（11-15，4 回复至 11-26）：隐藏无计数、OP 已拿到、11-26 报告不追踪、Adventure 刷完。
- Community — Steam「"The Alien Double" bugged」`.../discussions/1/563673245658040336/`（11-13，2 回复至 12-17）：卡 7/12、carfries 问设备、12-17 OP 澄清要赢每个列出角色、措辞含糊。
- Community — Steam「Alien Double Research」`.../discussions/1/563672718158873727/`（11-04，4 回复至 11-06）：Adventure 算 custom 不算、carfries 称会查、Gigan 卡 6 换 Megalon。
- Community — Steam「Stop Hitting Yourself trophy not progressing」`.../discussions/1/563672718158979421/`（11-05，1 回复）：PS5 Anguirus 招架奖杯卡 25%、carfries 回复会看。
- Community — Steam「Tanks Smasher - PS5」`.../discussions/1/563673525951662371/`（11-15，2 回复至 11-18）：PS5 卡 40% 即使 2,000+ 分、carfries 回复、第二人删档离线仍卡。
- Community — Steam「How to get hidden Treasure achievement?」`.../discussions/0/563672718158980853/`（11-05，5 回复）：红白币、Monster Island Medium/Hard 石塔（非岩浆坑）、Los Angeles 3 Easy bots custom。
- Community — Steam「trying to get all monsters play adventure mode achievement」`.../discussions/0/563674774514078199/`（11-28，3 回复）：只记一个角色、随后「i figured it out!」无方法。
- Community — Steam「do xp levels carry over into multiplayer?」`.../discussions/0/563675149083414738/`（12-03，1 回复）：多人自动用 lvl 10。
- Community — Steam「Leveling up」`.../discussions/0/563673245657708091/`（11-12，1 回复）：Destruction 光束 45–50k/round、楼多经验多。
- Community — Steam「no xp」`.../discussions/1/563673016381435718/`（11-09，1 回复）：Destruction 不给角色 XP；开发者 Aleksandar 问平台与复现。
- Community — Steam「No longer progressing?」`.../discussions/0/563672718159321642/`（11-07，0 回复）：XP 与研究条都不动。
- Editorial — 汇总、排查流程、表格、检查清单、SVG 与建议为编辑整理；玩家条件与偏方标 `[Community]`，单帖/冲突/未解决追踪 bug 标 `[Unconfirmed]`，不把玩家报告写成官方。

**事实处理**：官方只确认「Steam 分类含 Steam Achievements」「成就总数 39」「商店高亮 10 个名称」「全球解锁率 39 条、0.5%–72.4%」「11/3 与 11/4 hotfix 内容」「News API 截至 12-20 无更晚社区公告」。所有成就条件（满血获胜、25 次 Rage Super Knockdown、Melee 3 CPU 计数、Alien Double 赢每个列出角色、红白币位置等）均来自 Steam 讨论区并标 `[Community]`；冲突报告（Without a Scratch 满血仍不跳、Worth the Wait 11-26 仍不追踪、PS5 追踪 bug）标 `[Unconfirmed]`；开发者回复（carfries、Aleksandar）作为含开发者回复的社区来源保留并写明。未点名任何玩家 ID；未编造引文、日期、回复数、数值或完整 39 成就清单（未取到的 29 个名称不写）。

## 5. 验证结果

| 项 | 命令 | 结果 |
|----|------|------|
| 可扩校验 | `node scripts/expansion-targets.mjs --verify godzillameleewiki` | ✅ exit 0（PV30=1125 状态=加码） |
| 本地静态检查 | title 59 / description 152 / 正文 1,489 词（lint 口径 1,387）/ 首段 54 词 / related 块状数组 6 项 / 内链 9 处 7 个落点均存在 / 1 张表 8 行 + SVG XML 合法 | ✅ 通过 |
| lint-guides | `node scripts/lint-guides.mjs godzillameleewiki --changed` | ✅ exit 0，0 ERROR / 3 WARN（`achievements-guide.md`、存量 `adventure-challenge-guide.md`、`beginner-guide.md` 的「正文无 markdown H1」WARN，按本站模板 H1 由 title 渲染、属预期；线上 H1=1） |
| 模板残留 | `node scripts/check-site-residue.mjs godzillameleewiki` | ✅ exit 0，无残留 |
| seo-check（本地） | `node scripts/seo-check.mjs --site godzillameleewiki` | ✅ exit 0，ERROR 0 / WARN 1（存量 S-CANONICAL-STATIC） |
| 广告位（render） | `node scripts/check-ad-slots.mjs godzillameleewiki` | ✅ exit 0，通过 1/1 |
| 构建 | `cd godzillameleewiki && pnpm install && pnpm build` | ✅ exit 0（pnpm Already up to date），Compiled successfully，28/28 静态页，含 `/guides/achievements-guide` |
| 部署（首次） | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" ./deploy-wiki-site.sh godzillameleewiki` | ✅ exit 0；新部署 `https://godzillameleewiki-oi6ee2hhg-zhaoq0103s-projects.vercel.app`；HTTP 200；dashboard 已注册（脚本提示 `vercel inspect` 3 次取不到 alias） |
| 部署（内容修正后重部署） | 同上（修正两处引文措辞后重建再部署） | ✅ exit 0；新部署 `https://godzillameleewiki-c9m64z7i7-zhaoq0103s-projects.vercel.app`；HTTP 200；dashboard 已注册（`vercel inspect` 3 次取不到 alias；`rootDirectory PATCH 失败（token 过期？）— 忽略`） |
| 线上验证（新页） | `dig @1.1.1.1 +short godzillameleewiki.vercel.app A`（64.29.17.195 / 216.198.79.195；重部署后 64.29.17.131）+ `curl --resolve godzillameleewiki.vercel.app:443:<IP> https://godzillameleewiki.vercel.app/guides/achievements-guide` | ✅ HTTP 200（82,741 bytes）；`<title>` 含 `Godzilla Melee Remastered Achievements &amp; Stuck Trophy Fixes`；meta description 命中（152 字符）；canonical 指向自身；H1 计数 1；正文关键内容命中（`Why Are My Godzilla Melee Remastered Achievements Not Unlocking?`、`39 achievements in total`、`Without a Scratch`、`Tank Smasher`、`Stop Hitting Yourself`、`The Alien Double`、`Worth the Wait`、`A Practical Achievement Checklist`、`godzilla-achievements-troubleshooting.svg`、修正后文本 `would take a look at both` 与 `military damage is called out`）；`container-` 2 个；Article JSON-LD 存在 |
| 线上验证（SVG） | 同上 `--resolve` 抓 `/images/godzilla-achievements-troubleshooting.svg` | ✅ HTTP 200，`content_type: image/svg+xml`（11,937 bytes），含 `<svg` |
| sitemap | 生产域 `/sitemap.xml` | ✅ HTTP 200，23 条 URL（原 22 → 23），含 `/guides/achievements-guide` |
| /guides 列表 | 生产域 `/guides` | ✅ HTTP 200，页面列出 `/guides/achievements-guide` |
| seo-check（线上） | `node scripts/seo-check.mjs --site godzillameleewiki --live --report logs/seo-fix-godzillameleewiki.md` | ✅ exit 0，ERROR 0 / WARN 9（存量 canonical / title·desc 长度 WARN：L-CANONICAL×4、L-TITLE-LEN×3（含新页渲染后 118 字符 title）、S-CANONICAL-STATIC×1、L-DESC-LEN×1）；报告已写入 `logs/seo-fix-godzillameleewiki.md` |
| 广告位（线上） | `node scripts/check-ad-slots.mjs godzillameleewiki --live` | ✅ exit 0，通过 1/1 |
| QA quick | 本文件 §6 | ✅ PASS：无虚构、无残留、标注齐全、与现有页一致、内链/related 均存在、线上 200 |

## 6. QA quick 自检

- **模式**：quick（仅本轮新增 1 篇）
- **范围**：`godzillameleewiki/content/guides/achievements-guide.md` + `public/images/godzilla-achievements-troubleshooting.svg`
- **虚构检测**：所有游戏特有名词与主张均能回到 20 条 frontmatter 来源——官方 Steam appdetails（39 个成就、10 个 highlighted 名称、Steam Achievements 分类）、官方 Steam 全球成就统计 API（39 条、0.5%–72.4%）、11/3 与 11/4 官方 hotfix，以及 15 个 Steam 讨论区线程正文；引文逐条核对抓取到的帖子正文（`MILITARY ARE CONSTANTLY DEALING UBLOCKABLE DAMAGE TO ME.`、`figured it out. i didn't realize i had to win matches with each of the listed characters...`、`specifies an Adventure or Survival match`、`only requires you win with full health, not that you never take damage.`、`i figured it out!`、`three shot rodan` 等），未编造引文、日期、评论数、回复数或开发者原话；未列未取到的 29 个成就名称/描述；玩家条件与偏方标 `[Community]`，单帖/冲突/未解决项标 `[Unconfirmed]`；未声称官方已修追踪 bug，明确写 11/3 与 11/4 hotfix 未提成就、截至 12-20 无更晚社区公告。
- **一致性**：与 `beginner-guide`（Super Scales/Super Armor 的 Rage + Super Knockdown 说明）一致并回链其详版；与 `military-tanks-freeze-guide`（军用仇恨/建筑/坦克）一致并回链；与 `sightings-guide`（Gallery Coins、红线提及成就存在）一致；与 `adventure-challenge-guide`（Kaiju Speed Run / Survival）一致，仅回链不重复；与 `faq-content`（旧文写「无法验证成就清单」——本页首次用官方 API 确认 39 总数与 10 个商店高亮名，未改 FAQ，留待主 Agent 决定是否回写）；未修改任何其他 guide。
- **残留**：`check-site-residue.mjs` exit 0；正文无其他游戏名、占位符或模板文案。
- **诚实标注**：官方 / 开发者回复所在社区帖 / 社区 / 编辑分层明确；冲突与未解决项标 `[Community]` / `[Unconfirmed]`；官方无说明处均标玩家报告。
- **内部链接**：正文内链 9 处、7 个不同落点（military-tanks-freeze-guide、beginner-guide×2、sightings-guide×2、combat-mechanics-guide、adventure-challenge-guide、unlock-all-monsters-guide、faq-content，均存在）；related 6 项均存在且为块状数组。
- **基建健康**：本地 seo-check exit 0（ERROR 0 / WARN 1，存量）；--live exit 0（ERROR 0 / WARN 9，存量+新页 title 渲染长度 WARN 属已知不处理项）；check-ad-slots render/live 均 exit 0；lint exit 0（3 WARN 为本站模板口径与存量已知项）；build exit 0（28/28）；deploy exit 0；新页线上 HTTP 200、H1=1、title/description 命中、`container-` 2 个；SVG 线上 200 image/svg+xml；sitemap 含新页（23 条）；/guides 列出新页。
- **结论**：✅ PASS（0 阻断 / 0 新增 ERROR；lint 3 条 WARN 为本站模板口径与存量已知项）

## 7. 备注 / 需主 Agent 或人工处理

- **部署过程**：按任务用 `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs"` 运行部署脚本，共部署两次（非失败重试：首次成功部署后自查发现两处引文措辞需精确化——把开发者对两帖的回复由直接引语改为转述、把表格里对军用伤害的引号改为描述——改完重建并重部署）。两次均 exit 0；脚本均提示 `vercel inspect` 3 次取不到生产别名，第二次还提示 `rootDirectory PATCH 失败（token 过期？）— 忽略`；生产域内容级验证已确认第二次部署生效（新页 HTTP 200 82,741 bytes + H1=1 + 本轮正文文本命中 + 修正后文本命中 + SVG 200 + sitemap 23 条含新 slug + /guides 列出新页）。新部署地址：首次 `https://godzillameleewiki-oi6ee2hhg-zhaoq0103s-projects.vercel.app`，最终 `https://godzillameleewiki-c9m64z7i7-zhaoq0103s-projects.vercel.app`。**未手工绕过部署脚本。**
- **lint-guides WARN**：部署第 0 步对本页 `achievements-guide.md` 与存量 `adventure-challenge-guide.md`、`beginner-guide.md` 报 `[h1] 正文没有 markdown H1`（本站模板由 title 渲染 H1、正文不写 `#`，属预期、非阻断；线上 H1=1）；后两篇是前两轮存量页，本轮未触碰。正文 1,489 词落在 800–1,500 区间内（lint 拉丁口径 1,387）。
- **新增资源暂存**：已对 `godzillameleewiki/public/images/godzilla-achievements-troubleshooting.svg` 执行 `git add -f`；新增攻略 `godzillameleewiki/content/guides/achievements-guide.md` 与本记录文件 `logs/expand-godzillameleewiki-2026-12-20.md` 按任务要求 `git add`；均未做 git commit / git push（由主 Agent 统一提交）。`logs/deploy-log.jsonl` 由部署脚本自动追加、`logs/seo-fix-godzillameleewiki.md` 由 `--report` 生成，未手动改；`logs/daily-scan-run-2026-12-20-0400.log` 为工作区已有未跟踪文件，与本轮无关，未触碰。
- **未触碰**：未编辑 `logs/expand-daily.json`、`lib/seo-config.ts`、`lib/adsterra-zones.ts`、`logs/qa-report.md`、`keyword-results/*`、`CANDIDATE-POOL.md` 或任何发现/选择/候选池文档；未修改站点其他页面或任何其他站点。
- **可留待后续**：①音频/无声簇（约 9 个 Steam 主题，10-15→12-16 活跃；开发者 carfries 12-15 回复「Playing the game in full screen may resolve the problem for now but we are working on resolving the issue」；11/4 hotfix 修 Steam 音频输出设备）是本轮第二强缺口，本轮未写，可作下一轮扩页候选；②Steam 新版成就页为客户端渲染，无法用公开 API 取得全部 39 个成就的显示名/描述，本页只写官方可确认的 39 总数 + 10 个 highlighted 名称；若主 Agent 能用浏览器抓全表，可考虑补「全部 39 成就清单」而不编造；③PS5/Xbox 奖杯清单未核验，页面明确写明只核了 Steam 数据；④`faq-content.md` 第 113–114 行仍写「trophy/achievement lists 无法验证，不给 checklist」，本轮未改其他页，主 Agent 可决定是否在下一次维护把该 FAQ 指向 `/guides/achievements-guide`；⑤截至 2026-12-20 未有任何官方成就追踪 bug 修复公告，若官方后续补丁修复 Tank Smasher / Stop Hitting Yourself / 计数延迟，须回写本页。
