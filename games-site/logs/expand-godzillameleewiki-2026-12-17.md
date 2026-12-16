# 扩充记录 — godzillameleewiki（2026-12-17）

> 任务编号：EXPAND-2026-12-17-godzillameleewiki
> 站点：`godzillameleewiki`（Godzilla: Destroy All Monsters Melee Remastered，怪兽格斗）
> 结果：built（新增 1 页）

## 1. 玩家反馈来源（URL + 抓取日期）

| 来源 | 层级 | URL | 抓取日期 | 关键内容 |
|------|------|-----|----------|----------|
| Steam 讨论区「FIX THE TANKS」 | Community | https://steamcommunity.com/app/4251460/discussions/0/563673525951528415/ | 2026-12-17（2026-11-14 发帖，13 回复） | OP 对比 GameCube 原版「they dont shoot the players this much」；回复称「a tank decided to blast you from off the screen while you're charging your ranged attack with their unlimited range ice laser」；多条回复要求 on/off 开关与「an aggression slider」，并建议加蓄力动画与预警提示；被问及 GameCube 旧秘籍时有人回复「No more cheat codes in the remaster bro」；一回复质疑军事是否更偏向玩家 |
| Steam 讨论区「military PMO」 | Community | https://steamcommunity.com/app/4251460/discussions/0/563674774514235882/ | 2026-12-17（2026-11-29 发帖，8 回复） | OP：freeze tanks「spam like every 30 seconds」、伤害过高（「ESPECIALLY THE MOTHERSHIP in adventure mode」）、要求关闭选项。回复：「they respawn really quickly and too close to the fighting」，摧毁它们「might actually be worse than not, because they respawn and then immediately fire」；Mothership 单位「purposely a bit stacked against you」、「The central towers are way worse than the rest of the alien military」；仇恨规则「The military targets whichever monster is causing the most collateral damage. If you can bait the opponent into throwing a building or directing their energy weapon into one, the military will go after them. Do note that throwing monsters into buildings counts as you destroying the building, at least as far as the military is concerned.」；另一回复：MKG 护盾「You can't even block them with MKG's shield and avoid being frozen, despite the fact it still heals him.」 |
| Steam 讨论区「make it a setting」 | Community | https://steamcommunity.com/app/4251460/discussions/0/563674159937367002/ | 2026-12-17（2026-11-21 发帖，2 回复） | OP 要求把 human intervention 做成设置，因为与朋友 PvP「really hard to fight with friends」；回复希望 maser tanks 更有交互或可关闭特定车辆；另一回复：「It's those damn ice tanks. Apparently they tend to hyper focus on whoever has been doing the most damage to the environment.」 |
| Steam 讨论区「Make Changes or Kill the Game」 | Community | https://steamcommunity.com/app/4251460/discussions/0/563676326119095700/ | 2026-12-17（2026-12-14 发帖，0 回复） | 玩家诉求列表含「Remove the military in Online Matches」（同帖另提举报/审核、抓技连发惩罚、角色调整等） |
| Godzilla Melee Remastered Wiki — How to Play | Community | https://godzilladestroyallmonsters.wiki/guides/how-to-play/ | 2026-12-17（页面标注 last updated 2026-08-30，预发布社区攻略） | 军队「targets whoever is winning」财产破坏竞赛；「Tanks, choppers, and maser cannons are not flavor. They interrupt combos.」；演示日常「make the military shoot the CPU instead of you」；建议留满蓄力光束给「a maser you need to delete」；「UFO or Vortaak gadgets can freeze a monster in place」，被锁时「mash your get-up plan instead of holding block」；「Stop leveling blocks if you are ahead」 |
| Steam 商店页（官方） | Official | https://store.steampowered.com/app/4251460/ | 2026-12-17（经 Steam appdetails API，cc=us，l=english） | about 原文：arena「are not just passive locations, and instead allow you to use the environment strategically in combat and even weaponize buildings and other landmarks.」features：「8 locations, including recreated real-world cities, Monster Island, and the Alien Mothership.」无 military / freeze tank / aggro / 关闭选项说明 |
| Steam 官方公告「Demo Available Now」（官方） | Official | https://steamcommunity.com/games/4251460/announcements/detail/713415392836452999 | 2026-12-17（2026-10-15 发布，经 Steam News API） | 「Then put the "demo" in demolition as you test out Destruction Mode, decimating the city to rack up the most points.」无 military / freeze tank 说明 |
| PlayStation Blog 官方 fighter guide | Official | https://blog.playstation.com/2026/11/02/godzilla-destroy-all-monsters-melee-remastered-fighter-guide/ | 2026-12-17（2026-11-02 发布） | Mecha-King Ghidorah 有「bionic enhancements, including a shield」且「relies on energy to maintain his best attacks including his shield」；Mechagodzilla 是「the alien Vortaak's heavily weaponised answer」；无人类军队 / freeze tank / aggro 描述 |
| Steam News API（app 4251460，count 20） | Official | https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=4251460&count=20 | 2026-12-17 | 共 7 条，官方公告仅 Demo 与 11/3、11/4 两条 hotfix（存档损坏/音频设备/VSync），均未提 military / freeze tanks |

