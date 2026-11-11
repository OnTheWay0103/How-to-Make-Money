# 每日扫描 2026-11-11

> 窗口：最近 30 天（≥ 2026-10-11）｜预筛：评测 ≥ 10｜闸门：独立词 ≥ 20 且 攻略型词 ≥ 15｜P < 3（探测值是下界，SERP 品牌站另算）｜产能闸 5

## 计数

| 抓到 | 有受众 | 评测不足 | 未发售 | 已采词 | 过闸1 | 可建 |
|---:|---:|---:|---:|---:|---:|---:|
| 3000 | 580 | 2357 | 0 | 12 | 3 | 3 |

## 建站队列

| # | 游戏 | appid | 发售 | D+ | 评测 | 独立词 | 攻略型词 | 攻略型占比 | P |
|--:|---|---:|---|--:|--:|--:|--:|--:|--:|
| 1 | Phantom Blade Zero | 4115450 | 2026-10-28 | 13 | 8890 | 173 | 58 | 32.2% | 0.5 |
| 2 | Silica | 1494420 | 2026-11-03 | 7 | 3700 | 149 | 30 | 19.9% | 0 |
| 3 | Godzilla: Destroy All Monsters Melee Remastered | 4251460 | 2026-11-03 | 7 | 1327 | 79 | 16 | 19.3% | 0 |

## 差一点

- ArcheAge Chronicles（评测 1861，独立词 103，攻略型词 14，P=—，攻略型词 14<15）
- Football Life Simulator（评测 1769，独立词 67，攻略型词 14，P=—，攻略型词 14<15）
- Terrible Lizards（评测 1177，独立词 59，攻略型词 8，P=—，攻略型词 8<15）
- Scam Line（评测 1180，独立词 50，攻略型词 5，P=—，攻略型词 5<15）
- Queen's Domain（评测 3549，独立词 38，攻略型词 8，P=—，攻略型词 8<15）
- Horses of Hoofprint Bay（评测 1330，独立词 27，攻略型词 5，P=—，攻略型词 5<15）
- ROB RUN（评测 7573，独立词 27，攻略型词 2，P=—，攻略型词 2<15）
- Potato Please（评测 1906，独立词 22，攻略型词 0，P=—，攻略型词 0<15）
- Can 'Em All（评测 1867，独立词 4，攻略型词 0，P=—，词不足 4<20）

## 待主 Agent 复核（脚本做不了的部分）

**闸门 2 只做了域名探测，探测看不见 Fextralife / Game8 / IGN Wiki / Fandom 的专属 hub，是下界。**
对队列里每个候选 MUST 再跑 1 条 WebSearch `{游戏名} wiki`，把命中的专属 hub 记厚站，
按 `P = max(探测, SERP)` 复核；`P ≥ 3` 的从队列里划掉并写明证据。

**闸门 3 MUST 人工扫一眼词表**：通用词品牌（Silica / BULWARK / Dream / Rise）会把非游戏词算进攻略型分类。
---

## 主 Agent 复核结果（2026-11-11 当天补跑，闸门 2 取 max）

> 脚本只做了域探测（下界）。以下每个候选补跑 1 条 WebSearch `{游戏名} wiki`，`P = max(探测, SERP)`。

| 候选 | 探测 | SERP | P | 结论 |
|---|---:|---:|---:|---|
| Phantom Blade Zero | 0.5（`phantombladezero.wiki` 18 页薄） | 3.5（Fextralife + Game8 + IGN Wiki 三家该游戏专属 hub） | **3.5** | **跳过**（≥3）。当日曾按探测误建脚手架，已完整回滚：GA4 属性 `563525556` 删除、`dashboard/lib/sites.ts` 与 `.agent/ga4-ids.json` 还原、目录删除、飞书人工表行 `reczz28Y2CpA99iV` 删除并复核为 0 行 |
| Silica | 0 | — | 0 | **跳过**（撞名）。30 个「攻略型词」里 25 个是 `osha silica guidelines` / `silica waste code` 这类二氧化硅粉尘规范，不是游戏词 |
| Godzilla: DAMM Remastered | 0.5 | 2（`godzilladestroyallmonsters.wiki` 34 条 sitemap 厚站 + games.gg hub） | **2** | **建站**（<3）→ `godzillameleewiki` 已由 04:00 轮建成 |
| Find The Needle（14 天/≥30 评测复扫） | 1 | — | 1.5 | **跳过**（撞名）。117 独立词里约一半是 Roblox 同名游戏（`find the needle in the haystack roblox` 一类） |
| ZED ZONE（14 天/≥30 评测复扫） | 0.5（`zedzone.wiki` 0） | 1.5（wikily.gg 厚站 + Fandom 薄站） | **1.5** | 过闸但攻略型词仅 16、独立词 49、噪声 45.6%，闸门 3 素材薄 → 当日不建，窗口滚动后重扫 |

