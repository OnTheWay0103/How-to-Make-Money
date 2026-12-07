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

---

## 2026-11-15 轮次 — `serve-doppelgangers-money-guide`

**页面**：`shiftatmidnightwiki/content/guides/serve-doppelgangers-money-guide.md`
**触发**：Steam 讨论区/评测中反复出现的「doppelganger 到底付不付钱、要不要为了钱放走」问题；现有 `money-guide` 全文 **0 处**提 doppelganger，属真空缺口。
**结论**：满足「≥2 独立来源且 ≥1 官方」——官方 2 条（商店页 + 开发者论坛回复）+ 社区 7 条。

### 抓取环境备忘（复现用）

- `store.steampowered.com/api/appdetails` 本轮经 `rtk proxy curl` **正常**（HTTP 200，25,988 B）；官方商店描述取自该端点。
- `api.steampowered.com/ISteamNews/GetNewsForApp` 本轮**不可达**（HTTP 000 / 超时），未引用任何公告正文；官方层只用了商店页与开发者论坛回复。
- `steamcommunity.com` 本轮**可达**：`discussions/0/*` 与 `reviews/` 经 WebFetch 均取到正文，帖子与评测原文可读。
- `www.reddit.com` 本轮**不可达**（WebSearch `site:reddit.com` 无结果）；未引用任何 Reddit 帖。
- Google Suggest 经 WebFetch 读取（`suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us`），用于确认 `shift at midnight doppelganger money` 一类查询存在，不作事实来源。
- Steam 讨论区时间戳**不带年份**；按发售日 2026-07-22 判断，2026-07/08 的帖子属正式版窗口，2025 年的帖子属 demo 期，正文已分别标注。

### 来源清单

| # | 来源 | 层级 | URL | 日期 | 关键内容 |
|---|---|---|---|---|---|
| O1 | Steam 商店页 — Shift At Midnight（app 3722330） | Official | `https://store.steampowered.com/app/3722330/Shift_At_Midnight/` | 2026-11-15 抓取（appdetails HTTP 200） | 「some are not human and are in fact doppelgangers」；「miss one and they will return later that shift to try and kill you and your friends」；「Execute on site if you think they are not human」；「Make sure they are human before you let them leave」。**未提 doppelganger 是否付钱、付多少、是否值得放行** |
| O2 | Steam 讨论区「two things wrong」开发者回复 | Official（开发者本人，demo 期） | `https://steamcommunity.com/app/3722330/discussions/0/600785168536468696/?l=english` | 原帖 2025-07-26；开发者回复 2025-08-11；2026-11-15 抓取 | 开发者原文：「Counterfeit money is money that doppelgangers give you.」加入该机制是为「discourage players from transacting with doppelgangers just for the money」；「Counterfeit money is removed in the upcoming steam demo anyway.」**属 demo 期历史，不代表正式版现状** |
| C1 | Steam 讨论区「Do you get more money if you serve doppelgangers?」 | Community | `https://steamcommunity.com/app/3722330/discussions/0/581677784229761887/` | 2026-07-25；2026-11-15 抓取 | Axo：「yes you do, they still pay for groceries and you dont lose anything for serving them, just a harder night fight.」 |
| C2 | Steam 讨论区「Doppelgangers give real money in the full release guys!」 | Community | `https://steamcommunity.com/app/3722330/discussions/0/582804934666314260/` | 2026-08-08~09；2026-11-15 抓取 | 原帖：「Be sure to take their cash before *ahem* Disposing of them.」回帖：买完再杀「counts as you still letting them go」 |
| C3 | Steam 讨论区「So what's the play for the true ending here?」 | Community | `https://steamcommunity.com/app/3722330/discussions/0/418424007826808870/` | 2026-08-15~27；2026-11-15 抓取 | Basharria：「There is no point to killing doppelgangers. Ring them all up, it gets you more money.」另有回帖称靠 back-room wheel 也能凑够 $250（少数派） |
| C4 | Steam 讨论区「winnable by playing perfectly?」 | Community | `https://steamcommunity.com/app/3722330/discussions/0/582806239606543518/` | 2026-08-22~24；2026-11-15 抓取 | 「ringing up every single doppelganger」；「tons of money」；先结账再击杀可拿 clean-up bonus / 用垃圾袋 |
| C5 | Steam 讨论区「Devs, please do something about this」 | Community | `https://steamcommunity.com/app/3722330/discussions/0/581677493394887340/` | 2026-07-24~26；2026-11-15 抓取 | Toby：「You need to check out doppelgangers to make good money. You can still shoot them after getting their money.」并称会避免依赖转盘 RNG；另一回帖认为这违背设计意图、可能是疏漏 |
| C6 | Steam 讨论区「I like the gameplay aspect of the true ending.」 | Community | `https://steamcommunity.com/app/3722330/discussions/0/581677784229809238/` | 2026-07-25~26；2026-11-15 抓取 | 冲突证据：DEVICE_EMPLOYEE 称「Doppelgangers don't give you any actual money for their transactions」，DuckieMcduck 回「100% wrong」；后者另称某次付费的「pothead」未召唤 Entity（**孤例**） |
| C7 | Steam 评测（toprated / english） | Community | `https://steamcommunity.com/app/3722330/reviews/?browsefilter=toprated&p=1&language=english` | 2026-11-15 抓取 | Priz：「Doppelgangers are actually good for you because why would you not sell product to them?」Baguette Man：付款后仍会引来 Entity、结账后再杀不能取消召唤、服务 1 个或 5 个结果相同 |

### 事实分级

