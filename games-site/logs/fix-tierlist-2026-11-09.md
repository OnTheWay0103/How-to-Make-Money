# FIX-TIERLIST-2026-11-09 — 空 tier-list 占位页修复

> 任务：QA-DEEP 2026-11-09 发现 `lightyearfrontierwiki` / `sulfurwiki` 的 `/tier-list` 是模板空页
> （`PRIORITY_TIERS = []`，只渲染 “The ranking is being built.”），却以 sitemap priority 0.8 提交。
> 本任务只改这两个站的 `/tier-list` 内容层，不碰其他站、不碰广告/GA/配置。

## 基线（修复前，线上实测 2026-11-09）

| 站点 | URL | HTTP | H1 | 占位文案 |
|---|---|---|---|---|
| lightyearfrontierwiki | https://lightyearfrontierwiki.vercel.app/tier-list | 200 | 1 | 命中 “being built” |
| sulfurwiki | https://sulfurwiki.vercel.app/tier-list | 200 | 1 | 命中 “being built” |

证据：`dig @1.1.1.1 +short <host> A` 取真实 IP + `curl --http1.1 --resolve`，两页均返回 200 且正文含
`The ranking is being built.`

## 改动文件

- `lightyearfrontierwiki/app/tier-list/page.tsx`
- `sulfurwiki/app/tier-list/page.tsx`
- `.agent/deploy-log.jsonl`（追加 2 条 ok 记录）
- 本报告 `.agent/fix-tierlist-2026-11-09.md`

未改动：`lib/adsterra-zones.ts`、`lib/seo-config.ts`、广告组件、GA、路由、sitemap、`robots.ts`。
未执行 git commit / push（按任务要求交主 Agent 统一提交）。

---

## 1. lightyearfrontierwiki — Lightyear Frontier

### 页面定位

Lightyear Frontier 没有职业、武器稀有度或战斗梯度，按「战力」排名只能是编造。页面改为
**进度优先级**：衡量「一个解锁能替玩家省掉多少重复劳动 ÷ 解锁成本」。层级依据三类官方信息：
工具副能力的 Mk 解锁点、Milestone 4 起的自动化、以及官方公布的吞吐规则（Storage Outputs /
Resource Filters / 批量加工）。

### 分层结果（4 层）

| 层 | 项目 | 排序依据 |
|---|---|---|
| S | Seed Shooter Mk 2 (Lock-On)、Mk 4 (Seed Stacking)、Automation Pipes at Milestone 4 | 直接消除「逐墩播种」和「逐台喂料」两个最大重复成本 |
| A | Spike Saw Mk 2 (Sweep)、Vacuum Harvester Mk 2 (Harvest Vortex)、Irrigation Hose Mk 2 (Hydro Splash)、Sprout Cannon Mk 2 (Volley)、Sawmill / Mineral Crusher | 大范围工具副能力 + 把已搬运的原木/石块转成可用材料 |
| B | Fertilizer Infuser II、Mulch / Fertilizer、Storage Shed II / Silo III、Eco Driving、Grinder II / Furnace II / Oil Presser II | 产量、仓储、燃料与批量加工；Eco Driving 为官方公布的 -20% 燃料 |
| C | Appearance、Skyblazer、Decorative constructs、Extra Mech Sets | 外观与机动性，不提高产出；Skyblazer 是 Milestone 13/14 奖励，设计上就是后期 |

页面正文另写：What This List Measures、How to Read the Tiers、每层解释、Common Mistakes、
What Is Not Ranked、Sources、Update Log。未公布的数值（完整里程碑表、燃料消耗/容量、配方数量、
Grinder III 倍率）明确写 “not published”，没有猜数。

### 来源（抓取日期 2026-11-09）