**当日产能**：建 1 站（Godzilla），跳 3 个（1 个竞争、2 个撞名），余 1 个（ZED ZONE）留窗口。

---

## 候选分析员复核（R2）

> 执行人：候选分析员（岗位卡 `docs/agents/22`、Profile `docs/agents/23`）｜执行日 2026-11-11
> 方法：过闸门 1 的每个候选补跑 1 条 WebSearch `{Game} wiki`（英文），按「该游戏专属 hub」计厚/薄站，`P = max(探测, SERP)`；
> 探测与 SERP 的 URL 条数用 `curl --resolve` 直接读 sitemap 复验。取不到的一律写「不可判定」，未估算。

### P 表（三闸复核）

| 游戏 | 探测 P | SERP P（命中的专属站 + URL） | max P | 结论 |
|---|---:|---|---:|---|
| Phantom Blade Zero | 0.5（`phantombladezero.wiki` 18 条 sitemap，薄；`phantombladezero.wiki.gg` 401 不可读） | **3.0**：Game8 `https://game8.co/games/Phantom-Blade-Zero`（厚）、Fextralife `https://phantomblade0.wiki.fextralife.com/New+Player+Help`（厚）、IGN Wiki `https://pl.ign.com/phantom-blade-zero/77090/`（厚） | **3.0** | **跳**（≥3）。主 Agent 记的是 3.5，我复核为 3 个厚站 = 3.0（差的 0.5 可能来自 vandal 的西语指南 hub 或探测段，未核实），**结论不变**；另 RPS `rockpapershotgun.com/phantom-blade-zero-all-weapons-how-to-get` 是单篇，不计 |
| Silica | 0（`silica.wiki` 000、`silica.wiki.gg` 401、`silicawiki.com` 000，全部不可读，不计分但留痕） | 0：无该游戏专属 hub（Wikipedia `Silica_(video_game)`、Giant Bomb 条目为通用百科/数据库，不计；官方站 `silicagame.com` 不是攻略站） | **0** | **跳**（撞名 + 已有站）。① 30 个「攻略型词」里可归因的只有约 4–5 个（`silica game guide` / `silica beginner guide` / `silica tips and tricks` / `silica alien guide`），Codes 6/6 是 `silica hazard codes` / `silica waste code`，Guide/Beginner 13 里 9 个是 OSHA / MOL / NIOSH 粉尘规范与 `silica guide ac origins`（刺客信条）；② 目录 `silicagamewiki/` 已于 2026-11-04 建成 8 篇并注册进 `dashboard/lib/sites.ts`（commit `505c139`），**本来就不能再建** |
| Godzilla: DAMM Remastered | 0.5（扫描器）/ 主 Agent 记录 2（`godzilladestroyallmonsters.wiki` 34 条 sitemap 厚 + games.gg hub） | 本轮 SERP 未返回该游戏专属 wiki（PlayStation Blog 单篇、games.gg 指南、Gematsu/Digital Foundry 数据库页，均不计） | 2（沿用主 Agent 记录，未重判） | **已建**：`godzillameleewiki` 2026-11-11 上线，不作为本轮建站对象；仅留痕 |
| Find The Needle | 1.0（`findtheneedle.wiki` 60 条 sitemap，厚 —— 但实测是 **Roblox 版** wiki：标题「Find the Needle! Wiki & Roblox Gameplay Guides」，4 语种） | **2.0**：`findtheneedlee.wiki` 46 条（厚，Roblox 版）、`find-the-needle-wiki.wiki` 3 条（薄，Roblox 版）、`find-the-needle-game.wiki` 无 sitemap（薄，Roblox 版）；robloxdatabase.com 非 wiki 不计 | **2.0** | **跳**（撞名兜底，见下） |
| ZED ZONE | **1.0**（`zedzone.wiki` 实为**厚站**：`/sitemap-index.xml` → `/sitemap-0.xml` 共 **50 条** URL，英/中双语，覆盖 maps/items/bosses/weapons/skills/console commands/multiplayer/vehicles/patch notes。扫描器只读 `/sitemap.xml` 得 404 → 误记 0.5） | **1.5**：`https://wikily.gg/zed-zone/`（厚：buildings/enemies/attachments，多语种，数据更新到 2026-11-07）+ `https://zed-zone.fandom.com/wiki/Zed_Zone_Wiki`（薄：主页面 + Food 等分类页，未取到页数，按 0.5）。无 Fextralife / Game8 / IGN Wiki 专属 hub；gamewith.jp 是媒体数据库页，不计 | **1.5** | **建** |