搜索侧备注：Steam 讨论区搜索 `military` / `freeze` 共命中 6 / 3 帖（含上文 4 帖）；Steam 评测 API 本轮返回空/超时，未取到可引用评测样本；Atari 新闻稿 gamespress 链接本轮 curl/WebFetch 超时，未使用；未使用 Reddit。现有 11 篇攻略中，`combat-mechanics-guide` 的「Military Aggro」仅 3 句（军队针对破坏最高者、可重定向、maser 适合蓄力光束），`beginner-guide` / `faq-content` / `stages-guide` / `controls-guide` 各只有一句提及或未展开；**没有任何一篇专门讲 freeze tanks / 军用单位 / 仇恨转移 / 军事关闭选项**。

## 2. 所选问题

**「Godzilla Melee Remastered 的军用单位与 freeze tanks：为什么军队打我、哪些单位最烦、如何转移 aggro、能否关闭 military」**——这是 Steam 讨论区当前最集中、最具体且现有 11 篇未专门覆盖的玩家问题：4 个独立讨论帖（11-14「FIX THE TANKS」13 回复、11-29「military PMO」8 回复、11-21「make it a setting」2 回复、12-14「Make Changes or Kill the Game」）跨 11 月至 12 月持续出现；12-15 的锁定指南与 12-16 的在线多人指南分别写的是 lock-on 与在线联机，主题不重叠。官方页面不描述 military 机制，因此页面按「官方确认环境/毁灭模式 + 社区报告 military 细节」分层写，所有 military 细节均标 `[Community]`，关闭选项标 `[Unconfirmed]`。

## 3. 新页

- slug：`military-tanks-freeze-guide`
- 文件：`godzillameleewiki/content/guides/military-tanks-freeze-guide.md`
- title（54 字符）：`Godzilla Melee Remastered Military & Freeze Tank Guide`
- description（159 字符）：`How the military and freeze tanks work in Godzilla Melee Remastered: why they target you, how to redirect aggro, and what players report about countering them.`
- 字数：正文 1,430 词（去 frontmatter，按空白分词；`lint-guides` 的拉丁词口径 1,336 词）；首段 54 词；单 H1（模板由 title 渲染，正文无 `#`；线上 H1=1）
- 非文字元素（2 个）：
  1. 原创 SVG 流程图 `public/images/godzilla-military-aggro-loop.svg`（英文图内文字，五步 aggro 循环 + 底部来源注记，正文 `![alt](/images/godzilla-military-aggro-loop.svg)` 嵌入，带 alt 与图注，非游戏截图/非 AI 画面）
  2. 8 行数据表「Military Claims: Confirmed vs. Reported」（表头 + 分隔 + 8 行数据，4 列：Claim / Status / Source / What it means for you）