| 类型 | 来源 | URL | 关键内容 |
|---|---|---|---|
| 官方 | Steam 公告 — 1.0 OUT NOW! | https://store.steampowered.com/news/app/1677110/view/1848557880480056 | Milestones 13/14、Seed Stacking、Milestone 4 自动化、Automation Pipes、Storage Outputs、Resource Filter、3 个 Auto Craft 配方、Eco Driving -20%、Skyblazer |
| 官方 | Steam 公告 — 1.0 Farming & Tool Improvements | https://store.steampowered.com/news/app/1677110/view/1844751498224966 | Seed Shooter Lock-On（Mk 2）/ Seed Stacking（Mk 4）、Spike Saw Sweep、Vacuum/Irrigation/Sprout Mk 2、Mulch vs Fertilizer、Fertilizer Infuser II |
| 官方 | Steam 公告 — 1.0 Automation Improvements | https://store.steampowered.com/news/app/1677110/view/1843481262695648 | 自动化从 Milestone 4 开始、Automator → Automation Pipes、Storage Outputs、Resource Filters、单台最多 3 个 Auto Craft 配方 |
| 官方 | Steam 公告 — 1.0 Building, Constructs & Decorations | https://store.steampowered.com/news/app/1677110/view/1847286114036898 | 1.0 制造台等级清单（Furnace III / Grinder III / Mineral Crusher II / Sawmill II / Silo III / Storage Shed II / Fertilizer Infuser II 等）、Homestead Swiftness、Eco Driving |
| 官方 | Steam 公告 — 1.0 Progression and Delivery Overhaul | https://store.steampowered.com/news/app/1677110/view/1846651706681945 | Milestones 13/14 含新配方、制造台等级、Mods、Skyblazer、Tool/Transform Mk、新 Mech set；解锁重排 |
| 官方 | 官方网站 | https://lightyearfrontier.com/ | 官方玩法概述（farm with a mech） |

抓取方式：`api.steampowered.com` 用 `dig @1.1.1.1` 取 IP + `curl --resolve` 调
`ISteamNews/GetNewsForApp`（appid 1677110）取公告原文；`lightyearfrontier.com` 同样 `--resolve` 直连。
本机 `store.steampowered.com` 商店 API 本轮连接超时、`steamcommunity.com` 被 DNS 污染，因此**没有**
把商店 API 当本轮来源；公告内容取自 Steam News API，链接为公告永久链接。
两条独立来源面：Steam 官方公告（多篇）+ 开发商官网，满足「≥2 独立来源且 ≥1 官方」。

### 字数

构建产物 `main` 区域 1,786 词（含层级说明、误区、Sources）；正文散文 >1,200 词。

### 验证

| 检查 | 命令 | exit code |
|---|---|---|
| 构建 | `pnpm install && pnpm build` | 0 |
| SEO（本地） | `node scripts/seo-check.mjs --site lightyearfrontierwiki` | 0（ERROR 0 / WARN 1：canonical 静态页，已知缺口） |
| 广告位（本地） | `node scripts/check-ad-slots.mjs lightyearfrontierwiki` | 0 |
| SEO（线上） | `node scripts/seo-check.mjs --site lightyearfrontierwiki --live` | 0（ERROR 0 / WARN 12；tier-list 无专属 WARN） |
| 广告位（线上） | `node scripts/check-ad-slots.mjs --live lightyearfrontierwiki` | 0 |

### 部署与线上验证

- `vercel --prod --yes` exit 0
- Deployment ID：`dpl_Fvz7QodFs9ZWg7fXNWmHH5dVdUG8`
- Deployment URL：https://lightyearfrontierwiki-e51wva7vg-zhaoq0103s-projects.vercel.app
- Production alias：https://lightyearfrontierwiki.vercel.app（`vercel inspect` 显示 Aliases 指向本次部署）
- 线上 `/tier-list`：HTTP 200，H1 = 1，`being built` 命中 0
- 内容级命中：`Seed Shooter Mk 2` 4、`Eco Driving` 14、`accessed 2026-11-09` 6
- 首次部署 `dpl_C7CTyYDvj1Cvwuds1Fvi2pyAvpEv` 已被本次部署取代（首次部署后补了一处来源表述，
  见「备注」）。

---

## 2. sulfurwiki — SULFUR

### 页面定位

SULFUR 的官方 wiki 公布了口径基础伤害、武器类别倍率、附魔槽与耐久规则，但没有覆盖全部 60+ 枪械的
完整 DPS 表，而且明确写着品质只影响视听、不影响数值。因此按「稀有度」或「DPS 榜」排名都站不住。
页面改为**开荒进度优先级**：按取得成本、耐久税、以及「这件东西能解决多大问题」三项排序。

### 分层结果（4 层）

