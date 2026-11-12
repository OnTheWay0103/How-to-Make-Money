# EXPAND-2026-11-04 — shiftatmidnightwiki

- 状态：**成功**
- 站点：`shiftatmidnightwiki`（Shift At Midnight）
- 新页 slug：`traps-guide`
- 标题：Shift At Midnight Traps: Bear, Stun Mine & Flame Trap（53 字符）
- description：157 字符
- 文件：`shiftatmidnightwiki/content/guides/traps-guide.md`
- 线上：https://shiftatmidnightwiki.vercel.app/guides/traps-guide

## 1. 所选玩家问题

**「Shift At Midnight 到底有哪几种陷阱？熊夹、眩晕地雷、火焰陷阱分别有什么用，什么时候该买、该放在哪？」**

选题依据（三条同时成立才写）：

1. **有真实玩家需求与反馈**：多个独立攻略站为同一个问题单独成篇（Destructoid「All traps」、AllThingsHow「Every Trap and When to Use It」、Niche Game Guides「Traps Guide」、GamesHorizon、Sportskeeda），说明这是持续被搜索的具体问题，不是我们臆想的长尾。玩家评价侧也有对应痛点：Steamyze 的评测聚合把难度尖峰、机制不清列为负评主题，HowLongToBeat 玩家评价提到 Night 7–8 与最后一夜难度跳变；陷阱是这几夜最直接的应对手段。
2. **具体**：不是泛泛的「生存攻略」，而是「三种陷阱的角色差异 + 购买时点 + 放置点位 + 金额纪律」。
3. **站内未覆盖**：站内 40 篇没有陷阱专页。`entity-survival-guide` 只有一节「Trap Placement」且明确写「具体陷阱类型未公开」；`stealth-guide` 只有一节「Trap Placement」；`weapons-guide` 只在 Pro Tips 提一句「scatter traps in advance」；`money-guide` 只在花钱顺序里提「Traps first」。没有任何一篇回答「三种陷阱分别是什么、什么时候买、放哪」。

**查重结论**：`traps-guide` 与 `entity-survival-guide`（实体猎杀流程）、`stealth-guide`（躲避路线）、`weapons-guide`（武器与工具）意图不同——本页只答陷阱选择与布置。为避免与旧页冲突，同步把 `entity-survival-guide` 的「具体陷阱类型未公开」改为「官方未命名类型」，并链接到新页。

**采集限制（如实记录）**：本轮 `site:reddit.com` 与 `site:steamcommunity.com/app/3722330` 的讨论区检索几乎没有可索引结果（只命中一条葡萄牙语本地化帖），Steam 评测 API 对本机返回 302/HTML。因此反馈证据采用：官方公告（陷阱/熊夹）+ 多家独立攻略站同题成篇（需求信号）+ 评测聚合站与 HLTB 玩家评价（难度痛点）。未把攻略站正文当事实来源，只当需求证据。

## 2. 玩家反馈与素材来源（真实来源 + 抓取日期）