- `[Official]`：doppelganger 伪装顾客；非人可就地处决；漏放者当晚返回为怪物；商店页**未定义** doppelganger 是否付款。demo 期开发者回复确认当时存在「counterfeit money」且计划在 demo 中移除。
- `[Community]`：正式版 doppelganger 结账会付钱；结账即视为放行，之后再杀不取消返回；付款会触发 Entity；服务数量不影响 Entity 是否出现（1 个 vs 5 个）。
- `[Unconfirmed]`：单次付款金额、是否与人类顾客不同；付费 doppelganger 是否可能不触发返回（仅 1 例）；counterfeit money 在正式版是否仍存在（无正式版来源）；开发者是否认为「为钱放行」是设计意图。
- **未编造**：未虚构金额、机制名、补丁号或引文；未把单一回帖写成通用规则；未引用任何 Reddit 内容。

### 采集限制（如实记录）

1. Reddit 不可达，玩家反馈全部取自 Steam 讨论区与 Steam 评测。
2. 官方公告端（ISteamNews）本轮不可达，故「官方意图」只能引商店页措辞与开发者论坛回复，且回复明确限定在 demo 期。
3. 讨论区时间戳无年份，年份判断依据发售日 2026-07-22；demo 期内容（2025）与正式版内容（2026-07/08）在正文中显式区分。


---

## 2026-11-16 扩充轮 — private-investigator-guide

**页面**：`shiftatmidnightwiki/content/guides/private-investigator-guide.md`
**触发**：GSC 缺口词 `shift at midnight private investigator`（曝光 42、平均排名 6.5、0 点击，缺口表第一位）+ Steam 讨论区/评测中 3 位玩家独立提问「private investigator 为什么攻击我」，现有 49 页 0 处提 `investigator`。
**结论**：满足「≥2 独立来源且 ≥1 官方」——官方 2 条（商店页 + 36 条 Steam 公告全量检索）+ 社区 6 条。

### 抓取环境备忘（复现用）

- `store.steampowered.com/api/appdetails?appids=3722330` 本轮 **HTTP 200**（appdetails 正文取自该端点）。
- `api.steampowered.com/ISteamNews/GetNewsForApp/v2` 本轮**取到 36 条**公告（标题日期 2025-07 ~ 2026-11-02），逐条正文检索 `investigator/Victor/Hale/guilt/bathroom/corpse/detective`，唯一命中是 Phasmophobia 捆绑包里的「paranormal investigators」，指另一款游戏 —— 即官方无此事件说明。
- `steamcommunity.com` 讨论区搜索端点可达：`discussions/search/?q=investigator|Victor|guilt|corpse|police|attacked|killed|night+9` 均返回结果，帖子正文可读。
- `steamcommunity.com` 评测页 `reviews/?browsefilter=toprated&p=1&language=english` 可达，从中取到 Baguette Man 关于 PI 的原文。
- Reddit 本轮仍**不可达**（`site:reddit.com` 检索无结果），未引用任何 Reddit 内容。
- 讨论区时间戳不带年份，年份按发售日 2026-07-22 判定。

### 来源清单

| # | 来源 | 层级 | URL | 日期 | 关键内容 |
|---|---|---|---|---|---|
| O1 | Steam 商店页 — Shift At Midnight（app 3722330） | Official | `https://store.steampowered.com/app/3722330/Shift_At_Midnight/` | 2026-11-16 抓取（appdetails HTTP 200） | 「some are not human and are in fact doppelgangers」「Execute on site if you think they are not human」「Make sure they are human before you let them leave」；Story Mode 13 shifts。**未提 private investigator / Victor Hale / Night 9 袭击 / guilt 机制** |
| O2 | Steam 公告 API（36 条全量） | Official | `https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json` | 2026-11-16 抓取 | 36 条公告正文均无 investigator/Victor/Hale/guilt/bathroom/corpse 描述；唯一「investigator」是 Phasmophobia 捆绑包文案 |
| C1 | Steam 讨论区「Photo ID?」 | Community | `https://steamcommunity.com/app/3722330/discussions/0/581677493394717746/` | 22-23 Jul 2026；2026-11-16 抓取 | Zer0：「Had Victor Hale, the investigator who I blasted cause his ID didn't have his photo ... but turns out he was human.」Kratosvg：「If you talk to him, he says that he did not let them get his picture.」Zer0：`?` 头像与结算界面司机同款 |
| C2 | Steam 讨论区「Private Investigator Victor-」 | Community | `https://steamcommunity.com/app/3722330/discussions/0/582804934666313131/` | 8-30 Aug 2026；2026-11-16 抓取 | Mid：Night 9 被 Victor「flies in like a bat outta hell to shoot me down」；怀疑与「GUILT」有关；后续帖称 Victor 喊「why'd you do it, why'd you do it-」；另一次无 GUILT 的流程里「Victor completed his transaction normally」；Nabil 猜是浴室尸体触发；Mid 说他会封浴室出口、且 Victor「never uses the bathroom」 |
| C3 | Steam 讨论区「Calendar killer」 | Community | `https://steamcommunity.com/app/3722330/discussions/0/581677493394853521/` | 24-26 Jul 2026；2026-11-16 抓取 | alpay aldi：「Are we the calendar killer? Is that why yhe private investigator attacked us.」Skyve：「He probably thought we are the dentist because he left a corpse in our bathroom.」generic001：尸体下颌被撕开，像 Dentist 手法 |
| C4 | Steam 讨论区「Victor Hale and hands.」 | Community | `https://steamcommunity.com/app/3722330/discussions/0/581678128090490651/` | 30 Jul 2026；2026-11-16 抓取 | Senior Grunch 因手部模型怀疑 Victor 不是人（「hands like that」）；0 回复 |
| C5 | Steam 讨论区「Bathroom Bloody Corpse」 | Community | `https://steamcommunity.com/app/3722330/discussions/0/581677784229743890/` | 24 Jul 2026；2026-11-16 抓取 | [AL] Kylite：Blood-soaked body in a bathroom stall on **night 12**，无法清除；Ink Hyaena：Dentist 的受害者、下颌被撕开；AppL：scripted event，Dentist 当晚在周围爬行 |
| C6 | Steam 评测（toprated / english）— Baguette Man | Community | `https://steamcommunity.com/app/3722330/reviews/?browsefilter=toprated&p=1&language=english` | 2026-11-16 抓取 | 「Why does the PI go crazy and attack you? Who knows!」 |

