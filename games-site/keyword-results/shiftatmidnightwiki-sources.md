# Shift At Midnight — 素材来源（每页 ≥2 源且 ≥1 官方）

> 原则见 `docs/STRATEGY-内容生产.md` 第三节：官方 = Steam 商店页 / 官方公告 / 开发商·发行商官网 / 官方视频；
> 竞对正文、搜索建议、聚合站转述**不作事实来源**；取不到就不写。
> 本文件按轮次追加。早期页面的来源写在各自 frontmatter 的 `sources:` 块内，未回填此文件。

---

## 2026-11-07 轮次 — `mods-guide`

**页面**：`shiftatmidnightwiki/content/guides/mods-guide.md`
**结论**：满足「≥2 独立来源且 ≥1 官方」——官方 2 条 + 社区 3 条 + 编辑整理 1 条。

### 抓取环境备忘（复现用）

- `api.steampowered.com/ISteamNews/GetNewsForApp` **正常**（HTTP 200，59,214 B，36 条公告）；本轮官方事实全部取自该端点。
- `store.steampowered.com` 的 HTML 页面与 `/api/appdetails` 本机**连续超时**（curl exit 28，0 B）；商店页事实改用 2026-11-06 轮次已抓取的正文与官方公告交叉，未凭记忆补写。
- `steamcommunity.com` 本机 DNS 解析到 `103.56.16.112`，`curl --resolve` 仍连接超时（exit 28）；WebFetch 返回 `ECONNREFUSED`。Steam 讨论区原文本轮未取到。
- `www.reddit.com` / `api.reddit.com` 返回登录墙/JS 壳（190 KB 无目标内容），`old.reddit.com` 返回 `Blocked`（1,522 B）；WebFetch 直接报「无法抓取」。Reddit 原文本轮未取到。
- `thunderstore.io`、`allthings.how`、`shiftatmidnightwiki.site` 经 WebFetch 成功，正文可读。

### 来源清单

| # | 来源 | 层级 | URL | 日期 | 关键内容 |
|---|---|---|---|---|---|
| O1 | Steam 公告「6 PLAYER LOBBIES + FIXES」（app 3722330） | Official | `https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json` | 2026-07-23 发布；2026-11-07 抓取 | 原文：「When creating a lobby, you can now select a max player count of 6 players.」并警告游戏「designed and has always been marketed around a maximum of 3 players」、超过 3 人「outside of the way the game is designed」「not recommended for your first playthrough」 |
| O2 | Steam 公告「Introducing the CRACK at Midnight Bundle」 | Official | 同上（ISteamNews 同一 feed） | 2026-10-26 发布；2026-11-07 抓取 | 官方描述「An online co-op detective horror for up to 3 players」；「randomly generated shifts」；「some are only pretending to be human」；失误后「board up, set traps, and hide」。本轮逐条检索 36 条公告的 `mod` / `workshop` / `modding`，**0 命中**，即官方未宣布模组支持或创意工坊 |
| C1 | The Shift At Midnight Mod Database（Thunderstore） | Community | `https://thunderstore.io/c/shift-at-midnight/` | 2026-11-07 抓取 | 页面显示 22 个包（列出 20 个）：BepInExPack IL2CPP、ShiftMorePlayers（「Raises the 3-player cap to 250; host-only on Steam, all players on Xbox」）、MoreShiftAtMidnightPlayers（「Raises lobby size up to 99, default 32; host-only installation」）、Overtime（「Late joining, up to 7 players...」）、Chatter、Beacon、PerPlayerVoiceVolume、LODSettings、ModSettingsMenu、NIGHTMARE Mode、CheatsForever 等 |
| C2 | How to Add More Players in Shift At Midnight With the ShiftMorePlayers Mod（AllThingsHow） | Community | `https://allthings.how/how-to-add-more-players-in-shift-at-midnight-with-the-shiftmoreplayers-mod/` | 2026-11-07 抓取 | 全文可读。默认 8 人、配置范围 2–250；仅房主需要装，原版客户端可加入；安装顺序：BepInEx 6 IL2CPP bleeding-edge 解压到 `ShiftAtMidnight.exe` 同级 → 启动一次 → `ShiftMorePlayers.dll` 放入 `BepInEx\plugins\` → 重启；配置路径 `BepInEx\config\com.tntcrafthim.shiftmoreplayers.cfg`；不缩放难度；超过约 10 人 spawn、剧情脚本与性能会崩 |
| C3 | Shift At Midnight Mods — Workshop, BepInEx & ShiftMorePlayers（shiftatmidnightwiki.site） | Community | `https://shiftatmidnightwiki.site/mods/` | 2026-11-07 抓取 | 全文可读。明言「There is no Steam Workshop and there are no official modding tools」；Unity IL2CPP 64-bit，「BepInExPack IL2CPP is the prerequisite — not the Mono build」；部分模组需 BepInEx 6 IL2CPP bleeding-edge；ShiftMorePlayers 默认 8、推荐 8、安全上限约 10、仅房主需要；「Patches break plugins」；成就兼容性未知；「Nothing is vetted」；PC 限定，主机玩家无法加入模组房 |
| E1 | 安装顺序、模组清单与风险清单 | Editorial | `https://shiftatmidnightwiki.vercel.app/guides/mods-guide` | 2026-11-07 | 安装顺序、模组短名单、人数建议、风险清单为上述来源的整理与建议，不是开发者声明 |

