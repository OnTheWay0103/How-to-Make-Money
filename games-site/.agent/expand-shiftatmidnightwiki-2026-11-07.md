# EXPAND-2026-11-07 — shiftatmidnightwiki

- 状态：**成功**（写作 + 校验 + 部署 + 线上内容级复验）
- 站点：`shiftatmidnightwiki`（Shift At Midnight，Steam appid 3722330）
- 新页 slug：`mods-guide`
- 标题：Shift At Midnight Mods Guide: BepInEx & More Players（52 字符）
- description：157 字符
- 文件：`shiftatmidnightwiki/content/guides/mods-guide.md`
- 正文：**1,487 词**（本轮口径 800–1,500），1 个 H1，首段 48 词，站内链接 3 条（3 个唯一 slug）
- 线上：https://shiftatmidnightwiki.vercel.app/guides/mods-guide

## 1. 所选玩家问题

**「Shift At Midnight 有模组吗？没有创意工坊怎么装？怎么用模组把大厅人数加到 3 人以上（4/6/8 人）？装了会不会坏档/影响成就/和主机玩家联机？」**

选题依据（三条同时成立才写）：

1. **有真实高频需求**：多个独立站点为同一问题单独成篇——Thunderstore 的 Shift At Midnight mod 数据库（22 个包）、AllThingsHow 的 ShiftMorePlayers 安装教程、shiftatmidnightwiki.site 的 mods 专页、以及 deltiasgaming / xboxplay / sportskeeda 的「how to increase max players」专页。Google Suggest 历史采集里也有成组词：`shift at midnight mods` / `nexus mods` / `mod 4 player` / `mod for more players` / `coop mod`（`keyword-results/shiftatmidnight.md` 中 12 条左右），此前无落地页。
2. **足够具体**：不是泛泛的「mod 介绍」，而是「官方到底支持几人（3 设计 / 6 可选）→ 无 Workshop → BepInEx IL2CPP 装法 → 具体模组与人数上限 → 实际安全人数 → 坏档/成就/主机联机风险」。
3. **站内未覆盖**：现有 43 篇 `grep -i "bepinex\|thunderstore\|workshop\|moreplayers"` **0 命中**；`multiplayer-faq-guide` 只有一段提到官方 6 人大厅与「4/5/6 人靠社区报告」，没有模组安装、模组清单、BepInEx、风险与人数实测；`pc-performance-guide` 只在链接文字里出现「tech & mods」。没有任何一篇回答「怎么装模组 / 模组能把人数加到多少」。

**查重结论**：与 `multiplayer-faq-guide`（邀请、跨平台池、官方大厅选项）意图不同——本页只答「模组路线」；与 `pc-performance-guide`（帧数/崩溃）不同——本页只答「装什么、怎么装、装完什么会坏」。未与既有页同题竞争。

## 2. 素材来源（真实 URL + 抓取日期）