| 层 | 项目 | 排序依据 |
|---|---|---|
| S | Muzzle Oil、Baptismal Font (10 Stamps)、Weapon level 5 | 便宜、通用、不新增耐久税；Muzzle Oil 明说不增加耐久损耗；Font 让后续实验可逆；5 级开满 5 槽 |
| A | Scroll of Light、Add Damage Oil、Reflex Sight、Assault Scope、A12C Muzzle Brake | 强而通用但各有条件：Light 转轨道炮但 -25% 射速；Add Damage 是 +15 flat；瞄具加 ADS 暴击；枪口制退 -35% 后坐 |
| B | Embers/Plague/Surge/Earth/Nature/Frostbite 卷轴、Gold Laser Sight、Priming Bolt、Insurance | 情境性或昂贵：元素卷轴保留基础伤害但要配枪；Gold Laser 稀有；Priming Bolt 省弹省耐久；Insurance 10,000 SULF Coins 且一次性 |
| C | Big Oil、Hyper Lead Oil、Multishot Oil、Gun Crank | 数字大但有硬伤：Big Oil / Hyper Lead 分别把 bullet drop ×20 / ×40；Multishot -70% 伤害；Gun Crank 只自动化扳机，不改变 action 或射速 |

页面另写：What This List Measures、How to Read the Tiers、每层解释、The Durability Tax and the 12Ga Rule
（1.0 起 12Ga 的 flat 伤害修正 ÷8）、Common Mistakes、What Is Not Ranked、Sources、Update Log。
版本口径写当前补丁 **1.0.5（2026-11-05）**，没有把旧版 1.0.2 当现状。

### 来源（抓取日期 2026-11-09）

| 类型 | 来源 | URL | 关键内容 |
|---|---|---|---|
| 官方 | Steam 公告 — SULFUR 1.0 OUT NOW | https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1847920302230896 | 1.0 发售、60+ 枪械、完整附魔系统与 5 张新组合卷轴、价格升至 $29.99、全平台 |
| 官方 | Steam 公告 — Patch Notes 1.0.5 | https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1848664643341518 | 当前版本 1.0.5（2026-11-05） |
| 官方 wiki | Weapons | https://sulfur.wiki.gg/wiki/Weapons | 口径基础伤害、类别倍率、品质不影响数值、耐久/修理 |
| 官方 wiki | Enchantments | https://sulfur.wiki.gg/wiki/Enchantments | 最多 5 槽、每附魔 +1 耐久/发（上限 6）、每枪仅 1 张卷轴、12Ga flat 伤害 ÷8、Scroll of Light 数值 |
| 官方 wiki | Gameplay | https://sulfur.wiki.gg/wiki/Gameplay | 武器等级 XP 阈值 50/125/313/782/1,954，每级 1 槽 |
| 官方 wiki | Oils | https://sulfur.wiki.gg/wiki/Oils | 油通常一利一弊；flat 先算、百分比后算 |
| 官方 wiki | Attachments | https://sulfur.wiki.gg/wiki/Attachments | 四类附件、Weapon Workbench 拆除、Gold Laser +20% 暴击 |
| 官方 wiki | Arthur | https://sulfur.wiki.gg/wiki/Arthur | Baptismal Font 10 Stamps |
| 官方 wiki | Baptismal Font | https://sulfur.wiki.gg/wiki/Baptismal_Font | 10 Stamps 购买；拆附魔费用从 50 SULF Coins 起、每次使用后上涨 |
| 官方 wiki | Muzzle Oil | https://sulfur.wiki.gg/wiki/Muzzle_Oil | Muzzle Velocity +200%，不增加耐久损耗，sell 125 |
| 官方 wiki | Add Damage Oil | https://sulfur.wiki.gg/wiki/Add_Damage_Oil | Damage +15 flat，sell 250 |
| 官方 wiki | A12C Muzzle Brake | https://sulfur.wiki.gg/wiki/A12C_Muzzle_Brake | Recoil -35% |
| 官方 wiki | Reflex Sight / Assault Scope | https://sulfur.wiki.gg/wiki/Reflex_Sight | Reflex +15% ADS 暴击；Assault 4x、+20% ADS 暴击 |
| 官方 wiki | Priming Bolt | https://sulfur.wiki.gg/wiki/Priming_Bolt | 全自动改半自动、+10% 伤害、-0.1 spread，省弹省耐久 |
| 官方 wiki | Insurance | https://sulfur.wiki.gg/wiki/Insurance | 死亡返还武器、一次性、买价 10,000 / 卖价 5,000 |
| 官方 wiki | Big Oil | https://sulfur.wiki.gg/wiki/Big_Oil | +35 伤害、+25% 弹体、drop ×20、弹速 -20% |
| 官方 wiki | Hyper Lead Oil | https://sulfur.wiki.gg/wiki/Hyper_Lead_Oil | +40% 伤害、drop ×40、弹速 +100% |
| 官方 wiki | Multishot Oil | https://sulfur.wiki.gg/wiki/Multishot_Oil | -70% 伤害、+200% 弹数、+40% spread |