### 事实分级

- `[Official]`：顾客可能是 doppelganger；非人可就地处决；放走非人会返回；Story Mode 13 个随机 shift。**官方未描述 private investigator 事件**（商店页 + 36 条公告均无）。
- `[Community]`：Victor Hale 是「investigator」；ID 无照片且他自称不让拍照；被误杀后确认是 human；Night 9 有玩家遭遇其开枪并喊「why'd you do it」；同玩家另一次流程里他正常完成交易。
- `[Unconfirmed]`：袭击触发条件（GUILT / 玩家是 Calendar Killer / 浴室尸体误认成 Dentist）；能否预防（封浴室出口只是单个玩家的预防动作）；击杀他的后果（无成就、无结局 flag 记录）；尸体事件的夜晚归属（C5 记 Night 12，C3 的理论建立在 Night 9）。
- **未编造**：未虚构触发条件、金额、成就、补丁号或引文；未把单个玩家的理论写成机制；未引用任何 Reddit 或竞对攻略站正文作为事实来源。

---

## 2026-11-19 扩充轮 — thieves-shoplifters-guide

**页面**：`shiftatmidnightwiki/content/guides/thieves-shoplifters-guide.md`
**触发**：GSC thief 词族合计 ~74 曝光 / 8 点击（`shift at midnight thieves` 28 曝光、排名 3.0，落点 `enemy-bestiary` 只有 1 句）；`how to catch thieves in shift at midnight game`（8 曝光、排名 7.8、0 点击）与 `how to stop thieves`（7 曝光、排名 20.7、0 点击）无落点；Steam 讨论区 4 条独立玩家帖 + 2 条官方/发行方回复。全站 `shoplift` **0 命中**。
**结论**：满足「≥2 独立来源且 ≥1 官方」——官方 4 条（商店页 + 36 条公告全量 + 开发者回复 + 发行方回复）+ 社区 5 条。

### 抓取环境备忘（复现用）

- `store.steampowered.com/api/appdetails?appids=3722330&l=english` 本轮 **HTTP 200**（4,977 B）。
- `api.steampowered.com/ISteamNews/GetNewsForApp/v2` 本轮 **HTTP 200**（16,464 B，36 条公告）。
- `steamcommunity.com` 本轮**可达**：`discussions/search/?q=` 与 `discussions/0|1/*` 均取到正文。
- **`old.reddit.com` 本轮 403 Blocked**（1,522 B），`www.reddit.com` 未取；未引用任何 Reddit 内容。
- Steam 讨论区时间戳不带年份，按发售日 2026-07-22 判定：7 月/9 月帖属正式版，2025-12 帖属 demo 期（正文已标注）。

### 来源清单

| # | 来源 | 层级 | URL | 日期 | 关键内容 |
|---|---|---|---|---|---|
| O1 | Steam 商店页（appdetails） | Official | `https://store.steampowered.com/app/3722330/Shift_At_Midnight/` | 2026-11-19 抓取 | 「randomly generated shifts」「Make sure they are human before you let them leave」「13 Randomly Generated Shifts」；**全文无 thief / shoplifter / robber** |
| O2 | Steam 公告 API（36 条全量） | Official | `https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json` | 2026-11-19 抓取 | 逐条检索 thief/thieves/shoplift/steal/robber/theft **0 命中**；2025-09-29 demo FAQ 原文「random silly/scary/funny events」是官方唯一与随机事件相关的表述 |
| O3 | 讨论区「Severe lag/bugs while playing two-player...」开发者回复 | Official（[developer] 徽章） | `https://steamcommunity.com/app/3722330/discussions/1/581677784229860108/` | 2026-07-26 发帖；2026-07-27 回复；2026-11-19 抓取 | hermionekw：「Thank you for reporting these bugs! I have logged them to be checked」；被回复的原帖写明 thief 对话选项在双人同时对话时 glitch |
| O4 | 讨论区「screen keeps becoming uninteractable-unplayable」发行方回复 | Official（Kwalee 员工账号） | `https://steamcommunity.com/app/3722330/discussions/0/581677493394813303/` | 2026-07-23 / 2026-07-24 / 2026-11-19 | Jake Kwalee：「ty for the report weve had it a few times! the extra info is allways handy tyvm」 |
| C1 | 讨论区「Stealing」 | Community | `https://steamcommunity.com/app/3722330/discussions/0/581677493394796899/` | 2026-07-23；2026-11-19 抓取 | OP：「Do we tell them "You may leave" or "Give items back" There are no question marks or anything」；Caybob：「if they don't give the items back, kill them and the game doesn't punish you for it」；Killermajaro：「Treat thieves the same you would as a doppleganger. Neither are human」 |
| C2 | 讨论区「For Creator, another gamebreaker」 | Community | `https://steamcommunity.com/app/3722330/discussions/0/569298022367931550/` | 2026-09-21；2026-11-19 抓取 | 「when the night comes of the first shoplifters, when i wanna catch them in the store, without alarm ... i catched the thief and the costumer speaked to me, i can't do any action no more」；0 回复 |
| C3 | 讨论区「screen keeps becoming uninteractable-unplayable」 | Community | `https://steamcommunity.com/app/3722330/discussions/0/581677493394813303/` | 2026-07-23 | 「Just now I went to stop a thief but also got pulled into a conversation by a customer at the exact same time, it froze my screen and both people」 |
| C4 | 讨论区「Severe lag/bugs...（两人联机）」 | Community | `https://steamcommunity.com/app/3722330/discussions/1/581677784229860108/` | 2026-07-26 | 「If one player talks to a thief while the other talks to a customer at the same time, the thief's dialogue options become glitched」 |
| C5 | 讨论区「A comprehensive list on doppelgangers」 | Community（demo 期） | `https://steamcommunity.com/app/3722330/discussions/0/690870479611973333/` | 2025-12-23 | 「shoot the robber once in the chest so you don't lose anything」；同帖后续回复称名单在正式版随机化后失效 |