| # | 来源 | 层级 | URL | 日期 | 关键内容 |
|---|---|---|---|---|---|
| 1 | Steam 公告「6 PLAYER LOBBIES + FIXES」（app 3722330） | Official | `https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json` | 2026-07-23 发布；2026-11-07 抓取 | 原文「When creating a lobby, you can now select a max player count of 6 players.」；并警告游戏「designed and has always been marketed around a maximum of 3 players」、超 3 人「outside of the way the game is designed」「not recommended for your first playthrough」 |
| 2 | Steam 公告「Introducing the CRACK at Midnight Bundle」 | Official | 同上（ISteamNews 同一 feed） | 2026-10-26 发布；2026-11-07 抓取 | 官方描述「An online co-op detective horror for up to 3 players」「randomly generated shifts」「some are only pretending to be human」；失误后「board up, set traps, and hide」。本轮逐条检索 36 条公告的 `mod` / `workshop` / `modding`，**0 命中** |
| 3 | The Shift At Midnight Mod Database（Thunderstore） | Community | `https://thunderstore.io/c/shift-at-midnight/` | 2026-11-07 抓取 | 页面显示 22 个包（列出 20 个）：BepInExPack IL2CPP、ShiftMorePlayers（「Raises the 3-player cap to 250; host-only on Steam, all players on Xbox」）、MoreShiftAtMidnightPlayers（99 / 默认 32）、Overtime（late join 至 7 人）、Chatter、Beacon、PerPlayerVoiceVolume、LODSettings、ModSettingsMenu、NIGHTMARE Mode、CheatsForever 等 |
| 4 | How to Add More Players … With the ShiftMorePlayers Mod（AllThingsHow） | Community | `https://allthings.how/how-to-add-more-players-in-shift-at-midnight-with-the-shiftmoreplayers-mod/` | 2026-11-07 抓取 | 默认 8、配置 2–250；仅房主需要、原版客户端可加入；安装顺序（BepInEx 6 IL2CPP bleeding-edge → 启动一次 → DLL 放 `BepInEx\plugins\`）；配置路径 `BepInEx\config\com.tntcrafthim.shiftmoreplayers.cfg`；不缩放难度；超过约 10 人 spawn/剧情/性能会崩 |
| 5 | Shift At Midnight Mods — Workshop, BepInEx & ShiftMorePlayers（shiftatmidnightwiki.site） | Community | `https://shiftatmidnightwiki.site/mods/` | 2026-11-07 抓取 | 「There is no Steam Workshop and there are no official modding tools」；Unity IL2CPP 64-bit，必须 BepInExPack IL2CPP 而非 Mono；部分模组需 BepInEx 6 IL2CPP bleeding-edge；ShiftMorePlayers 默认 8 / 推荐 8 / 安全上限约 10 / 仅房主；「Patches break plugins」；成就兼容未知；「Nothing is vetted」；PC 限定，主机玩家无法加入模组房 |
| 6 | 安装顺序、模组短名单与风险清单 | Editorial | 本页 | 2026-11-07 | 安装顺序、模组短名单、人数建议、风险清单为对上述来源的整理与建议，不是开发者声明 |

**采集限制（如实记录）**：

- `www.reddit.com` / `api.reddit.com` 返回登录墙/JS 壳（190,240 B，无目标内容）；`old.reddit.com` 返回 `Blocked`（1,522 B）；WebFetch 直接报「无法抓取」。Reddit 原文本轮未取到。
- `steamcommunity.com` 本机 DNS 解析到 `103.56.16.112`，`curl --resolve` 仍连接超时（exit 28，25s）；WebFetch 返回 `ECONNREFUSED 185.45.7.97:443`。Steam 讨论区原文本轮未取到。
- `store.steampowered.com` HTML 与 `/api/appdetails` 本机超时（exit 28，0 B）；官方「3 人」表述改由 ISteamNews 返回的 2026-10-26 官方公告正文提供，未凭记忆补写商店页字段。
- 因此「玩家高频问什么」的证明方式是**多个独立社区 write-up 为同一问题单独成篇**，不是引用 Reddit/Steam 帖原文。未编造任何玩家原话。

## 3. 写作与事实分级

- 正文：**1,487 词**；title **52** 字符；description **157** 字符；markdown H1 = 1；首段 **48** 词；H2 = 9；表格 2 个。
- `related` 6 条，块状数组，全部指向已存在 slug：`multiplayer-faq-guide` / `coop-strategy-guide` / `pc-performance-guide` / `save-system-and-cloud-guide` / `beginner-guide` / `faq-content`。
- 站内链接 3 条 / 3 个唯一 slug，全部存在：`multiplayer-faq-guide`、`pc-performance-guide`、`save-system-and-cloud-guide`。
- 事实分级：
  - `[Official]`：设计上限 3 人；2026-07-23 起大厅可选至 6 人；36 条公告未宣布模组支持/创意工坊。
  - `[Community]`：无 Steam Workshop；Thunderstore 22 个包；BepInEx IL2CPP；ShiftMorePlayers 默认 8 / 范围 2–250 / 仅房主；安全上限约 10；不缩放难度；PC 限定。
  - `[Unconfirmed]`：模组是否影响成就；模组在公开大厅的封禁风险。
  - `[Editorial]`：安装顺序、模组短名单、人数建议、风险清单。
- **未编造**：未虚构模组版本号、下载量、作者声明或补丁号；未把「页面没有 Workshop」写成「官方永久不会有 Workshop」。

## 4. 校验命令与结果