### 撞名逐条复核（不采信旧结论，只认证据）

- **Phantom Blade Zero**：无撞名。词表 173 独立词里只有 `phantom blade 0` / `phantom forces` / `phantom assassin` 一类被脚本剔除，剩余全部可归因。
- **Silica**：**同意旧结论，且旧理由成立**。除粉尘规范外，`sao characters silica`（刀剑神域）、`silica guide ac origins`、`silica genshin`、`pax silica`（菲律宾电子烟）都在词表里。可写攻略词 < 10。另查出更硬的事实：**站已建成**，旧结论漏了这条。
- **Find The Needle**：**部分推翻旧结论的量级，但同意「跳」。**
  - 旧说法「117 独立词里约一半是 Roblox」**偏高**。逐条数：Codes 4/4 是 Roblox；How-to 15 条里 5 条属别的游戏（`ac valhalla` / `dti` / `in roblox` / `haystack roblox` / 通用 haystack）；Info 58 条里约 8 条是 `in the haystack` / `roblox` 命名；Co-op 16 条反而大多是 Steam 版的联机 mod（`co op mod` / `multiplayer github` / `multiplayer mod`）。合计可剔除约 20–25 条（**约 18%**，不是一半），**剔除后攻略型词仍有约 30 个，闸门 1 数字上过线**。
  - 真正拦住它的是**品牌归属**：`Find The Needle` 这个名字在 Google 上属于 Roblox 同名游戏（RobloxDatabase 记 ~640 万访问、2026-08-22 上线），品牌 SERP 的 4 个专属 wiki 域名**全部是 Roblox 版**，探测到的那条「厚站」也是 Roblox 版。Steam 版（appid 5160800，单机，PC only）没有自己的 wiki。
  - 后果是**高价值页面全废**：Codes 页（4 词）100% 是 Roblox 的、我们写不了；`ps5` / `xbox` / `can you play on ps5` 一类平台词（约 10 条）也是 Roblox 的（Steam 版只有 Windows）；`in the haystack` 命名同样指向 Roblox。剩下能写的只有 新手 / 核心机制（传送带、eco bricks、hatch）/ 赚钱成长 / 演示版 FAQ / 联机 mod 五簇，页型只剩 4 类，**codes 与 tier list 两个主力页型整块缺失**。
  - 结论：按闸门 3 的撞名兜底判 **跳**。这不是数字红线（数字过线），是「这个名字的品牌查询与最赚钱的页型都不属于这款游戏」。**如果主 Agent 认为该兜底过严，FTN 按字面三闸也能过、且产能闸会排第一（117 词）——这是需要主管决策的边界，我不替它升降闸门。今日默认结论不因此改变。**

### 闸门 3（内容可写）复核