### 事实分级

- `[Official]`：13 个随机班次；doppelganger 判定规则；官方从未在商店页/公告描述偷窃事件；开发者与发行方均已确认 thief 对话 bug 存在。
- `[Community]`：柜台两个选项；「Give items back」可能被拒；拒绝后击杀不被罚；在店内拦截；联机双对话冻结/glitch；Shift 7 来自社区攻略而非论坛原文；robber 一枪胸口（demo 期）。
- `[Unconfirmed]`：小偷是否算人类（玩家回帖称「Neither are human」，与站内 `boss-tactics`「human threat」相反）；「You may leave」的代价；被盗数量与计入账户；「without alarm」所指；Shift 7 是否固定；联机 bug 是否已修；Endless 是否有小偷。
- **未编造**：未虚构金额、数量、成就、补丁号或引文；demo 期内容（2025-12）与正式版（2026-07/09）在正文和来源中双重标注；未引用 Reddit 或竞对攻略站正文作为事实来源。

### 采集限制（如实记录）

1. Reddit 本轮 403 Blocked，玩家反馈全部来自 Steam 讨论区。
2. 「Shift 7」这个夜晚号只在社区攻略里出现，论坛原帖只说「the first shoplifters」；正文已明确按社区归属处理。
3. 偷窃事件的具体数值（偷多少、走哪个账户、是否影响评分）无任何一手来源，正文列入 Unconfirmed 而非估算。

---

## 2026-11-19 21:00 轮次 — `coop-items-disappearing-guide`

**页面**：`shiftatmidnightwiki/content/guides/coop-items-disappearing-guide.md`
**结论**：满足「≥2 独立来源且 ≥1 官方」——官方 3 条（Steam News 全量扫描 + network-issues 公告 + 6 人房公告）+ 社区 4 帖 + 编辑整理 1 条（frontmatter `sources:` 内有逐条 URL 与日期）。

| 类型 | 来源 | URL | 抓取日 |
|---|---|---|---|
| Community | Steam「Vanishing dropped items」 | https://steamcommunity.com/app/3722330/discussions/1/564796840407518317/ | 2026-11-19 |
| Community | Steam「Исчезают предметы」 | https://steamcommunity.com/app/3722330/discussions/1/567050311117651928/ | 2026-11-19 |
| Community | Steam「联机太卡了，会吞道具」 | https://steamcommunity.com/app/3722330/discussions/0/581683835681416234/ | 2026-11-19 |
| Community | Steam「Game Crashes in Multiplayer」 | https://steamcommunity.com/app/3722330/discussions/1/581684470096077110/ | 2026-11-19 |
| Official | Steam News API 全量 36 条（item/drop/vanish/desync/lag 扫描） | https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json | 2026-11-19 |
| Official | 「CAN'T JOIN A LOBBY?」network-issues-patch | 同上（2026-07-22 公告） | 2026-11-19 |
| Official | 「6 PLAYER LOBBIES + FIXES」3 人设计上限 | 同上（2026-07-23 公告） | 2026-11-19 |
| Editorial | 排障顺序 / 预防清单 / FAQ | https://shiftatmidnightwiki.vercel.app/guides/coop-items-disappearing-guide | 2026-11-19 |

**事实边界**：官方从未在公告中描述 co-op 物品消失；正文未给技术成因，全部排障步骤标为编辑建议。

---

## 2026-11-20 04:00 轮次 — `forest-limbs-stuck-guide`

**页面**：`shiftatmidnightwiki/content/guides/forest-limbs-stuck-guide.md`
**结论**：满足「≥2 独立来源且 ≥1 官方」——官方 3 条（发行方回复 + 开发者回复 + Steam News 全量扫描）+ 社区 4 帖 + 编辑整理 1 条（frontmatter `sources:` 内有逐条 URL、日期与引文）。