| 命令 | Exit | 结果 |
|---|---:|---|
| `node scripts/lint-guides.mjs shiftatmidnightwiki --changed` | 0 | 本次改动 2 篇，全部通过（0 ERROR） |
| `node scripts/check-ad-slots.mjs shiftatmidnightwiki` | 0 | 1 站通过 / 0 失败 |
| `node scripts/check-site-residue.mjs shiftatmidnightwiki` | 0 | 无模板残留 |
| `node scripts/seo-check.mjs --site shiftatmidnightwiki` | 0 | **ERROR 0 / WARN 83**（全为存量页问题） |
| `node scripts/seo-check.mjs --site shiftatmidnightwiki --live --report .agent/seo-fix-shiftatmidnightwiki.md` | 0 | **ERROR 0 / WARN 94**；报告已生成，无结构层 ERROR |
| `node scripts/check-ad-slots.mjs --live shiftatmidnightwiki` | 0 | 1 站通过 / 0 失败 |
| `cd shiftatmidnightwiki && pnpm build` | 0 | 57 个静态页；路由表含 `/guides/mods-guide` |
| `./deploy-wiki-site.sh shiftatmidnightwiki` | 0（重试后） | 首次 `Not authorized`（瞬时），`vercel whoami` = `ontheway0103`，重试成功 |

> 说明：`lint-guides.mjs` 的 `--changed` 仍需 `<site-dir>` 参数（脚本 help 明确），故按 `node scripts/lint-guides.mjs shiftatmidnightwiki --changed` 执行。

## 5. 部署与线上验证

- 首次部署：`Not authorized`（Vercel CLI 瞬时鉴权失败）。`vercel whoami` → `ontheway0103`；重试一次成功。
- 新部署：`https://shiftatmidnightwiki-ax1fsi14q-zhaoq0103s-projects.vercel.app`
- `vercel inspect` 3 次未取到生产 alias，脚本显式告警「alias → 未知」。按 Profile **不以退出码/alias 当已验证**，改做内容级验证：
  - `dig @1.1.1.1 +short shiftatmidnightwiki.vercel.app` → `216.198.79.67` / `64.29.17.67`
  - `curl --resolve shiftatmidnightwiki.vercel.app:443:216.198.79.67 https://shiftatmidnightwiki.vercel.app/guides/mods-guide` → **HTTP 200**（73,611 B）
  - `<h1>` = **1**；`<title>` = `Shift At Midnight Mods Guide: BepInEx & More Players · Shift At Midnight Wiki`；canonical = 自身 URL
  - 广告容器：`container-b65f6a7ab0748041f49868e8975efb2c` 出现 2 次（同一 ID，layout 注入）；`check-ad-slots --live` exit 0
  - 正文 marker：`BepInEx` 58、`ShiftMorePlayers` 20、`Thunderstore` 26、`22 packages` 4
  - `/sitemap.xml` → HTTP 200，**52** 个 `<url>`，含 `mods-guide`
  - `/guides` → HTTP 200，含 `href="/guides/mods-guide"`

## 6. 一致性与遗留

- **一致性**：未修改其他攻略页；未发现与 `multiplayer-faq-guide` / `pc-performance-guide` / `save-system-and-cloud-guide` 的冲突。`multiplayer-faq-guide` 的「官方 6 人」与本页「官方 6 人 + 模组更高」是补充关系，未互相否定。
- **遗留 1**：模组生态随补丁变化快，页面标注 2026-11-07 抓取；后续补丁后需复查 Thunderstore 包数、BepInEx 版本与 ShiftMorePlayers 兼容性。
- **遗留 2**：Reddit 与 Steam 讨论区原文未取到，「玩家高频问这个问题」仅由多个社区站点单独成篇证明；后续拿到可直连帖子可补一手证据。
- **遗留 3**：模组是否影响成就仍为 `[Unconfirmed]`，未在正文写成结论。

## 7. 本轮文件清单

- 新增：`shiftatmidnightwiki/content/guides/mods-guide.md`
- 新增：`keyword-results/shiftatmidnightwiki-sources.md`（本轮首次建立并写入 mods-guide 来源表）
- 新增：`.agent/expand-shiftatmidnightwiki-2026-11-07.md`（本文件）
- 新增/更新：`.agent/seo-fix-shiftatmidnightwiki.md`（`seo-check --live --report` 生成）
- 更新：`.agent/expand-daily.json`（仅 `lastExpanded` / `lastProduced` 两项）
- 未改：`lib/seo-config.ts`、`lib/adsterra-zones.ts`、其他站点目录
- 未 commit、未 push、未 `git add`