- related（块状数组，6 个）：combat-mechanics-guide / beginner-guide / stages-guide / controls-guide / online-multiplayer-guide / faq-content（6 个 slug 均存在）
- 正文内链 7 处 / 7 个不同落点：combat-mechanics-guide、controls-guide、stages-guide、online-multiplayer-guide、beginner-guide、faq-content、all-characters-guide（均存在）

## 4. 来源清单（页面 frontmatter `sources`，共 9 条：官方 3 / 社区 5 / 编辑 1）

- Official — Steam 商店页 `https://store.steampowered.com/app/4251460/`（2026-12-17 经 appdetails API cc=us 抓取）：8 locations 含 Alien Mothership；arena 可 weaponize buildings；无 military / freeze tank / aggro / 关闭选项描述。
- Official — Steam 公告「Demo Available Now」`https://steamcommunity.com/games/4251460/announcements/detail/713415392836452999`（2026-10-15 发布，2026-12-17 经 Steam News API 抓取）：Destruction Mode「decimating the city to rack up the most points」。
- Official — PlayStation Blog fighter guide `https://blog.playstation.com/2026/11/02/godzilla-destroy-all-monsters-melee-remastered-fighter-guide/`（2026-11-02 发布，2026-12-17 抓取）：Mecha-King Ghidorah 护盾依赖能量；Mechagodzilla 为 Vortaak 武器；无 military 描述。
- Community — Steam「FIX THE TANKS」`https://steamcommunity.com/app/4251460/discussions/0/563673525951528415/`（2026-11-14 发帖，2026-12-17 抓取）。
- Community — Steam「military PMO」`https://steamcommunity.com/app/4251460/discussions/0/563674774514235882/`（2026-11-29 发帖，2026-12-17 抓取）。
- Community — Steam「make it a setting」`https://steamcommunity.com/app/4251460/discussions/0/563674159937367002/`（2026-11-21 发帖，2026-12-17 抓取）。
- Community — Steam「Make Changes or Kill the Game」`https://steamcommunity.com/app/4251460/discussions/0/563676326119095700/`（2026-12-14 发帖，2026-12-17 抓取）。
- Community — Godzilla Melee Remastered Wiki How to Play `https://godzilladestroyallmonsters.wiki/guides/how-to-play/`（页面标注 last updated 2026-08-30，2026-12-17 抓取）。
- Editorial — 汇总、Confirmed vs. Reported 表、aggro 循环 SVG 与 checklist 为编辑整理；无官方伤害数值、重生计时、单位数量或未公布补丁断言。

**事实处理**：官方只确认「8 个地点含 Mothership」「建筑可武器化」「Destruction Mode 按城市破坏计分」「MKG 护盾依赖能量」；所有 military / freeze tank 行为（仇恨规则、freeze 效果、重生速度、护盾不挡 freeze、Mothership 更强、关不掉）均标 `[Community]` 并注明玩家印象不是测量值；「关闭 military 的开关」写为「截至 2026-12-17 无官方公告，[Unconfirmed]」；玩家引文逐条核对抓取到的帖子正文；未点名任何玩家 ID。

## 5. 验证结果