| 类型 | 来源 | URL | 抓取日 |
|---|---|---|---|
| Official | Steam「Can't pickup limbs during the woods mission」Jake Kwalee（发行方）2026-07-25 | https://steamcommunity.com/app/3722330/discussions/1/581677493394875691/ | 2026-11-20 |
| Official | Steam「i am replaying for another endinge」hermionekw [developer] 2026-09-17 | https://steamcommunity.com/app/3722330/discussions/1/564793766239569354/ | 2026-11-20 |
| Official | Steam News API 全量 36 条（forest / limb / pick up / pickup / trash bag / woods 扫描，0 条修复） | https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json | 2026-11-20 |
| Community | Steam「Can't pick up limbs during the forest mission」（General 跨版） | https://steamcommunity.com/app/3722330/discussions/0/581677493394875472/ | 2026-11-20 |
| Community | Steam「Hey guys, did you know...」（近战打碎肢体 / 装袋给钱） | https://steamcommunity.com/app/3722330/discussions/0/581678423012987432/ | 2026-11-20 |
| Community | Steam「Night 6 Forest limbs bug」（Windows 10，2026-10-02） | https://steamcommunity.com/app/3722330/discussions/1/581683835681635997/ | 2026-11-20 |
| Editorial | 排障顺序 / 报告清单 / FAQ | https://shiftatmidnightwiki.vercel.app/guides/forest-limbs-stuck-guide | 2026-11-20 |

**事实边界**：官方从未在公告中描述森林肢体任务或拾取修复；两条官方回复只确认「收到/在查」。正文未声称已修复，未给技术成因；「Shift 6」为社区写法，正文已标注班次随机、无官方任务表。

---

## 2026-11-26 扩充轮 — `mid-game-crash-black-screen-guide`

**页面**：`shiftatmidnightwiki/content/guides/mid-game-crash-black-screen-guide.md`
**结论**：满足「≥2 独立来源且 ≥1 官方」——官方 3 条（7/23、8/20、9/1 三条 Steam 公告逐字）+ 社区 3 帖（含开发者 2026-08-03 回复）+ 编辑整理 1 条（frontmatter `sources:` 内有逐条 URL、日期与引文）。

| 类型 | 来源 | URL | 抓取日 |
|---|---|---|---|
| Official | 「6 PLAYER LOBBIES + FIXES」（2026-07-23）：day-1 patch；「Next minor patch update will aim to address the issue of people who crash, and are then unable to interact with the cursor or any buttons in the game.」 | https://steamcommunity.com/games/3722330/announcements/detail/1839041357027013 | 2026-11-26 |
| Official | 「15 CUSTOMERS + BUG FIXES」（2026-08-20）：「Lots of various bug fixes and crash fixes」「If you come across any bugs or crashes, please join the discord and let me know!」 | https://steamcommunity.com/games/3722330/announcements/detail/1841579228665914 | 2026-11-26 |
| Official | 「30 NEW CUSTOMERS + MORE」（2026-09-01）：同两句；为 Steam News feed 中最新一条 changelog（其后仅促销/捆绑/奖项公告） | https://steamcommunity.com/games/3722330/announcements/detail/1842212951313679 | 2026-11-26 |
| Community | Steam「Game Crashes with permanent black screen midway through game randomly」：OP 2026-07-31；hermionekw 2026-08-03「Thanks for reporting this, we are looking into this issue!」；后续报告 2026-08-31 / 2026-10-22 / 2026-10-29 | https://steamcommunity.com/app/3722330/discussions/1/581678128090577515/ | 2026-11-26 |
| Community | Steam「Game Crashes in Multiplayer」：2026-10-06 开帖，10-10、10-20 回复；双主机尝试均崩，后转移至 startup lobby | https://steamcommunity.com/app/3722330/discussions/1/581684470096077110/ | 2026-11-26 |
| Community | Steam「game crashes repeatedly」：2026-11-11 单人 Story Mode；i9-14900HX / 64GB / RTX 4080 Laptop / DX12；杀第一个 doppelganger 后崩，已更新驱动、验证文件、关 overlay 与 Discord | https://steamcommunity.com/app/3722330/discussions/1/562547345756076522/ | 2026-11-26 |
| Editorial | 症状分型 / 排障顺序 / 存档保护 / 局限清单 | https://shiftatmidnightwiki.vercel.app/guides/mid-game-crash-black-screen-guide | 2026-11-26 |

**事实边界**：官方从未在公告中点名「mid-game black screen」；唯一直接回应是 2026-08-03 的「looking into this issue」，未给成因、平台或补丁承诺。正文未把任何社区步骤写成官方修复；`-dx11`、GPU 降频/功耗限制均标为通用或未证实，明确说明「未见该故障被此修复的报告」。未声称引擎、未给崩溃率数字、未声称主机版同故障。

**采集环境备忘**：`api.steampowered.com/ISteamNews/GetNewsForApp` 本轮本机 curl 超时（exit 28），改用 WebFetch 成功读取全量 feed；`steamcommunity.com` 讨论区列表与帖子正文经 WebFetch 可读（含发帖/回复日期）；Steam 公告详情页正文经 WebFetch 只返回导航壳，公告原文改从 News API 逐字取得。

---

## 2026-11-29 轮次 — `notice-board-not-counting-guide`

**页面**：`shiftatmidnightwiki/content/guides/notice-board-not-counting-guide.md`
**触发**：Google Suggest 实时出现 `shift at midnight notice board`；Steam Bugs 子论坛 2026-07-29～08-19 有 5 条独立帖报告「Read Notice 计数不涨 / 卡在 2/3、夜晚无法开始」；全站 66 篇 grep `read notice` / `2/3` **0 命中**，现有页面只把 noticeboard 当作例行步骤（`new-customers-guide` 一句），属真空缺口。与当日已发布的 `traps-disappearing-guide` 主题无关。
**结论**：满足「≥2 独立来源且 ≥1 官方」——官方 7 条（2 条开发者徽章回复 + 4 条官方公告/商店页 + 1 条置顶报错帖）+ 社区 5 条 + 编辑整理 1 条。

### 抓取环境备忘（复现用）