### 事实分级

- `[Official]`：官方设计上限 3 人；2026-07-23 起大厅可选至 6 人；36 条公告未宣布模组支持/创意工坊。
- `[Community]`：无 Steam Workshop；Thunderstore 22 个包；BepInEx IL2CPP；ShiftMorePlayers 默认 8 / 范围 2–250 / 仅房主；安全上限约 10；模组不缩放难度；PC 限定。
- `[Unconfirmed]`：模组是否影响成就；模组在公开大厅的封禁风险（无文档化封禁系统）。
- **未编造**：未虚构模组版本号、下载量、作者声明或补丁号；未把「页面没有 Workshop」写成「官方永久不会有 Workshop」。

### 采集限制（如实记录）

1. Reddit 与 Steam 讨论区原文本轮均未取到（详见上方环境备忘）。因此「玩家在高频问什么」只能由**多个独立社区 write-up 为同一问题单独成篇**来证明，未引用任何 Reddit/Steam 帖原文。
2. `store.steampowered.com` 本轮不可达，官方「3 人」表述取自 ISteamNews 返回的 2026-10-26 官方公告正文，而非商店页。
3. Thunderstore 页面显示「20 of 22」，故正文写「22 个包」而非逐个数尽；未把未列出的 2 个包写进表格。

---

## 2026-11-14 轮次 — `antler-men-forest-folk-guide`

**页面**：`shiftatmidnightwiki/content/guides/antler-men-forest-folk-guide.md`
**触发**：GSC 缺口词「antler guy / deer people / deer man / ritual in the woods」（合计曝光 77，均为「该新建的页」候选）+ Steam 讨论区实时反馈。
**结论**：满足「≥2 独立来源且 ≥1 官方」——官方 2 条 + 社区 4 条。但「doppelganger cult / 心形 token / harmless」只有 1 条社区来源，正文已单列为 Unconfirmed。

### 抓取环境备忘（复现用）

- `store.steampowered.com/api/appdetails` 本轮经 `rtk proxy curl` **正常**（HTTP 200，25,988 B）；官方商店描述取自该端点。
- `api.steampowered.com/ISteamNews/GetNewsForApp` **正常**（HTTP 200，59,214 B，36 条公告）。
- `steamcommunity.com` 本轮**可达**（与 2026-11-07 记录不同）：`discussions/`、`discussions/0/738187822665620993/` 经 WebFetch 与 `rtk proxy curl` 均取到正文，帖子原文可读。
- `www.reddit.com` 本轮**不可达**（WebFetch 返回「Claude Code is unable to fetch from www.reddit.com」）；`site:reddit.com "Shift at Midnight"` 无结果。Reddit 原文本轮未取到，未引用任何 Reddit 帖。
- `deltiasgaming.com` 直连返回 403（WebFetch），正文经搜索引擎索引读取；`r.jina.ai` 代理超时。该来源的细节按「单一社区来源」处理。

### 来源清单

