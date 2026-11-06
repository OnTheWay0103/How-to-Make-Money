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