抓取方式：`dig @1.1.1.1` + `curl --resolve` 调 `sulfur.wiki.gg/api.php`（MediaWiki API，带自定义
User-Agent 避开 429）；Steam 公告用 `ISteamNews/GetNewsForApp`（appid 2124120）取原文。
两条独立来源面：Steam 官方公告 + 官方社区 wiki（wiki.gg），满足「≥2 独立来源且 ≥1 官方」。

### 字数

构建产物 `main` 区域 2,382 词（含层级说明、耐久税、误区、Sources）；正文散文 >1,400 词。

### 验证

| 检查 | 命令 | exit code |
|---|---|---|
| 构建 | `pnpm install && pnpm build` | 0 |
| SEO（本地） | `node scripts/seo-check.mjs --site sulfurwiki` | 0（ERROR 0 / WARN 1：canonical 静态页，已知缺口） |
| 广告位（本地） | `node scripts/check-ad-slots.mjs sulfurwiki` | 0 |
| SEO（线上） | `node scripts/seo-check.mjs --site sulfurwiki --live` | 0（ERROR 0 / WARN 10；tier-list 无专属 WARN） |
| 广告位（线上） | `node scripts/check-ad-slots.mjs --live sulfurwiki` | 0 |

### 部署与线上验证

- `vercel --prod --yes` exit 0
- Deployment ID：`dpl_8w3fUhit3uerK3iKx9ZjEespuxCq`
- Deployment URL：https://sulfurwiki-cqj8s92wd-zhaoq0103s-projects.vercel.app
- Production alias：https://sulfurwiki.vercel.app（`vercel inspect` 显示 Aliases 指向本次部署）
- 线上 `/tier-list`：HTTP 200，H1 = 1，`being built` 命中 0
- 内容级命中：`Baptismal Font` 13、`Hyper Lead` 15、`durability tax` 9、`accessed 2026-11-09` 18
- 首次部署 `dpl_GHSgjjXVsywjYLLM7KGoXF8H71qJ` 已被本次部署取代（首次部署后补了 Baptismal Font
  来源条目，见「备注」）。

---

## 完成标准对照

- [x] 两站线上 `/tier-list` 不再出现 “The ranking is being built.”
- [x] 两页均有可辩护的分层（每层写明衡量的是进度优先级）与官方来源
- [x] `pnpm build` / `seo-check` / `check-ad-slots` 全部 exit 0（本地 + 线上复验）
- [x] 部署记录已追加到 `.agent/deploy-log.jsonl`（ts/site/commit/status/url）
- [x] 未删除页面、未加 noindex、未改路由、未动广告/GA/配置、未用 npm、未 commit/push

## 备注

- 执行期间仓库 HEAD 被其他进程推进（`2111267` → `2552efc`，另有其他站在并发改稿）；本报告所有检查在
  `2552efc` 上复跑过，仍全部 exit 0。`scripts/seo-check.mjs` 的 S-PLACEHOLDER 规则调整不是本任务做的。
- 两站各部署了 2 次：第 1 次上线后核对来源，补齐了 SULFUR 的 Baptismal Font 条目、并把 Lightyear 的
  一处未列来源的 5x 吞吐数字改为「官方未公布倍率」的表述；第 2 次为最终生产版本，报告中的 ID/URL 均为最终版。
- 两站 `/tier-list` 的 `metadata.title` / `description` 长度：Lightyear 50 / 157，SULFUR 49 / 149，
  均在 40–60 / 140–160 口径内。
- 两站均保留原有 “Editorial judgment” 声明；页面组件只含 1 个 `<h1>`。
- 未使用 `next/font/google`；字体仍为 geist 自托管。