| 项 | 命令 | 结果 |
|----|------|------|
| 可扩校验 | `node scripts/expansion-targets.mjs --verify godzillameleewiki` | ✅ exit 0（PV30=1094 状态=加码） |
| 本地静态检查 | title 54 / description 159 / 正文 1,430 词（lint 口径 1,336）/ 首段 54 词 / related 块状数组 / 内链 7 处均存在 / SVG XML 合法 | ✅ 通过 |
| lint-guides | `node scripts/lint-guides.mjs godzillameleewiki --changed` | ✅ exit 0，0 ERROR / 4 WARN（`military-tanks-freeze-guide.md` 与存量 3 篇的「正文无 markdown H1」WARN，按本站模板 H1 由 title 渲染，属预期；线上 H1=1） |
| 模板残留 | `node scripts/check-site-residue.mjs godzillameleewiki` | ✅ exit 0，无残留 |
| seo-check（本地） | `node scripts/seo-check.mjs --site godzillameleewiki` | ✅ exit 0，ERROR 0 / WARN 1（存量 S-CANONICAL-STATIC） |
| 广告位（render） | `node scripts/check-ad-slots.mjs godzillameleewiki` | ✅ exit 0，通过 1/1 |
| 构建 | `cd godzillameleewiki && pnpm install && pnpm build` | ✅ exit 0，Compiled successfully，25/25 静态页，含 `/guides/military-tanks-freeze-guide` |
| 部署 | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" ./deploy-wiki-site.sh godzillameleewiki` | ✅ 成功（共三次，见 §7）：最终部署 `https://godzillameleewiki-bra1cjb8c-zhaoq0103s-projects.vercel.app`；HTTP 200；dashboard 已注册（脚本提示 `vercel inspect` 取不到 alias，生产域内容级验证已确认生效） |
| seo-check（线上） | `node scripts/seo-check.mjs --site godzillameleewiki --live --report logs/seo-fix-godzillameleewiki.md` | ✅ exit 0，ERROR 0 / WARN 9（均为存量 canonical / title·desc 长度 WARN）；报告已写入 `logs/seo-fix-godzillameleewiki.md` |
| 广告位（线上） | `node scripts/check-ad-slots.mjs godzillameleewiki --live` | ✅ exit 0，通过 1/1 |
| 线上验证（新页） | `dig @1.1.1.1 +short godzillameleewiki.vercel.app A` + `curl --resolve godzillameleewiki.vercel.app:443:64.29.17.131 https://godzillameleewiki.vercel.app/guides/military-tanks-freeze-guide` | ✅ HTTP 200（74,020 bytes）；`<title>` 含 `Godzilla Melee Remastered Military & Freeze Tank Guide`；meta description 命中；H1 计数 1；正文最新内容（`A reply in the November 29 thread calls them a nuisance`、`The central towers are way worse`、`A Practical Military Checklist` 等）命中；表格 9 个 `<tr>`；图片引用命中 |
| 线上验证（SVG） | 同上 `--resolve` 抓 `/images/godzilla-military-aggro-loop.svg` | ✅ HTTP 200，`content_type: image/svg+xml`（7,297 bytes） |
| sitemap | 生产域 `/sitemap.xml` | ✅ HTTP 200，20 条 URL（原 19 → 20），含 `<loc>https://godzillameleewiki.vercel.app/guides/military-tanks-freeze-guide</loc>` |
| QA quick | 本文件 §6 | ✅ PASS：无虚构、无残留、标注齐全、与现有页一致、内链/related 均存在、线上 200 |

## 6. QA quick 自检

- **模式**：quick（仅本轮新增 1 篇）
- **范围**：`godzillameleewiki/content/guides/military-tanks-freeze-guide.md` + `public/images/godzilla-military-aggro-loop.svg`
- **虚构检测**：所有游戏特有名词与主张均能回到 9 条 frontmatter 来源：官方 Steam 商店页（8 地点含 Mothership、建筑可武器化）、官方 Demo 公告（Destruction Mode）、官方 PS Blog（MKG 能量护盾、Mechagodzilla/Vortaak）、4 条 Steam 讨论区原帖与 1 条社区 wiki；引文逐条核对抓取到的帖子正文，未编造引文、日期或数值；玩家口中的「every 30 seconds」「unlimited range」明确写成玩家印象而非测量值；未声称官方未公布的 military 机制、伤害值、重生计时或补丁内容，相关项均标 `[Community]` / `[Unconfirmed]`；未点名任何被指控玩家。
- **一致性**：与 `combat-mechanics-guide`（军队针对破坏最高者、可重定向、Vortaak gadget freeze、get-up 快于 block）、`controls-guide`（get-up 输入）、`stages-guide`（Mothership 为 8 地点之一）、`faq-content`、`online-multiplayer-guide`（在线去除 military 为玩家请求）无冲突；未修改任何其他 guide。
- **残留**：`check-site-residue.mjs` exit 0；正文无其他游戏名、占位符或模板文案。
- **诚实标注**：military 细节标 `[Community]`；关闭选项标 `[Unconfirmed]`；官方源只用于其明确陈述的内容。
- **内部链接**：正文内链 7 处、7 个不同落点（均存在）；related 6 项均存在且为块状数组。
- **基建健康**：本地 seo-check exit 0（ERROR 0 / WARN 1，存量）；--live exit 0（ERROR 0 / WARN 9，存量）；check-ad-slots render/live 均 exit 0；build exit 0；deploy 成功；新页线上 HTTP 200、H1=1、title/description 命中；SVG 线上 200 image/svg+xml；sitemap 含新页（20 条）。
- **结论**：✅ PASS（0 阻断 / 0 新增 WARN；lint 的 4 条 H1 WARN 为本站模板口径已知项）