| 候选 | 页型覆盖 | 素材（≥2 独立源含 ≥1 官方） | 判定 |
|---|---|---|---|
| Phantom Blade Zero | 够（Boss 29 词 / 角色 / 武器 / 新手 / FAQ） | 够（Game8 + Fextralife + IGN + Steam/PS Store） | 不适用（闸门 2 已拦） |
| Silica | 不够（可归因词 ≈5） | 够 | 不过 |
| Find The Needle | 4 类（新手 / 核心机制 / 成长 / FAQ），缺 codes、tier list | 够（Steam 商店页 appid 5160800 + EA FAQ + 官方预告 + demo 5165210） | 撞名兜底不过 |
| ZED ZONE | 够：新手 6 / 生存核心 3 / 建造 2 / 物品装备 5 / 成长 2 / 控制台 4 / 多人 3 / 发售 FAQ 9 → **≥8 页可填，5 类页型有词** | 够（Steam 商店页 + Steam 官方公告/更新日志 + 官方预告片，见下简报；3.5 年 EA 累积 200+ 可制作物、60+ 技能、40+ 配件、12 种作物、10 个新区） | **通过**（旧记「素材薄」不成立，予以推翻） |

### 结论

**今天建 ZED ZONE**（`zedzonewiki`）。三闸全过、`P = max(探测 1.0, SERP 1.5) = 1.5 < 3`、目录 `zedzonewiki/` 不存在且 `dashboard/lib/sites.ts` 无注册。

风险留痕（不改变结论，交主 Agent 知悉）：
1. 竞争不是 1.5 那么干净——有**两个厚站**（`zedzone.wiki` 50 条 URL 英/中双语、`wikily.gg/zed-zone` 多语种），且 `zedzone.wiki` 的页面与我们计划的 8 页矩阵几乎 1:1 重合（beginner / base-building / boil-water / bosses / item-list / skills / weapons / console-commands / multiplayer / vehicles / patch-notes）。规则按 `max` 不按 `sum` 计，两段相加是 2.5，仍 <3；但写作时必须做差异化，不能照抄同构。
2. ZED ZONE 是 2023-03-30 EA、2026-11-05/06 转 1.0，不是全新游戏；`zed zone 2024` 一类旧词说明 Suggest 里沉淀了老搜索。
3. 攻略型词 16 个，**刚好等于门槛**（≥15）；其中 `zed zone cheat codes` / `character creation` 两条偏弱，其余 14 条都是生存类硬词（base building / how to boil water / how to sleep / weapons / vehicles / multiplayer / best build / beginner guide）。

### 建站简报（交主 Agent / 建站协调员）

**游戏**：ZED ZONE（官方写法全大写，Steam 标题即 `ZED ZONE`）
**appid**：1211600（demo/playtest 同 appid 分支）
**发售日**：1.0 = 2026-11-05 / 11-06（多源不一致：扫描器记 2026-11-06 = D+5；dlcompare 多语种报道写 11-05。**以 Steam 商店页为准，建站前复核**）；EA 首发 2023-03-30
**平台**：Windows（SteamDB 记录仅 Windows；无主机版）
**开发商**：Leven Liu
**发行商**：INDIECN
**价格**：$11.99 标准价，1.0 首发 40% 折扣 $7.19（据 SteamDB / dlcompare，折扣至 2026-11-19）。**本机 `store.steampowered.com` 直连超时，价格未从官方页读到，建站前 MUST 复核**
**评测数 / 评价**：扫描器 2026-11-11 记 **830 条**；第三方追踪（SteamDB 索引）显示 **约 441 条 / 87% 好评**——两个口径冲突（可能是「全部评测」vs「近期/索引样本」），**写稿时以 Steam 页实际数字为准，MUST NOT 自行取一个**
**品类**：2D 俯视像素风僵尸生存沙盒（Project Zomboid / CDDA 系），1.0 加入 8 人联机、Far Island（10 区 / 3 boss）、Cataclysm、Horde、12 种作物

**关键词簇（按页型，括号内为词数，均来自 `keyword-results/zedzone.md`）**