- `api.steampowered.com/ISteamNews/GetNewsForApp/v2` 本轮 **HTTP 200**（60,062 B，37 条公告）。全量检索 `notice` 仅 1 命中，且是 2026-01-27 的虚构 PR 文案，不是补丁说明。
- `store.steampowered.com/api/appdetails?appids=3722330` 本轮 **HTTP 200**（25,988 B）。
- `steamcommunity.com` 讨论区搜索端点（`discussions/search/?q=notice|board|read`）与 5 个帖子正文经 WebFetch **可读**，含发帖/回复日期与 `[developer]` 徽章；WebFetch 对长帖有 125 字符引用上限，正文按摘要 + 短引处理。
- Steam 讨论区时间戳不带年份；按发售日 2026-07-22 判定，本轮 5 帖均为 2026-07/08 正式版窗口。
- Reddit 本轮未取用，正文未引用任何 Reddit 内容。

### 来源清单

| # | 来源 | 层级 | URL | 日期 | 关键内容 |
|---|---|---|---|---|---|
| O1 | Steam「Notice Board」开发者回复（hermionekw，[developer]） | Official | `https://steamcommunity.com/app/3722330/discussions/1/581678128090443821/` | 2026-07-31 回复；2026-11-29 抓取 | 逐字：「Thank you for reporting! It has been logged」。原帖 2026-07-30：通关后继续 post-story，notice board 常只显示「only one of us looked at it」，需关掉重开游戏；原帖称「this happens very often」 |
| O2 | Steam「Can't start the night」开发者回复（hermionekw，[developer]） | Official | `https://steamcommunity.com/app/3722330/discussions/1/581678128090402632/` | 2026-07-30 回复；2026-11-29 抓取 | 逐字：「Thank you for reporting, I have logged this to be investigated!!」。原帖 2026-07-29：多人 Endless Mode 下，若有人在读 notice board 前先与任何东西交互，夜晚不会开始，并「Keeps the board from being read by other members.」 |
| O3 | Steam 公告「SHIFT AT MIDNIGHT TOMORROW!!!」（2026-07-21） | Official | `https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json` | 2026-07-21 发布；2026-11-29 抓取 | 逐字：「ENDLESS MODE (BETA): Infinite nights, only unlockable after completing story mode.」确认玩家口中的 Endless / infinite mode 就是官方 post-story 模式 |
| O4 | Steam 公告「BALANCING, BUG FIXES AND A BITTA CONTENT」（2026-07-29） | Official | 同上（同一 News feed） | 2026-07-29 发布；2026-11-29 抓取 | 使用「ENDLESS MODE / POST-STORY MODE」措辞；结尾「Various bug fixes and crash fixes」，未点名 notice board |
| O5 | Steam 商店页（app 3722330） | Official | `https://store.steampowered.com/app/3722330/Shift_At_Midnight/` | 2026-11-29 抓取（appdetails HTTP 200） | 「An online co-op detective horror for up to 3 players.」「Story Mode with 13 Randomly Generated Shifts」「Endless Mode (BETA)」。确认 3 人 co-op 与 story/Endless 分层，但**未描述 notice board 机制** |
| O6 | Steam News 全量 37 条扫描 | Official | `https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json` | 2026-11-29 抓取 | 全部 37 条检索 `notice`：唯一命中是 2026-01-27 虚构 PR 文案；截至 2026-09-01 的 changelog 均未点名 notice board / Read Notice |
| O7 | Steam 置顶「PLEASE REPORT BUGS IN THE SUB FORUM」（开发者 hermionekw） | Official | `https://steamcommunity.com/app/3722330/discussions/0/581677493394644971/` | 2026-07-22 发布；2026-11-29 抓取 | 开发者徽章置顶帖，要求把 bug 报到 Bugs 子论坛（discussions/1）；本轮 5 帖均在该区 |
| C1 | Steam「Notice Board」 | Community | `https://steamcommunity.com/app/3722330/discussions/1/581678128090443821/` | 2026-07-30 发帖；2026-11-29 抓取 | post-story；board 常只记录一名玩家；关掉重开可清除；IAmARedHead（07-30）与 thevioletkioti（08-01）均回「same issue」 |
| C2 | Steam「Can't start the night」 | Community | `https://steamcommunity.com/app/3722330/discussions/1/581678128090402632/` | 2026-07-29 发帖；2026-11-29 抓取 | 多人 Endless；读 board 前先交互会挡住其他人读 board，夜晚无法开始 |
| C3 | Steam「Notice board not registering properly on endless mode」 | Community | `https://steamcommunity.com/app/3722330/discussions/1/581678695778927093/` | 2026-08-04 发帖；2026-11-29 抓取 | 「the counter did not increment」；「Spamming it worked」；5 日回帖「Getting this problem as well」，多在 Endless Day 18–19，角色离开可结束当天，但次晚复现 |
| C4 | Steam「"Read Notice" doesn't count」 | Community | `https://steamcommunity.com/app/3722330/discussions/1/418424310691050285/` | 2026-08-16 发帖；2026-11-29 抓取 | 三人 infinite mode，每人须到后方读 notice；两人读后卡 2/3，「the counter remained 2/3, but we could not proceed」；down-and-revive 无效 |
| C5 | Steam「Endless Mode - Night 15 notice board bug」 | Community | `https://steamcommunity.com/app/3722330/discussions/1/582805931178399204/` | 2026-08-19 发帖；2026-11-29 抓取 | 「1/3 players will never update the counter by looking at the notice board so you're softlocked at 2/3 read notice」；「happened three times in a row with new lobbies」；0 回复 |
| E1 | 排障顺序、sync 假设、预防清单、FAQ | Editorial | `https://shiftatmidnightwiki.vercel.app/guides/notice-board-not-counting-guide` | 2026-11-29 | 为上述来源的整理与建议，不是开发者声明 |