## 7. 备注 / 需主 Agent 或人工处理

- **部署过程**：按任务用 `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs"` 运行部署脚本；脚本提示 `vercel inspect` 3 次取不到生产别名（与 12-15 / 12-16 同），并提示 `rootDirectory PATCH 失败（token 过期？）— 忽略`，但生产域内容级验证已确认本次部署生效（新页 200 + H1=1 + 最新编辑文本命中 + SVG 200 + sitemap 20 条含新 slug）。首次部署 `godzillameleewiki-1lz61d16g-zhaoq0103s-projects.vercel.app` 后，QA 核对发现 3 处措辞需收紧（去掉无直接来源的「stationary」「do not block」表述、Mothership 主线归属改标 [Community]、引文首字母统一为 `The central towers...`）并改 1 处，二次部署为 `godzillameleewiki-kdim3866k-zhaoq0103s-projects.vercel.app`；随后再次核对发现「小坦克/直升机」的归因写成 thread author 而实为回复，修正后三次部署为 `godzillameleewiki-bra1cjb8c-zhaoq0103s-projects.vercel.app`；线上验证针对最终版本（HTTP 200、74,020 bytes、H1=1、最新句子命中、SVG 200、sitemap 20 条）。**未手工绕过部署脚本。**
- **lint-guides WARN**：部署第 0 步对 `military-tanks-freeze-guide.md` 与存量 `online-multiplayer-guide.md` / `stages-guide.md` / `tier-list-guide.md` 均报 `[h1] 正文没有 markdown H1`，按任务规范与本站既有格式（模板由 title 渲染 H1、正文不写 `#`）属预期、非阻断；线上 H1=1。
- **新增资源暂存**：按规则对 `godzillameleewiki/public/images/godzilla-military-aggro-loop.svg` 执行 `git add -f` 并确认 `git ls-files` 可见；新增攻略 `.md` 与记录文件保持未暂存，未做 git commit / git push（由主 Agent 统一提交）。
- **未触碰**：未编辑 `logs/expand-daily.json`、`lib/seo-config.ts`、`lib/adsterra-zones.ts`、`logs/qa-report.md`、`keyword-results/CANDIDATE-POOL.md` 或任何发现/选择/候选池文档；未修改站点其他页面或任何其他站点。`logs/deploy-log.jsonl` 由部署脚本自动追加；`logs/seo-fix-godzillameleewiki.md` 由 `--report` 生成（内容为 ERROR 0 / WARN 9）。未单独生成 `logs/qa-expand-godzillameleewiki-2026-12-17.md`；QA quick 结论已并入本记录 §6。
- **可留待后续**：Steam 评测 API 与 Atari 新闻稿（gamespress）本轮不可达，未用作来源；若主 Agent 需要更硬的官方口径，可在官方补丁发布后再复核「关闭 military」与 freeze tank 机制是否被官方文档化。