| 页型 | 词数 | 代表词 |
|---|---:|---|
| 新手 / 入门 | 6 | beginner's guide, guide, tips, tips and tricks, tutorial, walkthrough |
| 核心机制 · 生存 | 2 | how to boil water, how to sleep |
| 核心机制 · 建造与地图 | 2 | base building, map |
| 物品 / 装备 | 5 | weapons, grindstone, traits, npcs, character creation |
| 成长 | 2 | best build, traits |
| 控制台 / 作弊 | 4 | cheat codes, commands, console, console commands |
| 多人联机 | 3 | coop, multiplayer, multiplayer mod |
| 发售 / 平台 FAQ | 9 | price, release date, review, steam, steam charts, steam deck, steam key, steamdb, xbox |
| 版本 / 更新 | 5 | update, updates, roadmap, 2024, apocalypse ahead |

建议首批 8 页：① Beginner's Guide ② Survival Basics（水/睡眠/体温）③ Base Building & Map ④ Weapons, Attachments & Grindstone ⑤ Vehicles & Boat ⑥ Skills/Traits & Best Build ⑦ Console Commands & Cheats ⑧ Multiplayer & Co-op，另加 Release/Price/Platform FAQ 作第 9 页。

**可用素材源清单（URL + 抓取日期）**

| 类型 | 来源 | 日期 | 备注 |
|---|---|---|---|
| 官方 · 商店页 | https://store.steampowered.com/app/1211600/ZED_ZONE/ | 2026-11-11 检索 | **本机直连超时（curl 000），内容未落到本地**；建站协调员 MUST 用浏览器/代理打开并复核价格、评测数、发售日、系统需求 |
| 官方 · 公告/更新日志 | https://steamcommunity.com/app/1211600/allnews/ （含 1.0 与 BETA 0.62 patch notes） | 2026-11-11 检索 | 同为 `steamcommunity.com`，本机同样不可直连；作为「官方公告」来源，需复核后再引用 |
| 官方 · 视频 | Steam 商店页内官方预告片（同 appid） | 2026-11-11 | 需随商店页一并复核 |
| 第三方 · 版本/价格 | https://steamdb.info/app/1211600/ | 2026-11-11 | 只作交叉核对，**不作事实来源** |
| 第三方 · 1.0 内容 | https://www.dlcompare.in/gaming-news/zed-zone-1-0-full-release-co-op-far-island-40-off-89338 | 2026-11-11 | 只作线索 |
| 第三方 · 竞对（不引用） | https://zedzone.wiki/ 、https://wikily.gg/zed-zone/ | 2026-11-11 | 竞对正文，**不作事实来源**；仅用于差异化参考 |

以上事实若与官方源冲突，以官方源为准并回报。

### 规则闭环（本轮新发现，建议写进 Profile）

1. **竞争探测的 sitemap 路径不能只试 `/sitemap.xml`**。`zedzone.wiki` 用 Astro 默认的 `/sitemap-index.xml` → `/sitemap-0.xml`，扫描器读 `/sitemap.xml` 得 404 就记 0/薄站，把一个 **50 条 URL 的厚站**判成了 0.5。建议探测时依次试 `/sitemap.xml`、`/sitemap-index.xml`、`/sitemap_index.xml`、`/sitemap-0.xml`。
2. **「已建站」判定要认目录名不等于 slug 的情况**。`Silica` 的站目录叫 `silicagamewiki/`，扫描器按 slug `silica` 找不到目录，于是把它放进了可建队列——实际 2026-11-04 就建完了。建议用 `dashboard/lib/sites.ts` 的 `siteDirOf()` 反向核对，而不只按 slug 拼目录名。
3. **撞名的量级要逐条数，不要估「约一半」**。本轮实测 FTN 的 Roblox 污染约 18%，不是 50%；量级估错会让人误以为闸门 1 被数字拦下，而真正该拦它的是「品牌与主力页型归属」。
4. 探测与 SERP 取 `max` 在「两段命中**不同**厚站」时会低报（ZED ZONE：探测段 1 个厚站、SERP 段 1 个厚站，max 只算 1 个）。本轮不改成 `sum`（会与 11-11 定的规则冲突），但建议记入待校准项：跑够 20 个候选后看 `max` 与 `sum` 哪个对建成率的预测更准。