| # | 来源 | 层级 | URL | 日期 | 关键内容 |
|---|---|---|---|---|---|
| O1 | Steam 商店页 — Shift At Midnight（app 3722330） | Official | `https://store.steampowered.com/app/3722330/Shift_At_Midnight/` | 2026-11-14 抓取（appdetails HTTP 200） | 官方描述：「some are not human and are in fact doppelgangers」；「Execute on site if you think they are not human」；漏放的 doppelganger 当晚返回为怪物；3 人 co-op；随机生成班次；2026-07-22 发售，Bun Muen / Kwalee。**未提及 antler men / Forest Folk / cult / ritual** |
| O2 | Steam 公告「BALANCING + BUG FIXES」 | Official | `https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json` | 2026-07-29 发布；2026-11-14 抓取 | 官方原文确认森林是真实地点：「In ENDLESS MODE / POST-STORY MODE, monsters called "Rakes" will slowly emerge from the forest.」36 条公告逐条检索 antler/forest folk/cult/ritual，除 forest 外 0 命中 |
| C1 | Steam 讨论区「Forest Folk (Guilt/Horned people)」 | Community | `https://steamcommunity.com/app/3722330/discussions/0/738187822665620993/` | 2026-11-14 实时抓取 | 主题帖标题即玩家用语「Forest Folk」「Horned people」。回帖：「you can shoot em when they come to the shop to buy something and thatll count as a doppleganger kill but if you accept transaction you get some tokens but the entitiy will come cuz they dont count as humans」；另有回帖提议「skinny screaching ones」。该帖同时是「希望增加 Forest Folk 内容」的建议帖，具体 token/Entity 序列按玩家自述处理 |
| C2 | Deltias Gaming — Complete Story and Endings Explained | Community（单一来源） | `https://deltiasgaming.com/shift-at-midnight-complete-story-and-endings-explained/` | 2026-11-14 经搜索索引读取（直连 403） | Night 1「a skinless, grinning figure with antlers」从林中注视，后用 tokens 摆成心形打招呼；Night 10「doppelganger cult」，描述为 harmless、只想帮忙完成 ritual。**cult / ritual / 心形 token 仅此一源，未获他源印证** |
| C3 | igra4.ru — 完整流程攻略 | Community | `https://igra4.ru/polnoe-prohojdenie-shift-at-midnight-gaid-po-igre/` | 2026-11-14 抓取 | Night 10：来电要你去森林；到点后「take a bucket, collect liquid, then pour it into the grave」；完成后回店处理 entity。其 Night 1 描述为路上汽车与怪物，未提林中鹿角人影 |
| C4 | shiftatmidnight.co — Night 10 Stuck | Community | `https://shiftatmidnight.co/guides/night-10-stuck/` | 2026-11-14 抓取 | 转述 Steam 讨论：复用同一 bucket、从两个 forest barrels 续装，「no two extra buckets」；填充源被描述为 glowing barrels 或 yellow liquid；提桶会掉血、放下测试可能消失。明确标注为玩家自述、非官方指令 |
| C5 | tposegaming — 指南 | Community | `https://tposegaming.com/shift-at-midnight-missing-dog/` | 2026-11-14 抓取 | 提到「the antler men in the forest」（作为粉丝理论线索）；配套指南确认 token 经济：token 为店内散落硬币，赌博转盘使用 token，5 枚一次；奖励含帽子，已拥有帽子时返还 5 枚 token |

### 事实分级

- `[Official]`：doppelganger 伪装顾客；非人应就地处理；漏放者当晚返回为怪物；森林是真实地点，Endless/后日谈有 Rakes 从林中出现；3 人 co-op；2026-07-22 发售。
- `[Community]`：玩家称鹿角/有角的人为 Forest Folk / antler men；有角者到店可被射击并计为 doppelganger kill；接受交易给 token 但引来 Entity；Night 10 森林 bucket→液体→grave→回店处理 entity；无额外 bucket，复用并从两个 forest barrels 续装；token 为真实货币（5 枚一次转盘）。
- `[Unconfirmed]`：鹿角者是「doppelganger cult」且 harmless、只想完成 ritual（单一来源）；心形 token 是机制（单一来源）；击杀有角者会召唤「skinny screeching ones」（回帖推测）；有角者付 token 的具体机制。
- **未编造**：未虚构官方未公布的实体名、数值、日期或引文；未把单一来源的 cult/ritual 写成既定事实；未引用任何 Reddit 帖。

### 采集限制（如实记录）

1. Reddit 本轮不可达，玩家反馈全部来自 Steam 讨论区（可读）与社区 write-up；未引用 Reddit 原文。
2. 核心实体「Forest Folk / antler men」在官方材料中**没有名字**，商店页与 36 条公告均未提及；官方只能支撑「森林真实存在」「doppelganger 规则」这两层框架。
3. cult / 心形 token 只有 Deltias 一源，正文已逐处标为 Unconfirmed，未扩写为攻略步骤。