### 事实分级

- `[Official]`：Endless Mode 是通关后解锁的 post-story 模式；开发者两次在 2026-07-30/31 回复「已记录 / 已转调查」；截至 2026-09-01 无 changelog 点名 notice board；开发者置顶帖要求 bug 报 Bugs 子论坛。
- `[Community]`：co-op 下每位玩家需各自读后方 notice，计数按人数（3 人局出现 2/3）；一名玩家的读入不计、计数不涨、夜晚无法开始；「spamming」可绕过（单帖）；关掉重开可清（单帖）；down-and-revive 无效（单帖）；新 lobby 连续复现（单帖）；Day 18–19 集中（单帖）。
- `[Unconfirmed]`：确切成因（客户端读入未同步到 host 只是编辑假设）；计数分母是否恒等于玩家数；Story Mode 是否同样存在该故障（5 帖均指向 Endless / post-story）；2026-09-01 之后是否已修。
- **未编造**：未虚构补丁号、修复状态、计数器数值上限或开发者未说过的话；未把单帖现象写成通用规则；未把编辑推测写成官方结论；未引用任何 Reddit 或竞对攻略站正文作为事实来源；与当日 `traps-disappearing-guide` 无主题重叠。

---

## 2026-12-07 扩充轮 — `stuck-escape-menu-mouse-cursor-guide`

**页面**：`shiftatmidnightwiki/content/guides/stuck-escape-menu-mouse-cursor-guide.md`
**触发**：Steam Bugs/General 论坛 2026-07-22～10-19 共 9 条独立帖报告同一类问题——**Esc/暂停菜单打开后关不掉、鼠标失效、只能强退**；另有 2026-07-22～24 的 5 条「主菜单无鼠标指针 + 显示 DEMO」同类帖。全站 74 篇 grep `escape menu` / `pause menu` / `cursor` / `can't click` **无任何专门页**，只有 `black-screen` / `mid-game-crash` / `camera-view-stuck` 顺带引用过 7-23 补丁里的一句「unable to interact with the cursor or any buttons」。与 `camera-view-stuck`（CCTV 视角锁）、`restocking-stuck`（补货界面锁）是不同触发点，属真空缺口。
**结论**：满足「≥2 独立来源且 ≥1 官方」——官方 6 条（7-23 day-1 补丁 + 3 条带 [developer]/Kwalee 徽章的回复 + Steam News 全量扫描 + 商店页）+ 社区 7 条 + 编辑整理 1 条。

### 抓取环境备忘（复现用）

- `store.steampowered.com` 的 reviews API（`/appreviews/3722330`）本机 curl 超时（exit 28，直连与 `--resolve` 到 23.41.38.92 / 2.23.246.108 均失败）；Steam 评测原文本轮未取到。
- `www.reddit.com` / `old.reddit.com` WebFetch 被拒；`site:reddit.com` 搜索返回 0 条。Reddit 原文本轮未取用，正文未引用任何 Reddit 内容。
- `steamcommunity.com` 讨论区列表、`discussions/search/?q=menu|escape|mouse|cursor|demo` 与帖子正文经 WebFetch **可读**，含发帖/回复日期与 `[developer]` 徽章；WebFetch 对长帖单条引用有 125 字符上限，正文按摘要 + 短引处理。
- 讨论区时间戳不带年份；按发售日 2026-07-22 判定，本轮所引帖子均为 2026 年。

### 来源清单

