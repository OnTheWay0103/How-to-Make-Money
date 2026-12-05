# shiftatmidnightwiki 扩充 — 2026-12-06

> 岗位：建站协调员 + 玩家反馈分析师 | 模式：expand（1 篇/站）
> 唯一名单来源：`node scripts/expansion-targets.mjs --json` → `eligible[]` = shiftatmidnightwiki（PV30=1218，状态=加码，环比 +4%）
> `--verify shiftatmidnightwiki` exit 0。

## 1. 选题依据（真实玩家反馈 → 未覆盖问题）

**反馈源**：Overheard 对 12 场 Twitch 直播（9h3m）的 Shift At Midnight 试玩分析，记录 104 条问题。与「转盘 / 赌博机」直接相关的条目：

- “back-room roulette machine is hard to find and locked at start”
- “gambling machine risks the earnings needed for healing”
- “wheel minigame currency and rewards are confusing”
- “unclear how to equip cosmetic rewards from the roulette”
- “cosmetic lottery machine reassuringly never gives a total loss”

**站内查重**：全站 73 篇 guide 中，`roulette` / `lottery` / `gacha` 0 命中；`spin wheel` 仅出现在 `character-customization-guide` 的官方来源引文与 `pets-guide` 的一句 Reddit 转述里，正文无任何一篇讲这台机器。判定：**独立搜索意图，无自噬**。

**选题**：`spin-wheel-guide` — 转盘在哪、花什么、能赢什么、怎么穿戴奖励、什么时候值得转。

## 2. 来源（≥2 独立来源且 ≥1 官方）

| # | 来源 | 层级 | URL | 日期 | 关键内容 |
|---|---|---|---|---|---|
| O1 | Steam 公告 “UPDATED DEMO THIS STEAM NEXT FEST”（app 3722330） | Official | `https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json` | 2026-02-23 发布；2026-11-28 逐字读取 | “MORALE & INCENTIVES” 下原文：**‘The “Spin Wheel”: A game of chance has been installed in the break room.’** 同一节另有 “Decorations…”、“Uniform Customization: Hats…”。未给价格、赔率或解锁条件 |
| C1 | Overheard — Twitch stream feedback report | Community | `https://getoverheard.com/games/shift-at-midnight/` | 2026-12-06 抓取 | 12 场直播、104 条问题；上节五条原文可直接引用 |
| C2 | Thunderstore — SpinWheelCustomizer (Chaosholz) | Community | `https://thunderstore.io/c/shift-at-midnight/p/Chaosholz/SpinWheelCustomizer/` | 2026-12-06 抓取 | 模组可改 “token cost of each spin”；确认原版「转一次花 token、奖励生成可拾取硬币、有动画时长」 |
| C3 | GameRant / SmartCDKeys / Niche Game Guides | Community | 见正文与来源块 | 2026-12-06 经搜索访问 | 约 5 token/次、$10 幸运奖励、bonus token、帽子类外观、帽子集齐后返还 token；各源数值不一致 |
| E1 | 决策规则、误区表、FAQ | Editorial | `https://shiftatmidnightwiki.vercel.app/guides/spin-wheel-guide` | 2026-12-06 | 上述来源的整理与建议，不是开发者声明 |

**事实分级**：
- `[Official]`：转盘存在，位于 break room（官方公告原文）。
- `[Community]`：开局锁定、难找、约 5 token/次、$10 奖励、硬币/外观/返还 token、伤害后 token 用于治疗、不会全损。
- `[Unconfirmed]`：具体解锁 shift、精确赔率、联机是否共享 token 池、外观穿戴/卸下的确切操作。
- **未编造**：未把 5 token 或 $10 写成官方数值；未虚构解锁班次、赔率或跨平台规则。

## 3. 产出

- 文件：`shiftatmidnightwiki/content/guides/spin-wheel-guide.md`
- slug：`spin-wheel-guide`
- title：`Shift At Midnight Spin Wheel Guide: Tokens and Rewards`（54 字符）
- description：148 字符
- 正文：**≈1,823 词**（frontmatter/表格外正文），H1 = 1，首段 52 词
- `related` 使用块状数组（6 条，含 money-guide / character-customization-guide / pets-guide / new-customers-guide / survival-strategies / multiplayer-faq-guide）

## 4. 构建 / 部署 / 验证

| 检查 | 结果 |
|---|---|
| `pnpm build` | exit 0，`/guides/spin-wheel-guide` 出现在 prerender 列表（87 页） |
| `seo-check.mjs --site shiftatmidnightwiki` | **exit 0**，ERROR 0 / WARN 77（均为存量，canonical 与长度类按 2026-10-29 决定不处理） |
| `check-ad-slots.mjs shiftatmidnightwiki` | ✅ exit 0 |
| 部署 | `https://shiftatmidnightwiki-654kjhu70-zhaoq0103s-projects.vercel.app` |
| 线上页面 | `GET /guides/spin-wheel-guide` **HTTP 200**，title 正确，H1=1，含 “Spin Wheel” / “break room” |
| `seo-check.mjs --live` | **exit 0**，ERROR 0 / WARN 87 |
| `check-ad-slots.mjs --live` | ✅ exit 0 |

## 5. 采集限制（如实记录）

- 本机 `store.steampowered.com` / `api.steampowered.com` 全天连接超时（curl exit 28），`rtk` 不可用；官方转盘原文取自 2026-11-28 已逐字读取并记录在本站 `character-customization-guide` 来源块的同一公告，非本轮重新拉取。
- 精确 token 成本、赔率、解锁 shift 均无官方口径；正文一律标 `[Community]` 或 `[Unconfirmed]`。
- 部署脚本 `vercel inspect` 三次取不到生产别名，但生产 URL 返回 HTTP 200 且新页面内容正确；未把「未知」写成「已验证」。