| 来源 | 层级 | URL | 日期 | 关键内容 |
|---|---|---|---|---|
| Shift At Midnight Steam 商店页 | Official | https://store.steampowered.com/app/3722330/ | 2026-11-04 抓取 | 功能列表含「Barricade the doors, place traps, and find a place to hide」；确认 13 个随机生成的班次、Bun Muen / Kwalee、2026-07-22 发售；未命名具体陷阱、无价格/伤害 |
| Steam 公告「30 NEW CUSTOMERS + MORE」 | Official | https://steamcommunity.com/games/3722330/announcements/detail/1842212951313679 | 2026-09-01 | 「Added 2 bear traps and 2 planks in the storage room for the first shift of ENDLESS MODE」「Can now purchase 3 additional bear traps instead of 2」；官方唯一点名过的陷阱类型是 bear trap |
| All traps in Shift at Midnight and how to use them（Destructoid） | Community | https://www.destructoid.com/all-traps-in-shift-at-midnight-and-how-to-use-them/ | 2026-11-04 抓取 | 三种陷阱：bear trap「Cheapest; useful from the earliest nights」「Snaps shut on any enemy that walks into it」；stun mine「Mid cost; hold until around night eight」「Stuns every animal and enemy caught in its radius」；flame trap「Most expensive; reserve for final events」「highest damage」；无数字价格/伤害 |
| Shift at Midnight: Every Trap and When to Use It（AllThingsHow） | Community | https://allthings.how/shift-at-midnight-every-trap-and-when-to-use-it/ | 页面更新 2026-07-27；2026-11-04 抓取 | 购买时点：早期/中期靠熊夹；「Before night eight, the hunts you face rarely need them」；火焰陷阱留给每班最后事件；点名 Hunters/Brutes/Phantom/Fast Red Creature/fake bus driver |
| Shift At Midnight: Traps Guide（Niche Game Guides） | Community | https://nichegameguides.com/games/shift-at-midnight/traps/ | 页面更新 2026-08-22；2026-11-04 抓取 | 三个外部入口：front door / bathroom / back door；「one trap per approach path」；「a trap in a doorway hits everyone who passes」；保护 back room、覆盖 register；陷阱会 spent/destroyed |
| Shift At Midnight Steam Reviews 聚合（Steamyze） | Community | https://steamyze.com/games/3722330/shift-at-midnight/ | 2026-11-04 抓取 | 负评主题含难度尖峰与机制不清；「difficulty spike at night 7-8 makes solo play overwhelming」；仅作痛点信号，不作事实来源 |
| HowLongToBeat 玩家评价 | Community | https://howlongtobeat.com/game/170543 | 2026-11-04 抓取 | 玩家评价提到「almost all of them are easy except for the last one, which scales up way too drastically」；仅作痛点信号 |

## 3. 写作与事实分级

- 正文：约 **1,426 词**（clean token 计数，任务口径 800–1500），1 个 H1，首段 55 词，站内链接 11 条。
- 事实分级：官方只确认「陷阱是核心防御工具」和「熊夹存在/可购买」；眩晕地雷、火焰陷阱、相对价格、敌人匹配均标 `[Community]`，并明确写「官方不发布价格、伤害、眩晕时长，不要信精确数值表」。
- 未写任何精确价格、伤害数字、眩晕秒数；未声称官方命名了 stun mine / flame trap。

## 4. QA 结果

- Build：`pnpm build` exit 0，路由表出现 `/guides/traps-guide`。
- SEO 本地：`node scripts/seo-check.mjs --site shiftatmidnightwiki` → exit 0，ERROR 0。
- SEO 线上：`node scripts/seo-check.mjs --site shiftatmidnightwiki --live --report .agent/seo-fix-shiftatmidnightwiki.md` → exit 0，ERROR 0 / WARN 97（均为存量长度/canonical/词数口径，按 2026-10-29 决定不处理）。正文压到 1,426 词后重新部署，再次复跑线上检查 → 仍 exit 0，ERROR 0 / WARN 97。
- 广告位：`node scripts/check-ad-slots.mjs shiftatmidnightwiki` → exit 0。
- QA quick：PASS。无其他游戏名残留、无 AdsterraSlot、related 块状数组、H1=1、无编造专有名词。
- 一致性修正：`entity-survival-guide.md` 原「Specific trap types... not publicly documented」与新增页冲突，改为「Official material does not name trap types... Community guides now describe three trap types」并链接新页。

## 5. 部署与线上验证

- 部署：`./deploy-wiki-site.sh shiftatmidnightwiki` → exit 0。首次部署 `https://shiftatmidnightwiki-cszhe59ft-zhaoq0103s-projects.vercel.app`；正文压到 1,426 词后 `pnpm build` exit 0 并二次部署 `https://shiftatmidnightwiki-bw2j3nc1y-zhaoq0103s-projects.vercel.app`，两次 alias 均为 `https://shiftatmidnightwiki.vercel.app`。
- 线上验证（二次部署后复验，dig @1.1.1.1 + curl --resolve，规避本机 DNS 污染）：
  - `GET /guides/traps-guide` → HTTP **200**（71,353 B），title 正确，`<h1>` 数量 **1**，正文命中 Stun mine / Flame trap / Official material confirms / one trap per approach path。
  - `GET /sitemap.xml` → HTTP 200，49 个 `<url>`，包含 `guides/traps-guide`。
  - `GET /ads.txt` → HTTP 200。
- URL：https://shiftatmidnightwiki.vercel.app/guides/traps-guide