| # | 来源 | 层级 | URL | 日期 | 关键内容 |
|---|---|---|---|---|---|
| O1 | Steam 公告「6 PLAYER LOBBIES + FIXES」（day-1 补丁） | Official | `https://steamcommunity.com/games/3722330/announcements/detail/1839041357027013` | 2026-07-23 发布；2026-12-07 抓取 | 逐字：「Next minor patch update will aim to address the issue of people who crash, and are then unable to interact with the cursor or any buttons in the game.」唯一官方承认「光标/按钮失效」的文本；明确是崩溃之后，未点名 Escape 菜单或主菜单 |
| O2 | Steam「Menu Bug」开发者回复（hermionekw，[developer]） | Official | `https://steamcommunity.com/app/3722330/discussions/1/581678128090547431/` | 2026-08-03 回复；2026-12-07 抓取 | 逐字：「I have logged it to be investigated!」并要求「Do you have a screenshot or recording you could provide?」。原帖 2026-07-31：与电脑/NPC 交互时按 Esc 卡在菜单，「I can't close the escape menu」；08-01 回帖「stuck on screed, cant close it, cant interact with anything」 |
| O3 | Steam「cant see my mouse in menu」Kwalee 回复（Jake Kwalee） | Official | `https://steamcommunity.com/app/3722330/discussions/1/581677493394804213/` | 2026-07-24 回复；2026-12-07 抓取 | 逐字：「Tryign to figure this one out rn sorry you ran into it! ty for the report」。原帖 2026-07-23：菜单里没有光标、打不开存档/设置，「game doesnt use my mouse」「all i can do is alt+f4」，但 Steam 覆盖层里指针正常 |
| O4 | Steam「Stuck in dialog」开发者回复（hermionekw，[developer]） | Official | `https://steamcommunity.com/app/3722330/discussions/1/581677784229956897/` | 2026-07-28 回复；2026-12-07 抓取 | 逐字：「Thanks for reporting! I have logged this」。原帖 2026-07-27：NPC 对话中按 Esc 进入「dialog mode」无选项、无法退出，「had to restart my game a few times」；同日另一玩家确认 |
| O5 | Steam News feed 全量 changelog 扫描（menu / cursor / mouse / escape） | Official | `https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json` | 2026-12-07 抓取 | 最新 gameplay changelog 为 2026-09-01「30 NEW CUSTOMERS + MORE」，bug 段只有「Lots of various bug fixes and crash fixes」；其后均为促销/捆绑/奖项。未发现点名 Escape 菜单、菜单锁或鼠标光标的修复 |
| O6 | Steam 商店页（app 3722330） | Official | `https://store.steampowered.com/app/3722330/Shift_At_Midnight/` | 2026-12-07 抓取 | 仅用于产品背景：「An online co-op detective horror for up to 3 players.」；未描述菜单输入或光标 bug |
| C1 | Steam「Esc Menu Causes Freezing」 | Community | `https://steamcommunity.com/app/3722330/discussions/1/582804934666237930/` | 2026-08-07 发帖；2026-12-07 抓取 | 扫描顾客 ID 时误按 Esc →「the menu bar is stuck and you cannot close out of it」；能动但「will not allow you to look around with your mouse, close out of the tab or interact with the game」；两次均「had to close the game completely and restart」；0 回复 |
| C2 | Steam「Get stuck in the mene bug」 | Community | `https://steamcommunity.com/app/3722330/discussions/1/581680955258899829/` | 2026-08-29 发帖；2026-12-07 抓取 | 与 PC/NPC 交互后按 Esc 卡菜单：「I can't close the escape menu or move my mouse」；人物仍可动；重开游戏两次仍要重开当天；demo 无此问题。09-01 回帖：「Tab and escape (together) for some reason fixed it for me.」 |
| C3 | Steam「computer/pause menu bug」 | Community | `https://steamcommunity.com/app/3722330/discussions/1/564797030489204461/` | 2026-10-19 发帖；2026-12-07 抓取 | 离开电脑时按 Esc 同时触发暂停菜单，但游戏不认为菜单开着：「you can't get out of the pause menu and are just stuck」；手持枪时点击仍开火；「does require force quitting because nothing in the pause menu can actually be clicked on」；0 回复 |
| C4 | Steam「cant see my mouse in menu」（原帖者后续） | Community | `https://steamcommunity.com/app/3722330/discussions/1/581677493394804213/` | 2026-07-24 后续；2026-12-07 抓取 | 原帖者报告 `MainMenu.Awake()` / `LanguageManager.Start()` / `KeybindsManager.Start()` / `PlayerPrefsManager.AddOrReplace(...)` 的 NullReferenceException；自称修复：删除 `HKEY_CURRENT_USER\Software\kwalee` + `%USERPROFILE%\AppData\LocalLow\kwalee` 后重启，光标恢复，卡在 1.0 的音量也恢复。单人报告，非官方流程 |
| C5 | Steam「Stuck on menu "Demo" bug」 | Community | `https://steamcommunity.com/app/3722330/discussions/1/581677493394710680/` | 2026-07-22 发帖；2026-12-07 抓取 | 崩溃后菜单左上角显示「demo」、光标不可见、无法交互；手柄能进 credits/settings 但「the play button never worked」；4 条回复确认同状态；1 条建议删 LocalLow 下游戏文件夹，无人确认有效 |
| C6 | Steam「cursor and porfomance issuse」 | Community | `https://steamcommunity.com/app/3722330/discussions/1/581677493394703784/` | 2026-07-22 发帖；2026-12-07 抓取 | 崩溃后光标不可见；在好友主机 lobby 里光标出现但仍「could not interact with anything」；单帖，无成因/修复 |
| C7 | Steam「I bought the game, but it's showing up as a demo.」 | Community | `https://steamcommunity.com/app/3722330/discussions/1/581677493394782549/` | 2026-07-23 发帖；2026-12-07 抓取 | 发行商画面「the cursor turns blue and then vanishes」，且「shows the demo version even though I paid」；与其他 7 月「无光标 + DEMO」报告同型；帖内无确认修复 |
| E1 | 症状分型、修复顺序、存档警告与 FAQ | Editorial | `https://shiftatmidnightwiki.vercel.app/guides/stuck-escape-menu-mouse-cursor-guide` | 2026-12-07 | 为上述来源的整理与建议，不是开发者声明；所有修复均标 Community |

### 事实分级

- `[Official]`：7-23 day-1 补丁承认「崩溃后无法操作光标或按钮」；开发者/发行商在 7-24、7-28、8-03 三次回复说「在查 / 已记录」，并要求截图或录像；截至 2026-09-01 无 changelog 点名菜单锁或光标丢失；其后只有促销公告。
- `[Community]`：游戏内 Esc/暂停菜单会在电脑、NPC、ID 扫描交互中卡住且关不掉，鼠标同时失效；强退是主要恢复方式；`Tab + Escape` 单帖可解；主菜单无光标常与「DEMO」标签同时出现；删 `HKCU\Software\kwalee` + LocalLow `kwalee` 文件夹可恢复光标（单帖）。
- `[Unconfirmed]`：两类症状是否同因；9-01 补丁是否已修；注册表/LocalLow 重置是否对他人有效；`Tab + Escape` 是否稳定；Xbox/Game Pass 是否有同故障；co-op host/client 是否影响。
- **未编造**：未虚构补丁号、修复状态、成因或开发者未说过的话；未把单帖现象写成通用规则；未把编辑推测写成官方结论；未引用 Reddit 或竞对攻略站正文作为事实来源；与 `camera-view-stuck-guide`（CCTV 视角锁）、`restocking-stuck-guide`（补货界面锁）无主题重叠。
