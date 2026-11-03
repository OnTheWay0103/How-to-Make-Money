# 游戏攻略资讯站上线 SOP（标准操作流程）

> 基于 Witchspire Wiki 首次上线实战总结，适用于基于 Next.js + Vercel 的游戏攻略/资讯类站点。
> 每上线一个新游戏站，按本文档逐项执行即可。

---

## 目录

1. [前置准备](#一前置准备)
   - [账号要求](#11-账号要求)
   - [关键词调研与验证](#12-关键词调研与验证-)
   - [选游戏](#13-选游戏-)
   - [定域名](#14-定域名)
   - [内容准备](#15-内容准备)
2. [项目初始化](#二项目初始化)
3. [SEO 基础设施](#三seo-基础设施)
4. [Google Analytics 配置](#四google-analytics-配置)
5. [Vercel 部署](#五vercel-部署)
6. [Google Search Console 提交](#六google-search-console-提交)
7. [发布后检查清单](#七发布后检查清单)
   - [D+30 起：外链排期（每周 1 条）](#79-d30-起外链排期每周-1-条)
8. [Dashboard 数据看板](#八dashboard-数据看板)
9. [常见坑与排错](#九常见坑与排错)
10. [附录：模板文件清单](#十附录模板文件清单)

---

## 一、前置准备

### 1.1 账号要求

| 账号 | 用途 | 备注 |
|------|------|------|
| GitHub | 代码托管 + Vercel 自动部署 | 免费 |
| Vercel | 网站托管与部署 | 关联 GitHub，免费额度足够起步 |
| Google (Gmail) | GA4 + GSC | 同一个账号管理所有 Google 服务（AdSense 2026-10-25 起暂缓） |
| Google Analytics | 流量分析 | 免费 |
| Google Search Console | SEO 收录 | 必做，否则 Google 不收录 |

### 1.2 关键词调研与验证 🔑

> **这是决定攻略站 SEO 成败的核心步骤。不做这一步 = 凭感觉写攻略 = 写了没人搜。**

#### 1.2.1 方法原理

Google 搜索框的**自动补全（Google Suggest）**反映的是真实用户在搜索的词。与其猜测"玩家会搜什么"，不如直接拉取 Google 的数据。

**免费 API 端点**（无需付费、无需 API Key）：
```
https://suggestqueries.google.com/complete/search?client=chrome&q={关键词}
```

返回格式：`["查询词", ["建议1", "建议2", ...]]`

#### 1.2.2 搜索前缀轮询法

用多种前缀 + 游戏名轮询，覆盖不同类型的搜索意图：

| 前缀 | 示例查询 | 捕获的搜索意图 |
|------|---------|--------------|
| `（空）` | `witcspire` | 基础搜索、平台、评测 |
| `how to ` | `witcspire how to` | How-to 攻略类 |
| `best ` | `witcspire best` | 最强/最佳/排行类 |
| `guide ` | `witcspire guide` | 综合攻略类 |
| `weapons ` | `witcspire weapons` | 武器/装备类 |
| `beginner ` | `witcspire beginner` | 新手向 |
| `build ` | `witcspire build` | Build/配装类 |
| `solo ` | `witcspire solo` | 单人玩法 |
| `co op ` | `witcspire co op` | 联机/合作 |
| `tier list ` | `witcspire tier list` | 强度排行 |

**一个游戏 × 10 种前缀 = 约 50-110 个真实搜索词**。

#### 1.2.3 工具脚本

项目下提供了两种关键词收割方式：

| 方式 | 适用场景 |
|------|---------|
| **Agent 自动收割** | 推荐 — 调用 `/harvest-keywords` Skill，自动去噪分类 |
| `docs/archive/harvest-curl.sh` | 备用手动脚本 — curl + HTTP 代理 |

**Agent 方式**（推荐）：
```
/harvest-keywords "GameName"
```
Agent 会自动调用 Google Suggest API，去噪、分类、保存到 `keyword-results/{GameName}.md`。

#### 1.2.4 验证流程

1. **抓取**：运行脚本，获取所有 Google Suggest 建议词
2. **去噪**：手动剔除明显无关的词（如游戏名与其他内容撞车的词）
3. **分类**：按搜索意图分类（How-to / Best / Weapons / Build / Beginner / Co-op…）
4. **命中率检查**：逐一对比"我们已有的攻略"和"Google真实搜索词"
5. **补缺口**：真实搜索词中有、但我们没覆盖的 → 新增攻略
6. **不追**：明确无关或低价值词（如 `cheats`、混淆词）

#### 1.2.5 实战案例

2026-07-11 对四个站进行了关键词验证：

| 站点 | 抓取词数 | 命中率 | 补充攻略 |
|------|---------|--------|---------|
| Witchspire | 88 | 核心词全覆盖，缺操作细节 | +2（Demo + Character Creation） |
| Mistfall Hunter | 89 | Build词全覆盖，缺社交/设置 | +3（Multiplayer + Class Change + Settings） |
| Aincrad | 107 | 覆盖率最高，缺Demo/Build排名 | +3（Demo + Build Tier List + EX-Mod Tier List） |
| The Mound | 46 | 新游戏词量少，基础覆盖够用 | +1（Game Length + FAQ扩充） |

**核心教训**：
- 我们猜的关键词方向**大部分正确**（Build、Weapons、Beginner Guide 在所有游戏中都有搜索）
- 但我们**遗漏了高频操作细节词**（如 `how to sprint`、`how to save`、`how to change class`）
- **Demo 相关搜索**是意料之外的强需求（两个游戏都有大量 `demo` 搜索）
- 新游戏（The Mound）词量少，但 `release date`/`price`/`crossplay` 等基础信息搜索集中

#### 1.2.6 注意事项

- **代理**：Google Suggest API 在中国大陆需通过代理访问，推荐 V2Ray（HTTP:1087 / SOCKS5:1080）
- **限速**：Google 会对频繁请求限速，每次请求间隔 ≥ 4 秒；同一 IP 每分钟建议不超过 10 次
- **SOCKS5 vs HTTP**：两个代理端口走同一出口 IP，Google 限速基于 IP 而非端口
- **干扰词**：Google 可能会把相似名称的游戏混在一起（如 `witcspire` 和 `witchfire`），需手动清理

### 1.3 选游戏 🔑

> **选游戏 = 选赛道。游戏选错了，SEO 做得再好也没人搜。不是挑"热门游戏"，而是挑"搜索结构最健康的游戏"。**

#### 1.3.1 选游戏的四维评分体系

> 完整口径见 **`docs/STRATEGY-选词与评分.md`**；执行人是候选分析员（`docs/agents/22` / `23`）。
> 本节只给速查表，判定细节（锚定率、6 条查询、成本公式）一律以该文档为准。

四维各 0–5 分，总分 20：

| 维度 | 判断标准 | 5 分长什么样 |
|------|---------|-------------|
| **需求** | 有效词数 + 攻略型词占比 + 第三方信号 | 有效词 ≥60，攻略型占比 ≥50%，≥3 类页型各 ≥5 词 |
| **竞争** | 6 条 SERP 里的专门攻略站数量与厚度，`P = T + 0.5t` | 没有专门攻略站（`P = 0`） |
| **内容扩展** | 有可核验来源的机制/角色/物品/Boss 页数 | ≥30 页且 ≥5 类各 ≥5 条 |
| **生命周期** | 发售/更新日期 + Trends 曲线形状 | 已发售 ≤8 周且上升；或定档 ≤8 周且 wishlist 强 |

**门禁与分流**：
> 有效词 <20 → 直接淘汰（不进评分）
> 攻略型词占比 <30% → 需求封顶 3（发售日陷阱）
> `P ≥ 3`（3 家以上专门攻略站等价）→ 硬放弃
> 先过硬否决：`需求 ≤2` 或 `竞争 ≤1` → 直接放弃（内容与生命周期不能补偿）
> 过否决后：总分 ≥14 可建 / 12–13 低优先（仅 `需求≥4 且 竞争≥3` 例外）/ <12 放弃（2026-10-28 改，见 `docs/STRATEGY-选词与评分.md` 2.6）

**别再用的旧口径**：≥200 个攻略词才算金矿、能拆 100+ 篇、按 ⭐ 权重打分 —— 已作废。

#### 1.3.2 游戏发现：数据源

**PC/主机：**

| 来源 | 链接 | 用途 | 频率 |
|------|------|------|------|
| Steam 热门新游 | `store.steampowered.com/search/?filter=popularnew&sort_by=Released_DESC` | 找已上线的新游戏 | 每天 |
| Steam 热门即将推出 | `store.steampowered.com/explore/upcoming/` | 愿望单最高的未上线游戏 | 每周 |
| SteamDB | `steamdb.info/upcoming/` | 关注数、精确发售日 | 每周 |
| Steam 新品节 | `steamnextfest.com` | 每年2/6/10月，几百款游戏集中放Demo | 活动期每天 |

**手游：**

| 来源 | 链接 | 用途 | 频率 |
|------|------|------|------|
| Google Play 新游 | `play.google.com/store/games` | 新上线手游 | 每周 |
| r/gachagaming | `reddit.com/r/gachagaming` | 新游情报 + 玩家讨论 | 每天 |
| Sensor Tower（免费层） | `sensortower.com` | 下载量/收入预估 | 按需 |

**UGC 平台：**

| 来源 | 链接 | 用途 | 频率 |
|------|------|------|------|
| Roblox 热门榜 | `roblox.com` → Discover → Popular | 找高并发子游戏 | 每周 |
| Minecraft 社区 | Reddit/YouTube 热门 | 找新玩法/Mod趋势 | 按需 |

#### 1.3.3 筛选流程（五条硬标准）

```
打开 Steam 新发售 / 即将推出
  ↓
① 只看 RPG / 动作 / 生存 / 合作 / 恐怖 这几类
  ↓
② 跳过3A大作（Fandom Wiki 会瞬间覆盖，没机会）
  ↓
③ 跳过超小众独立游戏（评价数 < 50、截图像一个人做的）
  ↓
④ 开发商规模中等（20-100人）：不会像暴雪有官方攻略站，但有玩家基数
  ↓
⑤ Steam 评价 ≥ 70% 好评（太差没人玩）
  ↓
⑥ 检查 Wiki 覆盖：「游戏名 wiki」前五名没有 Fandom/IGN 专题页
  ↓
⑦ Google Trends 验证：搜索量在上升
  ↓
→ 全部通过 = 候选目标 ✅
```

#### 1.3.4 游戏类型红黑榜

**✅ 推荐做**（能拆出大量攻略页）：

| 类型 | 推荐理由 | 内容量估算 |
|------|---------|-----------|
| 开放世界 RPG | 职业+装备+Boss+探索，内容极多 | 80-150 篇 |
| 魂系/高难度动作 | 玩家频繁卡关，搜索意愿极强 | 60-120 篇 |
| 生存建造 | 制作+建造+生态，攻略链长 | 100-200 篇 |
| 合作恐怖/射击 | 团队配合+武器+机制，社区活跃 | 50-100 篇 |
| Roguelike | Build多样+每局不同，攻略复读需求高 | 80-120 篇 |
| Extraction（掠夺撤出） | 武器+Build+PvPvE+地图，复合系统 | 80-120 篇 |

**❌ 不推荐**（内容天花板低）：

| 类型 | 原因 |
|------|------|
| 超休闲游戏 | 玩家不查攻略，留存低，广告价值低 |
| 纯竞技体育（FIFA/NBA 2K） | 攻略内容极少，玩家看直播不搜文字 |
| 视觉小说 | 搜「全结局」「选项指南」就没了，天花板 ~20 篇 |
| 已停服游戏 | 搜索量持续下降，做了白做 |
| 过于小众的独立游戏 | 搜索量极低，ROI 不划算 |

#### 1.3.5 快速判断：一个游戏"能做多大"

搜这三组词，看搜索结果数量和质量：

```
1. "{游戏名} wiki" → 有没有独立Wiki站？前五名内容是否完整？
2. "{游戏名} best build" → 有没有人在做Build攻略？内容深不深？
3. "{游戏名} how to" → Google Suggest 自动补全多少条？"People also ask"几个问题？
```

**判据**：
- 三个搜索都没有完整答案 → **蓝海，立刻做**
- Wiki 存在但内容浅 → **可做，用深度内容差异化**
- Wiki 已全面覆盖 → **不碰**

#### 1.3.6 维护候选观察池

每周日过一遍 Steam，用一个简单表格维护候选：

```
| 游戏 | 类型 | 开发商 | 上线日期 | 愿望单 | Trends | Wiki | 判断 |
|------|------|--------|---------|--------|--------|------|------|
|      |      |        |         |        |        |      |      |
```

#### 1.3.7 实战验证

我们现有的四个站，按上述方法论复盘：

| 站点 | 游戏类型 | 选品逻辑 | 结果 |
|------|---------|---------|------|
| Witchspire | 合作生存RPG | 中型工作室 EA新游，无Wiki | 18篇，搜索词88条 ✅ |
| Mistfall Hunter | PvPvE Extraction | Next Fest #4最热试玩，无Wiki | 25篇，搜索词89条 ✅ |
| Aincrad | 动作JRPG | 大IP粉丝基础，上线7天 | 20篇，搜索词107条 ✅ |
| The Mound | 合作恐怖Extraction | 60万愿望单，无Wiki，上线前1天建站 | 11篇，搜索词46条 ✅ |

#### 1.3.8 手游（Gacha / Mobile RPG）

> Steam 不是唯一的数据源。手游攻略站是一个被忽视的富矿——英文手游攻略内容竞争远低于 PC/主机。

**为什么手游值得单独考虑：**

| 差异点 | PC/主机游戏 | 手游 |
|--------|-----------|------|
| 搜索词类型 | how to beat boss, best build | **tier list, codes, reroll, banner, team comp, should I pull** |
| 更新频率 | 数月~数年一次 | **2-6 周一个版本** → 持续内容机会 |
| 搜索量 | 集中在发售前后 | **持续稳定**，每版本更新都有新搜索 |
| 竞争度 | Fandom/IGN 覆盖广 | **英文站竞争较低**（日文/中文攻略多，英文少） |
| 玩家行为 | 搜索通关攻略 | **搜索抽卡决策、资源规划** |

**手游专属高价值关键词：**

| 关键词类型 | 示例 | 搜索意图 |
|-----------|------|---------|
| `tier list` | `{game} tier list 2026` | 角色/武器强度排行 |
| `codes` / `redeem codes` | `{game} codes july 2026` | 兑换码（月活搜索） |
| `reroll guide` | `{game} reroll guide` | 刷初始教程 |
| `banner schedule` | `{game} next banner` | 卡池排期 |
| `team comp` | `{game} best team` | 配队攻略 |
| `should I pull` | `{game} should I pull {character}` | 抽卡建议 |
| `farm guide` | `{game} how to farm currency` | 资源规划 |
| `beginner guide` | `{game} beginner guide 2026` | 新手入坑 |

**手游选品标准：**

1. **有全球发行**（非仅日服/韩服/国服）→ 确保英文搜索量
2. **Gacha + RPG 类型优先** → 角色多、Build多、版本更新频繁
3. **6个月以上运营历史** → 搜索量已验证
4. **英文Wiki缺失或不完整** → 内容缺口

**典型案例**：Game8（日本最大攻略站）核心收入来源就是手游攻略——角色评测 + 首抽推荐 + 强度榜。

**发现手游的数据源：**

| 来源 | 链接 | 用途 |
|------|------|------|
| Google Play 新游 | `play.google.com/store/games` | 新上线手游 |
| App Store 游戏榜 | `apps.apple.com` | iOS 端热门 |
| Sensor Tower（免费层） | `sensortower.com` | 下载量/收入预估 |
| r/gachagaming | `reddit.com/r/gachagaming` | 新游情报 + 玩家讨论 |

#### 1.3.9 Roblox & 用户生成内容（UGC）平台

> Roblox 不是一个游戏，是几百万个独立游戏的平台。每个热门 Roblox 子游戏都可以做一个独立的攻略站。

**已验证的案例**：一个开发者用 Next.js + Cloudflare 搭建了 **13 个 Roblox 单游戏攻略站**，其中一个站 60 天做到 **日均 500+ 自然搜索访问**。核心发现：计算器/排行榜页面的 **CTR 比纯文字攻略高 3-5 倍**。

**Roblox 子游戏的选品特征：**

| 特征 | 说明 |
|------|------|
| 游戏类型 | 模拟器类（Simulator）、RNG 类（随机抽奖）、RPG 类最优 |
| 搜索信号 | 玩家在 Reddit/Discord 频繁问 "how to get X"、"best strategy" |
| 竞品情况 | Fandom Wiki 通常只有玩家自发维护，结构混乱、更新慢 |
| 内容形式 | **计算器/效率榜 > Tier List > Codes > 纯文字攻略** |

**Roblox 攻略站内容模式：**

| 页面类型 | 示例 | 为什么有效 |
|---------|------|-----------|
| 兑换码 | Active Codes (Monthly) | 月活搜索，玩家必搜 |
| 计算器 | DPS Calculator, Upgrade Cost Calculator | 游戏内信息不透明 → 强需求 |
| 效率榜 | Best XP Farm, Best Money Method | 玩家天然想知道最优解 |
| Tier List | Pet Tier List, Weapon Tier List | 高频搜索，竞争低 |
| 地图/位置 | All NPC Locations, Secret Areas | 探索类游戏刚需 |

**同样适用于**：
- **Minecraft** 子领域（种子推荐、建造教程、Mod安装）
- **Fortnite Creative** 模式（地图代码）

**选品方法**：
1. 打开 Roblox 官网 → 按玩家数排序 → 找 1000+ 并发在线的 RPG/模拟器类游戏
2. 搜 `{游戏名} wiki` → 看是否有混乱的 Fandom Wiki（混乱 = 机会）
3. 搜 `{游戏名} codes` → 看是否有专门页面在做（做了说明有搜索量）

### 1.4 定域名

> **当前决策（2026-10-25）**：统一用 `{projectname}.vercel.app` 子域，**不买自有域名**。
> 理由与风险见 `docs/STRATEGY-域名与部署.md` 第二节；2026-11-25 复盘。
> 下文的自有域名建议只在决策改为「买域名」后启用。

```
决策流程：
选定目标游戏 → 确定域名 → 检查域名可用性
```

**域名建议**：
- 当前：Vercel 免费域名 `{projectname}.vercel.app`（全部现存站都是这个）
- 将来若要自有域名：优先 `{gamename}wiki.com` / `{gamename}guide.com`，且**只给通过 D+30 索引检查的站买**
- 避免：与官方商标冲突太直接的域名（如 `{gamename}.com`）
- 小技巧：域名里嵌关键词自带 SEO 权重（如 `farevergame.wiki` 自带 `farever game wiki` 搜索匹配）

### 1.5 内容准备

在写代码之前，先准备好（**口径是「页型 + 词数」，不是「篇数」**，详见 `docs/STRATEGY-内容生产.md`）：

**前置产物（缺一不开工，2026-10-25 起）**：

1. `keyword-results/{slug}-matrix.md` — 内页清单表：页面名 / 目标搜索词 / 搜索意图 / 页型 / 优先级 / 素材源 / 目标词数
2. `keyword-results/{slug}-sources.md` — 每页 ≥2 个独立来源且 ≥1 官方（Steam/官网/官方公告/官方视频），带 URL 与抓取日期

> 矩阵要求 MECE（分类不互相包含、无同义重复）、禁止 `gameplay`/`general` 这类大空类；
> **一个搜索意图 = 一个内页**，不为「看起来完整」建没人搜的页面。

| 项目 | 标准 |
|---|---|
| 首批页数 | **5–8 页**，下面 5 类页型尽量各至少 1 页（无对应搜索词的页型可跳过） |
| D+30 页数 | **≥ 15–20 页** |
| 首批总词数 | **≥ 8,000 词** |
| 单篇词数 | **≥ 1,200 词**（FAQ 类可 800，但同批平均仍要 1,200） |
| 单篇结构 | 问题式 H2；首段 40–60 词直接给答案；2–4 个表格；FAQPage 结构化数据 |
| SEO 字段 | title 40–60 字符、description 140–160 字符、有且仅有 1 个 H1 |

首批 5 类页型（候选池，只建有搜索需求的）：

1. **Codes** — 最新码 + 过期码 + 兑换步骤，带更新日期
2. **Beginner / Getting Started** — 前 2 小时怎么玩、核心循环
3. **Tier List / Best Builds** — 角色/武器/职业排行 + 理由
4. **核心机制 / Boss 攻略** — 卡点内容：某个 boss、某个系统怎么解
5. **FAQ / Release 信息** — 发售时间、平台、联机、价格、是否 EA

其他要求：
- 文章为 Markdown，放在 `content/guides/` 下
- 每篇文章包含：标题、描述、关键词、正文内容
- 文章文件名 = URL slug（如 `beginner-guide.md` → `/guides/beginner-guide`）

> ⚠️ 旧的"至少 10 篇"标准已作废（2026-10-25）。10 篇 400 词的水页不如 6 篇 1,400 词的实页。
> 上线后 4 周内每周补 5–10 页；D+30 索引未过 50% 时先修技术，不许进入扩充阶段。

**文章 Markdown 模板**（前置 frontmatter）：

```markdown
---
title: 'Beginner Guide — Getting Started'
description: 'A complete beginner guide covering classes, familiars and the first 5 hours.'
keywords: ['beginner guide', 'getting started', 'tips']
updated: '2026-06-30'
---

正文内容...
```

---

## 二、项目初始化

### 2.1 基于模板创建新站点

> **模板来源（2026-10-26 起）**：新站 MUST 用 `node scripts/new-site.mjs` 从 `templates/wiki-base/` 生成；
> MUST NOT 从在运营站复制（会带入历史内容、广告代码与旧 GA/域名配置）。
> 模板已按三层分离：框架层（`app/`、`components/`、`lib/guides.ts` 等）不改；
> 配置层（`lib/seo-config.ts`、`lib/adsterra-zones.ts`）只改值；内容层（`content/`）整层替换。

```bash
# 1. 一条命令生成：复制模板、替换全部占位符、改包名、写 README
node scripts/new-site.mjs \
  --slug witchspire --name "Witchspire" \
  --developer "Studio X" --publisher "Studio X" \
  --release-date 2026-10-01 --steam-id 1234567
# → 产出 witchspirewiki/，默认域名 witchspirewiki.vercel.app（--domain 可覆盖）
# → 买断制、没有兑换码的游戏加 --no-codes：清掉模板 4 处 codes 文案，别建 codes 页
#   （模板 hero / about / guides description / metadata keywords 默认都写了 codes）

# 2. 安装依赖（pnpm，MUST NOT 用 npm）
cd witchspirewiki && pnpm install
```

脚本结束时会打印 8 条人工待办；若有 `{{UPPER_SNAKE}}` 占位符残留，脚本以退出码 1 结束，MUST 清掉再上线。

### 2.2 生成后仍需人工处理

| # | 文件 | 处理内容 |
|---|------|----------|
| 1 | `public/icon.png` | 换成新游戏图标（`lib/seo-config.ts` 的 `ogImage` 指向它） |
| 2 | `lib/seo-config.ts` | `googleAnalyticsId` 由 `new-site.mjs` 自动写入（见 4.1），**不要手改**；服务账号是账号级「编辑者」，新属性自动可读，**不用逐属性授权**（见 4.3） |
| 3 | `public/google*.html` | GSC 验证文件 |
| 4 | `app/faq/page.tsx` | `FAQ_ITEMS` —— 每条答案要有来源 |
| 5 | `app/tier-list/page.tsx` | `PRIORITY_TIERS` 或换页型 —— 游戏没有层级系统时不要硬写 |
| 6 | `vercel.json` | `regions` 按目标用户选地区 |

`name` / `updated` / `description` 等配置与占位符由脚本处理；`content/guides/` 的页面按页面矩阵写，不复制别站。

### 2.3 创建内容

```bash
# 将所有攻略文章放入 content/guides/
cp /path/to/your/articles/*.md content/guides/

# 修改首页内容（app/page.tsx 或 content/home-content.md）
```

### 2.5 ⚠️ 模板残留清理（最容易遗漏！）

> **这是 5 站实战中踩坑最多的环节。模板复制后有很多"看起来不影响运行"但必须清理的残留。**

**必须逐文件检查的残留清单**：

| # | 文件 | 检查项 | 症状（不清理的后果） |
|---|------|--------|---------------------|
| 1 | `content/home-content.md` | title/description/keywords/正文所有链接 | 标题写着"Witchspire Wiki"，链接指向 witchspire 的 Steam |
| 2 | `lib/metadata.ts` | JSDoc 注释（`@file`）、`keywords` 数组 | 注释写"Witchspire Wiki"，keywords 含"Sword Art Online" |
| 3 | `lib/schema.ts` | `videoGameSchema()` 里的游戏名/发行商/价格；JS 注释 | 注释写"Describes Echoes of Aincrad" |
| 4 | `lib/seo-config.ts` | `googleAnalyticsId` 是否为空字符串 | GA4 不生效，Dashboard 无数据 |
| 5 | `app/page.tsx` | 硬编码的 FAQ / Featured Guides / Steam 链接 | 首页展示别的游戏的攻略链接 |
| 6 | `app/faq/page.tsx` | 硬编码的 FAQ 内容 | FAQ 内容不符合新游戏 |
| 7 | `app/tier-list/page.tsx` | 硬编码的 Tier List 数据 | 展示别的游戏的排名数据 |

**实战教训**：The Mound Wiki 和 SpiritVale Wiki 上线 6 天后发现 `home-content.md` 完全没改，标题还是 "Witchspire Wiki — Complete Guide Hub"。

**推荐方法**：复制模板后，全局搜索模板游戏名（如 `Witchspire`、`Envar Games`、`Aincrad`），确保新项目中零残留。

```bash
# 模板复制后立即执行
cd new-site-name/
grep -r "Witchspire" --include="*.ts" --include="*.tsx" --include="*.md" . | grep -v node_modules | grep -v .next
grep -r "Aincrad\|SAO\|Sword Art" --include="*.ts" --include="*.tsx" --include="*.md" . | grep -v node_modules | grep -v .next
# 应该返回空结果（或者只有你故意保留的引用）
```

### 2.6 本地验证

```bash
# 构建验证
npm run build

# 确认无报错，确认 sitemap 和 robots 正常生成
# 构建输出中应能看到：
#   ├ ○ /sitemap.xml
#   └ ○ /robots.txt
```

---

## 三、SEO 基础设施

### 3.1 必备文件清单

新站点必须包含以下 SEO 相关文件：

| 文件 | 作用 | 检查点 |
|------|------|--------|
| `app/sitemap.ts` | 动态生成 sitemap.xml | URL 是否正确、是否包含所有页面 |
| `app/robots.ts` | 生成 robots.txt | `Allow: /`、sitemap 指向正确 |
| `lib/seo-config.ts` | 全局 SEO 配置 | `url` 是否为实际部署域名 |
| `lib/metadata.ts` | 页面 meta 标签 | `robots: index + follow` |
| `lib/schema.ts` | JSON-LD 结构化数据 | 站点名称和 URL 正确 |
| `components/JsonLd.tsx` | 注入 JSON-LD 到页面 | 已在 layout.tsx 中引用 |
| `public/icon.png` | OG/Twitter 卡片图 | 512×512，代表站点 |

### 3.2 关键配置检查

**`lib/seo-config.ts`** — 最重要的文件：
```ts
export const SITE_CONFIG = {
  name: 'Your Site Name',        // <title> 和 og:site_name
  description: '...',            // meta description（150-160 字符）
  url: 'https://yoursite.vercel.app',  // ⚠️ 必须与部署域名一致！
  ogImage: '/icon.png',          // 社交分享卡片图
  locale: 'en_US',               // 或 zh_CN 等
};
```

**`app/sitemap.ts`** — 确认：
- 静态路由列表包含所有页面
- 动态路由（如 `/guides/[slug]`）能正确扫描 `content/guides/*.md`
- `SITE_CONFIG.url` 被用作 URL 前缀

**常见错误**：`seo-config.ts` 中的 `url` 与部署域名不一致 → sitemap 中的 URL Google 抓不到 → GSC 报"无法抓取"。

### 3.3 SEO 合规机器检查（2026-10-29 起）

建站/上线后 MUST 跑：

```bash
node scripts/seo-check.mjs --site <site> --live
```

**exit 0 才交 QA**。规则全文见 `.claude/skills/seo-game-site.md` 第七节（脚本用法与严重度分工）。

**严重度**：

| 级别 | 包含 | 处理 |
|------|------|------|
| **ERROR**（退出码 1） | 缺必需文件（`app/layout.tsx` / `app/sitemap.ts` / `app/robots.ts` / `lib/seo-config.ts` / `lib/schema.ts` / `components/GuideLayout.tsx`）；robots 里 Disallow `/`；全站出现 noindex；`<h1>` 数量不为 1，或 `components/ReactMarkdown.tsx` 会产出 `<h1>`；frontmatter 缺 title / description；title 或 description 站内重复；正文图片 `![](...)` 无 alt；未知路径不是真 404；`/sitemap.xml` 或 `/robots.txt` 非 200、sitemap 条数少于攻略篇数；任何页面非 200；线上 `<img>` 缺 alt | 必须修，修完重跑 |
| **WARN**（不阻塞） | 字数（<1200，FAQ <800）、title 40–60 / description 140–160 字符、首段词数、站内内链 <3、标题跳级、canonical | 记录不改；其中 canonical 与 title/description 长度两项按 2026-10-29 决定**暂不处理** |

**谁修**：

1. **建站协调员**跑检查。ERROR 属**内容层**（缺 title/description、两页 title 或 description 重复、图片无 alt）→ 自己改 `content/guides/*.md` 的 frontmatter / 正文，改完重跑。
2. ERROR 属**结构与组件层**（缺文件、robots Disallow、noindex、`<h1>` 渲染、sitemap 漏页、软 404、页面非 200）→ 用 `--report .agent/seo-fix-<site>.md` 生成报告（脚本自带修复方向列）交**主 Agent**；主 Agent 直接修，改动 3 个以上文件时按项目批量规则派子 Agent。
3. **QA 审核员**复核：`node scripts/seo-check.mjs --site <site> --live` 必须 exit 0 才能判 PASS，报告里贴出该命令与结论。

新站上线闸另用 `--strict`（WARN 也计为失败）；存量站只用默认模式，WARN 不阻塞。

MUST NOT 靠删页面、下线路由、把内容挪进 JS、加 noindex 来「通过」检查；MUST NOT 手改 `.agent/seo-fix-*.md` 当结果。

---

## 四、Google Analytics 配置

> GA4 **属性创建已全自动化**（2026-11-03 起）。正常建站不需要打开 GA4 后台；本节的人工操作只用于排查。

### 4.1 创建 GA4 媒体资源（已自动化）

`node scripts/new-site.mjs` 生成站点后会自动调用 `scripts/ga4-create-property.mjs`，完整链路：

1. 带 `x-dashboard-token` 调 dashboard 的 `POST /api/ga4/property`；dashboard 用 Vercel 环境变量 `GA_CLIENT_EMAIL` / `GA_PRIVATE_KEY` 里的服务账号凭证代建 **GA4 属性 + WEB_DATA_STREAM**
2. 拿回 `propertyId`（纯数字）与 `measurementId`（`G-XXXXXXXXXX`）
3. 通过 `scripts/set-ga4-ids.mjs` 写 `<site>/lib/seo-config.ts` 的 `googleAnalyticsId`，并写 `dashboard/lib/sites.ts` 的注册条目
4. 回填飞书「站点台账(人工)YYYY-MM」的 `GA4-measurementID` / `GA4-propertyID` 两列；该站还没行时自动补一行（只写 `站点`=裸域名 + 这两个 GA4 列）

常规建站用默认参数即可，GA4 这步自动跑：

```bash
node scripts/new-site.mjs --slug <slug> --name "<官方写法>" \
  --developer "..." --publisher "..." --release-date YYYY-MM-DD \
  --domain <裸域名>
```

| 场景 | 命令 |
|------|------|
| 跳过 GA4（临时测试站） | `node scripts/new-site.mjs ... --no-ga4` |
| 建站时 GA4 那步失败，补跑 | `node scripts/ga4-create-property.mjs --name "<官方写法> Wiki" --dir <站点目录> --siteurl <裸域名>` |
| 只重写配置 / 只回填（属性已建过则复用，不会重复建） | `node scripts/ga4-create-property.mjs --dir <站点目录>` |
| 列全部属性 | `node scripts/ga4-create-property.mjs --list` |
| 回滚误建属性 | `node scripts/ga4-create-property.mjs --delete <propertyId>` |

- GA4 这步失败**不阻断建站**：`new-site.mjs` 只打警告并打印上面的补跑命令，站点照常生成
- 验收命令：`node scripts/check-dashboard-registry.mjs --site <站点目录>`，**exit 0 才算 Dashboard 注册成功**
- **MUST NOT 再去 GA4 后台手工建属性** —— 会与脚本建的重名，且飞书 `GA4-measurementID` / `GA4-propertyID` 两列对不上

### 4.2 前端埋点（模板已内置，无需配置）

`components/GoogleAnalytics.tsx` 模板已内置，读的是 `lib/seo-config.ts` 里的 `SITE_CONFIG.googleAnalyticsId`。模板初始值为空字符串 `''`，由 4.1 的 `set-ga4-ids.mjs` 自动写入，**没有任何环境变量要配**。

> **不存在** `NEXT_PUBLIC_GA_MEASUREMENT_ID` 这一步 —— 那是 2026-11-03 前的旧做法（本地 `.env.local` + `vercel env add`），已删除。看到旧文档/旧脚本里出现该变量，按过时处理。

验证：部署后打开站点 → GA4 后台 → 报告 → 实时，能看到自己的访问即通。

### 4.3 Dashboard 服务账号权限（账号级自动继承，无需逐站授权）

服务账号 `dashboard-ga-reader@midyear-psyche-501006-c0.iam.gserviceaccount.com` 已是 GA4 **账号级「编辑者」**（GA4 账号 `accounts/399603028`，全部属性都挂在这一个账号下），新属性自动继承读权限。

- 2026-11-03 实测：脚本新建一个测试属性后，dashboard 用 Data API 读它返回 `rowCount 0`（没流量），而不是 `PERMISSION_DENIED`（没权限）
- **MUST NOT 再逐个属性加「查看者 / 读取者」** —— 那是 2026-11-03 前的老要求，已作废
- 只有两种情况需要处理：① 账号级权限被改动；② 属性挂在**别的** GA4 账号下。处理方式是 GA4 → 管理 → **账号级**访问管理改角色，**MUST NOT** 逐属性加人

### 4.4 排查：看板为什么是 0

dashboard 的 `/api/diagnostics` 与 `/api/ga4/*` 都要求请求头 `x-dashboard-token`。令牌值在 Vercel 项目 `dashboard` 的 Production 环境变量 `DASHBOARD_TOKEN`，本机副本在 `~/.config/games-site/dashboard-token`（权限 600，**MUST NOT 入库、MUST NOT 贴到聊天或文档里**）。未带令牌一律返回 404（故意不暴露路由存在，不代表接口挂了）。

用 `?property=<数字ID>` 指定探测哪个属性，区分两种 0：

```bash
# 令牌从本机文件读取，不要把值写进命令行或脚本
TOKEN=$(cat ~/.config/games-site/dashboard-token)

# 本机 DNS 会把 *.vercel.app 污染到错误 IP，脚本统一用 dig @1.1.1.1 + curl --resolve 绕开
IP=$(dig +short @1.1.1.1 dashboard-pied-six-31.vercel.app | head -1)
curl -s --resolve "dashboard-pied-six-31.vercel.app:443:$IP" \
  -H "x-dashboard-token: $TOKEN" \
  "https://dashboard-pied-six-31.vercel.app/api/diagnostics?property=<propertyId>"
```

| 返回 | 含义 | 下一步 |
|------|------|--------|
| `rowCount 0` | **没流量**（或刚上线还没数据） | 查埋点是否生效（4.2 实时报告）、查站点推广 |
| `PERMISSION_DENIED` | **没读权限** | 按 4.3 在**账号级**访问管理补角色 |
| 404 | 没带令牌 / 令牌错 | 从 `~/.config/games-site/dashboard-token` 取正确值 |

取属性列表用 `node scripts/ga4-create-property.mjs --list`（脚本内部已带令牌，并已绕开 DNS 污染）。**MUST NOT** 用浏览器或裸 `curl` 访问这些 API 判断故障 —— 本机 DNS 污染会超时或连到错误 IP，容易误判成「接口挂了」。

---

## 五、发布流程：GitHub → Vercel

> ⚠️ **这是强制双流程，两步都不能跳过。本地 build 通过 ≠ 线上部署成功。**

### 发布两步走

```
Step 1: Git Commit + Push
  → 代码保存到 GitHub 服务器
  → 生成历史记录，可回溯

Step 2: Vercel 部署
  → 代码推送到 Vercel 生产环境
  → 网站更新为用户可见的最新版本
```

**为什么两步都必须做：**

| 只做一步的后果 | |
|------|------|
| 只 push 不部署 | 代码在 GitHub 上，但网站没更新。用户看不到新内容 |
| 只部署不 push | 网站更新了，但代码没保存。`git reset --hard` 会**永久丢失**所有本地改动 |

**真实踩坑记录**：Dinoblade Wiki 建站后只部署了 Vercel，但 git push 因冲突失败。后续 `git reset --hard` 导致整个项目文件丢失，需重建。

**正确流程（不可省略任何一步）**：

```bash
# Step 1: 提交到 GitHub（必须）
git add games-site/{new-project}
git commit -m "feat: {description}"
git push

# Step 2: 部署到 Vercel（必须）
cd {new-project}
vercel --prod --yes
```

**验证清单**：

- [ ] `git log --oneline -3` 显示最新 commit
- [ ] `git push` 返回成功（无 rejected 错误）
- [ ] Vercel 部署返回 `Aliased https://{project}.vercel.app`
- [ ] 浏览器访问首页返回 200

---

### 5.1 首次部署

```bash
cd new-site-name/

# 1. 关联 Vercel 项目
vercel link --project your-project-name --yes

# 2. 检查 Root Directory 配置
vercel project inspect your-project-name
# ⚠️ 确认 Root Directory 正确（如项目在 monorepo 子目录中）

# 3. 如果 Root Directory 不对，通过 API 修正
#    详见 8.3 节

# 4. 部署到生产环境
vercel --prod --yes
```

### 5.2 Root Directory 配置

> **这是 monorepo 部署中最容易踩的坑。**

如果项目结构为：
```
games-site/
└── new-site-name/    ← 实际项目在此
```

则 Vercel 项目的 **Root Directory** 应设置为：`new-site-name`

**验证方法**：
```bash
vercel project inspect your-project-name | grep "Root Directory"
# 输出应为：Root Directory    new-site-name（相对于 repo 根目录）
```

**症状判断**：
- 部署路径报错 `The provided path "xxx/games-site/games-site/xxx" does not exist` → Root Directory 设置错误，路径被重复拼接

### 5.3 自动部署（Git 关联）

部署成功后，在 Vercel 网页端：
1. 项目 Settings → Git → **Connect Git Repository**
2. 选择 GitHub 仓库
3. 填写 Root Directory（⚠️ 无前导空格、用 `/` 不用 `\`）

配置后，每次 `git push` 自动触发部署。

### 5.4 部署验证

```bash
# 1. 首页可访问
curl -sI "https://your-site.vercel.app/" | head -3
# 应返回 HTTP/2 200

# 2. Sitemap 可访问
curl -s "https://your-site.vercel.app/sitemap.xml"
# 应返回有效 XML，URL 前缀正确

# 3. Robots.txt 正确
curl -s "https://your-site.vercel.app/robots.txt"
# Allow: /  且 sitemap URL 正确
```

---

## 六、Google Search Console 提交

> ⚠️ **这是决定 Google 是否收录的关键步骤。不做这一步 = 白上线。**

### 6.1 添加资源

1. 打开 [search.google.com/search-console](https://search.google.com/search-console)
2. 左上角下拉 → **添加资源**
3. 选择 **「网址前缀」**，输入：`https://your-site.vercel.app`
4. 点击继续

### 6.2 验证所有权（推荐：HTML 文件上传）

> **模板已内置这个文件**：`templates/wiki-base/public/google12f8715471cef7b7.html`（全站复用同一个，46 个在运营站内容一致，2026-10-27 核实）。从模板生成的新站天然带它，**不需要再去 GSC 下载一份**。
> 2026-10-27 教训：rekawiki / gonefishingwiki 建站时模板 `public/` 里只有 `icon.png`，两站上线后无法「直接通过验证」，只能人工补 —— 现在模板已内置，`deploy-wiki-site.sh` 第 0c 步也会告警。

1. 构建前确认 `public/` 里有验证文件：
   ```bash
   ls <site>/public/google*.html   # 没有就从任一在运营站复制
   ```
2. GSC 里选 **「HTML 文件上传」**；若 GSC 给出的文件名与本项目已有的不同（新账号/新资源偶尔会），用 GSC 给的那个文件名放进去，验证通过后再留档
3. 部署：`./deploy-wiki-site.sh <site>`
4. 确认文件可访问：
   ```bash
   curl -s -o /dev/null -w '%{http_code}\n' "https://your-site.vercel.app/google12f8715471cef7b7.html"
   # 应返回 200
   ```
5. 回到 GSC 点击 **「验证」**

**备选方式**：如果站点已配置 GA4 且同一 Google 账号，可直接用 Google Analytics 验证。

### 6.3 提交 Sitemap

验证通过后：

1. 左侧菜单 → **Sitemaps**
2. 在「添加新的 Sitemap」输入：
   ```
   https://your-site.vercel.app/sitemap.xml
   ```
3. 点击 **提交**

### 6.4 验证收录状态

- 提交后状态可能显示「无法抓取」→ **这是正常的**，Google 需要几分钟到几小时处理
- 确认方法：在 GSC 顶部的 **URL 检查工具** 输入 sitemap URL，点击「测试实际网址」
- sitemap 状态变为 **「成功」** 即表示 Google 已成功读取

**时间线参考**：
- 提交后：几分钟到几小时 → GSC 状态变为「成功」
- 页面收录：数天到数周 → 开始在 Google 搜索结果中出现
- 排名稳定：数周到数月

---

## 七、发布后检查清单

每一项部署后必须逐条确认：

### 7.0 上线后每天查新站（D+0 起）

新站上线后，**每天开工第一件事**跑这一条，早于扩词、建站与外链排期（7.9）：

```bash
node scripts/check-new-sites.mjs            # 默认查最近 3 天上线的站
node scripts/check-new-sites.mjs --days 7   # 看更早的站
node scripts/check-new-sites.mjs --site <site>
```

逐站看 11 个字段：上线日 / D+N / 攻略数 / 线上状态 / sitemap 条数 / H1 数 / GA4 / 广告位 / 看板注册 / GSC 文件 / SEO ERROR。退出码 1 = 有缺口，缺口会逐条列出来。

| 缺口 | 谁修 | 做法 |
|------|------|------|
| 缺 GA4 / 缺广告位代码 / 未注册看板 | 用户（人工） | 飞书「站点台账(人工)」对应列；Agent 只报清单，不代填 |
| 缺 GSC 验证文件 | 主 Agent | 从任一在运营站复制同名 `public/google*.html` |
| SEO ERROR（内容层） | 建站 | frontmatter、图片 alt，改完重跑 `scripts/seo-check.mjs` |
| SEO ERROR（结构层） | 主 Agent | 缺文件 / robots / noindex / H1 渲染 / sitemap / 软 404 / 非 200 |
| 线上非 200 / H1 数量不对 / sitemap 条数少于攻略篇数 | 主 Agent | 部署与结构层排查 |

- **为什么不能拖**：新站头几天没配 GA4 就没有 PV 记录、没配广告位就没有收入，过了这几天数据永远补不回来，而 D+30 观察闸与 D+90 止损判断都要用这段 PV。
- **MUST NOT** 编造 GA4 ID 或广告代码，MUST NOT 手改 `lib/seo-config.ts` / `lib/adsterra-zones.ts`；唯一入口是飞书「站点台账(人工)」。
- **只需这一条命令**，不要每天全站扫。

### 7.0b 上线 D+2～D+3：Trends 复检（2026-10-30 起）

上线满 2–3 天做一次 Trends 复检。刚上线的游戏当天往往没有数据，评分阶段记成「未见」的，隔两天常能取到。

**查什么**：`{游戏名} codes` + `{游戏名} wiki`，地区 US、窗口 28 天，外加一个基准词（基准词表见 `docs/STRATEGY-选词与评分.md` §2.5.1）。

**怎么判**：

- 还在涨或高位平稳 → 正常按计划扩词
- 明显在跌 → **只降扩词优先级，不触发止损**。止损仍按 `docs/STRATEGY-生命周期与止损.md` 的 D+90 规则，两者不冲突
- 取不到（`Not enough data` / 词太新）→ 记「未见 + 原因」，下轮再查，不据此判定

**记在哪**：`keyword-results/{slug}-trends.md`（append-only，每个已建站的游戏一份），一行一次记录：

| 日期 | 查询词 | 方向 | 形状 | 判定 |
|------|--------|------|------|------|
| YYYY-MM-DD | {游戏名} codes | 涨 / 平 / 跌 / 未见 | 稳 / 尖峰 / 未见 | 正常扩词 / 降优先级 / 下轮再查 |

**MUST NOT**：

- MUST NOT 用 Trends 单条曲线替代止损判断 —— 止损线只有一条，在 `docs/STRATEGY-生命周期与止损.md`
- MUST NOT 编造「Not enough data」之外的曲线；没数据就写「未见」

**谁做**：建站协调员（`docs/agents/03` / `04`）执行、主 Agent 验收；候选分析员只管评分阶段的记录（见 `docs/agents/23`）。

### 7.1 文件完整性检查（⭐ 新增 — 最易遗漏）

- [ ] `vercel.json` 存在且内容正确
- [ ] `package.json` 存在且 `name` 字段已更新
- [ ] `tsconfig.json` 存在
- [ ] `public/icon.png` 存在（OG 分享图，512×512）
- [ ] `public/google*.html` GSC 验证文件已放入（⚠️ 见 6.2 节）
- [ ] `.gitignore` 存在

### 7.2 模板残留检查（⭐ 新增 — 必须执行）

- [ ] `grep` 搜索模板游戏名，确认零残留（见 2.5 节）
- [ ] `lib/seo-config.ts` 中 `googleAnalyticsId` ≠ `''`
- [ ] `lib/metadata.ts` 中 keywords 不含其他游戏的词
- [ ] `lib/schema.ts` 中 `videoGameSchema()` 信息正确

### 7.3 功能检查

- [ ] 首页正常加载，无报错
- [ ] 所有攻略页面可访问（逐个点击）
- [ ] 移动端显示正常
- [ ] 图片加载正常

### 7.4 SEO 检查

- [ ] `https://{domain}/sitemap.xml` 返回有效 XML（200），URL 前缀正确
- [ ] `https://{domain}/robots.txt` 返回 `Allow: /`
- [ ] 页面 `<title>` 格式正确（`页面标题 · 站点名称`）
- [ ] 页面 `<meta name="description">` 存在
- [ ] Open Graph 标签完整（`og:title`, `og:description`, `og:image`）
- [ ] 无 `<meta name="robots" content="noindex">` 残留

### 7.5 GSC 检查

- [ ] 所有权验证通过
- [ ] Sitemap 已提交，状态为「成功」
- [ ] 无安全/手动操作问题

### 7.6 GA 检查

- [ ] GA4 实时报告能看到自己的访问
- [ ] Measurement ID 正确（G- 开头，由 `new-site.mjs` 自动写入；`node scripts/check-dashboard-registry.mjs --site <site>` exit 0）
- [ ] 服务账号权限**不用逐站检查**（见 4.3：账号级「编辑者」自动继承）；`/api/diagnostics?property=<id>` 报 `PERMISSION_DENIED` 才需要处理

### 7.7 性能检查

- [ ] PageSpeed Insights 评分 > 80（移动端）
- [ ] Lighthouse SEO 评分 = 100

### 7.8 Dashboard + 统计文档检查（⚠️ 不能只改代码）

- [ ] 新站点已添加到 `dashboard/lib/sites.ts`（`propertyId` 是**纯数字**，不是 G- 格式）
- [ ] GA4 Property ID 已填入（数字格式）
- [ ] Dashboard 已重新部署（Git 集成：push 到 main 即构建；⚠️ 见 8.4）
- [ ] `node scripts/check-dashboard-registry.mjs --site <site>` 输出 ✓
- [ ] Dashboard 打开后新站点在站点选择器中显示
- [ ] **`STATS-游戏站点统计.md` 已更新**（GA4 ID、创建/加入日期、备注、汇总数字）
- [ ] 新站点即使显示零数据也能正常渲染（不会因 API 失败而隐藏）

### 7.9 D+30 起：外链排期（每周 1 条）

**上线当天不做外链**。新站先让 Google 收录，满 30 天且 PV30 ≥ 50 才进队列。
口径见 `docs/STRATEGY-外链建设.md` 第五节；名单见 `.agent/backlink-queue.md`（脚本生成，别手改）。

| 时机 | 做什么 | 命令 |
|---|---|---|
| 上线当天 | 不进外链队列 | — |
| 上线满 30 天 | 自动进队列（三条都满足才算名额：PV30 ≥ 50 / 上线 ≥ 30 天 / 状态 ≠ `不再维护`） | `node scripts/backlink-queue.mjs --write` |
| 每周一 | 刷新队列，取「上次发文」最久没动的站（`—` 最优先，同批 PV 高者先） | 同上 |
| 每篇发完 | 立刻实测 rel，写回外链台账（**rel 只认实测，不认平台宣传**） | `node scripts/link-check.mjs --write` |
| 每 30 天 | 复查掉链 | `node scripts/link-check.mjs --due --write` |

- **节奏**：每个合适站点每周 1 条（目标）。实际可发 = **已开通平台数 × 3** —— 单平台单账号每周 ≤3 篇，铺太快会被判 spam。当前只有 dev.to = 3 篇/周，30 站轮一遍约 10 周。想真达标就先扩平台账号，不是先加篇数。
- **单篇**：2–3 条链接，只打 1 个站，指向该站 top 内页（不是首页）；连续两篇 `MUST NOT` 打同一个站；锚文本品牌 6 : 长尾 3 : 精确 1。
- **达标**：每站累计 **3 条存活** 才算完，掉链要减回去。
- **不许插队**：`MUST NOT` 给没满 30 天的站发外链，`MUST NOT` 给 `不再维护` 的站发。

---

## 八、Dashboard 数据看板

> 统一查看所有站点的 GA4 流量数据。项目位于 `games-site/dashboard/`。

### 8.1 架构说明

Dashboard 是一个独立的 Next.js 应用，使用 GA4 Data API 拉取所有站点的流量数据：

```
dashboard/
├── lib/
│   ├── sites.ts        ← ★ 站点注册表（新站上线后在此添加）
│   └── analytics.ts    ← GA4 Data API 查询逻辑
├── app/
│   ├── page.tsx        ← 主看板页面
│   └── api/diagnostics/ ← 诊断接口
└── components/          ← 图表、统计卡等 UI 组件
```

### 8.2 新站接入流程

**Step 1：获取 GA4 数字 Property ID**

1. 打开 [Google Analytics](https://analytics.google.com)
2. 左下角 ⚙️ → 选择目标站点属性 → **Property Settings**
3. 复制 **Property ID**（纯数字，如 `15242470783`，**不是** `G-XXXXXXXXXX`）

**Step 2：注册到 Dashboard**

编辑 `dashboard/lib/sites.ts`：

```typescript
export const SITES: SiteConfig[] = [
  // ... 已有站点 ...
  {
    name: '新站点 Wiki',          // 显示名称
    propertyId: '15242470783',    // ★ 数字 Property ID
    gaId: 'G-LMNG7L3GHJ',        // Measurement ID（仅标注用）
  },
];
```

**Step 3：部署 Dashboard**

Dashboard 已接 **Git 集成**（GitHub `OnTheWay0103/How-to-Make-Money`，production branch `main`，
Root Directory = `games-site/dashboard`）。所以**部署 = push 到 main**，不要用 CLI：

```bash
git push origin main      # 推上去后 Vercel 自动构建并上生产
```

> ⚠️ 不要在 `dashboard/` 里执行 `vercel --prod`：CLI 会把 CWD 再叠到 Root Directory 上。
> 历史上用「临时清空 rootDirectory → CLI 部署 → 恢复」绕过，2026-10-26 发现正是这套操作
> 让 rootDirectory 停在 `null`，之后每次 push 都在仓库根构建失败（`[BUILD_UTILS_SPAWN_254]`），
> 线上看板卡在 45 站。现已改为纯 Git 部署，`rootDirectory` 恒为 `games-site/dashboard`。

**Step 4：验证**

```bash
IP=$(dig @1.1.1.1 +short dashboard-pied-six-31.vercel.app A | head -1)
curl -s --resolve dashboard-pied-six-31.vercel.app:443:$IP \
  https://dashboard-pied-six-31.vercel.app/api/traffic | node -e '...'   # 站点数应与 dashboard/lib/sites.ts 条数一致
```

打开 Dashboard URL，确认新站点出现在站点选择器中。新站可能显示零数据——这是正常的，GA4 需要时间积累数据。

> 本地 DNS 会污染 `*.vercel.app`，必须 `dig @1.1.1.1` + `curl --resolve` 复验。

**注册入口（推荐）**：把 GA4 两个 ID 填进飞书「站点台账(人工)」的 `GA4-measurementID` /
`GA4-propertyID` 两列，每天 20:00 的 `sync-ledger-manual.mjs` 会同时写 `<site>/lib/seo-config.ts`
与 `dashboard/lib/sites.ts` 并部署。手工方式：`node scripts/set-ga4-ids.mjs <json>`。
每次部署站点时 `deploy-wiki-site.sh` 会用 `node scripts/check-dashboard-registry.mjs --site <site>`
检查一次，没注册会告警。

### 8.3 常见问题

**问题：新站不显示在 Dashboard 中**

| 原因 | 修复 |
|------|------|
| `propertyId` 填成了 `G-` 格式 | 改为纯数字 Property ID |
| `fetchSiteData()` 抛异常返回 null | 已修复：现在返回零填充数据，不会隐藏站点 |
| Dashboard 未重新部署 | `vercel --prod --yes` 重新部署 |
| Vercel Root Directory 路径叠加 | 部署前用 API 临时清空 rootDirectory，部署后恢复（见 8.4） |

**问题：GA4 service account 权限**

一个 Google 账号只需在 **GA4 Account 级别**授权一次 service account（Viewer 权限），该账号下所有 Property 自动继承权限。不需要逐站添加。

### 8.4 Dashboard 部署注意事项

**唯一正确状态**：Vercel 项目 `dashboard` 与 GitHub 仓库 Git 集成，production branch `main`，
**Root Directory = `games-site/dashboard`**，部署只走 push。

- ✅ 改完 `dashboard/lib/sites.ts` → `git push` → Vercel 自动构建
- ❌ 在 `dashboard/` 里跑 `vercel --prod`（CWD + Root Directory 叠加，路径错误）
- ❌ 把 rootDirectory 改成 `null` 或空（会在仓库根构建，`npm install` 直接 254）

**排查「push 了但看板没更新」**：

```bash
TOKEN=$(node -e 'const p=process.env.HOME+"/Library/Application Support/com.vercel.cli/auth.json";console.log(JSON.parse(require("fs").readFileSync(p,"utf8")).token)')
curl -s -H "Authorization: Bearer $TOKEN" \
  "https://api.vercel.com/v9/projects/dashboard?teamId=team_Mwrd2QP7hPgKN6pawiY5tOCm" \
  | node -e 'let d="";process.stdin.on("data",c=>d+=c).on("end",()=>{const j=JSON.parse(d);console.log(j.rootDirectory, j.link&&j.link.productionBranch)})'
```

输出应为 `games-site/dashboard main`。再 `vercel ls dashboard` 看最近部署是否 `● Error`；
`vercel inspect <dpl> --logs` 里出现 `npm error path /vercel/path0/package.json` 就是 rootDirectory 被清空了。

> 2026-10-26 复盘：该问题导致每次 push 都产生一次失败构建、线上看板停在 45 站（缺 Neon Abyss 2 Wiki）。
> 修复方式 = REST PATCH 回 `games-site/dashboard` 并触发一次 Git 部署，验证 `/api/traffic` 返回 46 站。

**wiki 站不接 Git 集成**：站点用 `deploy-wiki-site.sh` CLI 直传，`rootDirectory` 必须为空。
如果某站被误接 Git（push 后出现 `● Error` 部署），用
`DELETE /v9/projects/<name>/link` 断开即可（2026-10-26 已断开 `witchspirewiki`）。

### 8.5 代码要点

`fetchSiteData()` 在 API 调用失败时**不返回 null**，而是返回零填充数据。这确保了即使 GA4 数据暂时不可用，站点仍出现在选择器中：

```typescript
} catch (err) {
  console.error(`[dashboard] Failed for ${site.name}:`, ...);
  return {
    site,
    totals: { pageViews: 0, users: 0, sessions: 0, avgEngagement: 0, ... },
    dailyTrend: [],
    topPages: [],
  };
}
```

---

## 九、常见坑与排错

### 9.1 Sitemap URL 不匹配

**症状**：GSC 提交后显示「无法抓取」

**根因**：`seo-config.ts` 中的 `url` 与实际部署域名不一致

**修复**：
```ts
// ❌ 错误 — witchspire.wiki 域名未配置
url: 'https://witchspire.wiki',

// ✅ 正确 — 使用实际 Vercel 域名
url: 'https://witchspirewiki.vercel.app',
```
修复后重新部署，再在 GSC 重新提交 sitemap。

### 9.2 Vercel SSO 保护导致无法抓取

**症状**：访问部署 URL 被重定向到 Vercel 登录页

**根因**：Vercel Deployment Protection 开启

**修复**：在 Vercel 项目 Settings → Deployment Protection → 关闭或设为「Disabled」

> 注意：`{project}.vercel.app` 的 production alias 一般是公开的，只有 hashed URL（如 `xxx-abc123.vercel.app`）可能有 SSO 保护。始终使用 production alias 的 URL 提交给 GSC。

### 9.3 Root Directory 路径重复拼接

**症状**：部署报错 `The provided path "xxx/games-site/games-site/xxx" does not exist`

**根因**：Vercel 项目 Root Directory 设置错误（路径从 repo 根起算，不是从 CWD 起算）。CLI 从当前目录起算 + 项目设置的 Root Directory 叠加。

**实战案例**（Dashboard 部署失败）：
```
cwd: ~/DEV/.../games-site/dashboard/
Root Directory (项目设置): games-site/dashboard
→ CLI 计算: cwd + Root Directory = .../games-site/dashboard/games-site/dashboard ❌
```

**修复**：
```bash
TOKEN="<vercel-token>"
PID="<project-id>"

# 1. 临时清空 Root Directory
curl -s -X PATCH -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"rootDirectory":null}' \
  "https://api.vercel.com/v9/projects/$PID"

# 2. 从项目目录内部署
cd your-site && rm -rf .vercel
vercel --prod --yes

# 3. 恢复 Root Directory（供 Git 自动部署使用）
curl -s -X PATCH -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"rootDirectory":"games-site/your-site"}' \
  "https://api.vercel.com/v9/projects/$PID"
```

### 9.4 TypeScript/构建错误

**症状**：`vercel --prod` 构建失败

**修复顺序**：
1. 本地 `npm run build` 确认能否复现
2. 检查 `package.json` 依赖版本是否正确
3. 检查 TypeScript 类型错误（`@ts-ignore` 不能滥用）
4. 检查动态路由 `generateStaticParams` 返回的数据结构

### 9.5 GSC 验证文件 404

**症状**：点击验证后提示找不到验证文件

**修复**：
```bash
# 1. 确认文件在 public/ 目录
ls public/google*.html

# 2. 确认已重新部署
vercel --prod --yes

# 3. 确认文件可访问
curl -sI "https://your-site.vercel.app/googleXXXX.html"
# 应返回 200，不是 404

# 4. 文件名必须完全一致，包括大小写
```

### 9.6 ⚠️ 模板复制后未清理残留

**症状**：站点上线后发现 `home-content.md` 标题还是 "Witchspire Wiki"，metadata 默认关键词含 "Sword Art Online"

**根因**：复制模板后只改了表面配置，没有逐文件 grep 残留的游戏名

**实战**：The Mound Wiki 和 SpiritVale Wiki 上线 6 天后才发现此问题。虽然用户看不到（首页用硬编码），但代码库被污染。

**修复**：见 2.5 节的全局 grep 命令。

### 9.7 ⚠️ 忘记放入 GSC 验证文件

**症状**：GSC 验证时找不到文件，要重新部署一次

**根因**：Skills & Raids Wiki 的 `public/` 目录是空的，GSC 验证文件 (`google*.html`) 没放进去

**预防**：创建新站点时，直接复制验证文件到 `public/`：
```bash
cp ../../witchspirewiki/public/google12f8715471cef7b7.html public/
```

### 9.8 ⚠️ GA4 未配置就部署

**症状**：站点上线但 GA4 实时报告无数据，Dashboard 显示不出来

**根因**：`seo-config.ts` 中 `googleAnalyticsId: ''`（空字符串），模板默认值没改

**预防**：在 "发布后检查清单" GA 检查项中，确认 `googleAnalyticsId` 不是空字符串。

### 9.9 ⚠️ 部署了但 Dashboard 和统计文档没更新

**症状**：站点可访问、GA4 有数据，但 Dashboard 看板看不到新站

**根因**：改了代码（`seo-config.ts`）和站点，但没有：
1. 更新 `dashboard/lib/sites.ts`
2. 推上去让 Dashboard 重新构建（Git 集成，push 即部署）
3. 更新 `STATS-游戏站点统计.md`

**预防**：见 7.8 节完整检查清单。这三件事必须**同一次上线**完成。
自查：`node scripts/check-dashboard-registry.mjs --site <site>` + 线上 `/api/traffic` 站数比对。

### 9.10 ⚠️ 站点根本没部署

**症状**：域名返回 404

**根因**：Skills & Raids Wiki 创建了代码和内容，但从未执行 `vercel --prod`。Vercel 项目列表中不存在。

**预防**：发布后检查清单第一项：`curl` 验证域名返回 200。

---

## 十、附录：模板文件清单

基于 Witchspire Wiki 的 Next.js 模板项目，以下文件是每个新站点需要复用的基础框架：

```
your-site/
├── app/
│   ├── layout.tsx              # 根布局（GA + JSON-LD + Header + Footer）
│   ├── page.tsx                # 首页
│   ├── globals.css             # 全局样式
│   ├── robots.ts               # 动态 robots.txt
│   ├── sitemap.ts              # 动态 sitemap.xml
│   ├── favicon.ico             # 站点图标
│   ├── guides/
│   │   ├── page.tsx            # 攻略列表页
│   │   └── [slug]/
│   │       └── page.tsx        # 攻略详情页（读取 Markdown）
│   ├── faq/
│   │   └── page.tsx            # FAQ 页
│   └── tier-list/
│       └── page.tsx            # Tier List 页
├── components/
│   ├── GoogleAnalytics.tsx     # GA4 埋点
│   ├── JsonLd.tsx              # JSON-LD 结构化数据
│   ├── Header.tsx              # 导航栏
│   ├── Footer.tsx              # 页脚
│   ├── GuideCard.tsx           # 攻略卡片
│   ├── GuideLayout.tsx         # 攻略页面布局
│   ├── ReactMarkdown.tsx       # Markdown 渲染
│   ├── RelatedGuides.tsx       # 相关推荐
│   ├── TableOfContents.tsx     # 目录导航
│   ├── FAQ.tsx                 # FAQ 组件
│   └── VersionBadge.tsx        # 版本标签
├── content/
│   └── guides/                 # ★ 攻略 Markdown 文章放这里
│       ├── beginner-guide.md
│       ├── crafting-guide.md
│       └── ...
├── lib/
│   ├── seo-config.ts           # ★ 全局 SEO 配置（需修改）
│   ├── metadata.ts             # ★ Meta 标签生成（需修改 keywords）
│   ├── schema.ts               # ★ JSON-LD schema（需修改站点名）
│   └── guides.ts               # 攻略数据读取工具
├── public/
│   └── icon.png                # OG 社交分享图（512×512）
├── .env.local                  # GA Measurement ID（本地）
├── vercel.json                 # Vercel 部署配置
├── package.json
└── tsconfig.json
```

**★ 标记** = 每个新站点必须修改的文件。

---

## 附录 B：快速部署命令备忘

```bash
# === 一次性部署流程 ===

# 1. 本地构建验证
cd your-site && npm run build

# 2. 链接 Vercel 项目
vercel link --project your-project-name --yes

# 3. 检查 Root Directory
vercel project inspect your-project-name | grep "Root Directory"

# 4. 添加 GA 环境变量
vercel env add NEXT_PUBLIC_GA_MEASUREMENT_ID production

# 5. 部署到生产
vercel --prod --yes

# 6. 验证部署
curl -s "https://your-site.vercel.app/sitemap.xml" | head -20
curl -s "https://your-site.vercel.app/robots.txt"

# 7. GSC 验证文件（如有）
cp ~/Downloads/google*.html public/
vercel --prod --yes
curl -sI "https://your-site.vercel.app/google*.html"

# 8. 提交 GSC（需手动）
# → search.google.com/search-console
# → 添加资源 → HTML 文件验证 → 提交 sitemap
```

---

## 附录 C：避坑指南 — 6站实战全量教训

> 基于 Witchspire / Mistfall Hunter / Aincrad / The Mound / SpiritVale / Skills & Raids 六个站点的完整上线经历。
> **每一个坑都踩过一遍。以下每一条都是真金白银换来的。**

### C.1 文件层面：模板复制后必须清理的 7 个文件

| # | 文件 | 常见遗漏 | 后果 |
|---|------|---------|------|
| 1 | `content/home-content.md` | 全文没改，标题还是模板游戏名 | 代码库污染（用户看不到但很脏） |
| 2 | `lib/metadata.ts` | JSDoc 写 "Witchspire Wiki"；keywords 含 "Sword Art Online" | 搜索引擎看到错误关键词 |
| 3 | `lib/schema.ts` | 注释写 "Describes Echoes of Aincrad"；`videoGameSchema()` 游戏信息错误 | JSON-LD 结构化数据错误 |
| 4 | `lib/seo-config.ts` | `googleAnalyticsId: ''`（空字符串） | GA4 不工作 |
| 5 | `app/page.tsx` | 硬编码 FAQ/Featured Guides/Steam 链接 → 别的游戏 | 首页内容错误 |
| 6 | `app/faq/page.tsx` | 硬编码 FAQ | FAQ 不符合新游戏 |
| 7 | `app/tier-list/page.tsx` | 硬编码 Tier List | 展示错误游戏排名 |

**防御措施**：
```bash
# 每次复制模板后立即执行
cd new-site/
grep -rn "Witchspire\|Aincrad\|Envar\|SAO\|Sword Art" --include="*.ts" --include="*.tsx" --include="*.md" . | grep -v node_modules | grep -v .next
# 预期输出：空。有任何输出 = 残留没清干净。
```

### C.2 部署层面：4 个必须存在的文件

以下文件在新站点中**一个都不能少**：

| 文件 | the mound | spiritvale | skills & raids | 后果 |
|------|-----------|------------|----------------|------|
| `vercel.json` | ❌ 缺失 | ❌ 缺失 | ❌ 缺失 | 部署配置不可控 |
| `package.json` | ❌ 缺失 | ❌ 缺失 | ✅ | `npm install` 失败 |
| `tsconfig.json` | ❌ 缺失 | ❌ 缺失 | ✅ | TypeScript 编译可能出错 |
| `public/google*.html` | ✅ | ✅ | ❌ 缺失 | GSC 无法验证 |

**教训**：复制模板时必须确保这些文件被复制。如果是从零创建（非复制模板），必须手动创建。

### C.3 部署层面：站点根本没上线

**症状**：域名返回 404

**实战**：Skills & Raids Wiki 创建了目录、写了 10 篇攻略、配置了 SEO，但**从未执行 `vercel --prod`**。Vercel 项目列表中不存在。

**检查方法**：
```bash
# 每一个新站部署后必须验证
curl -sI "https://{site}.vercel.app" | head -1
# 必须返回 HTTP/2 200，任何 3xx/4xx/5xx = 没上线
```

### C.4 运维层面：Dashboard 部署的路径陷阱

**症状**：push 了 `dashboard/lib/sites.ts`，线上看板站数不变；`vercel ls dashboard` 里每次 push 都是 `● Error`。

**根因**：dashboard 是 Git 集成项目（production branch `main`），构建目录由 Root Directory 决定。
Root Directory 被曾用的「清空 → CLI 部署 → 恢复」手法停在 `null` 时，Vercel 从仓库根构建，
`npm install` 找不到 `package.json`，报 `[BUILD_UTILS_SPAWN_254]`，生产环境永远停在旧版本。

**标准操作**：Root Directory 恒为 `games-site/dashboard`，部署只 push，不用 CLI。见 8.4 节。

### C.5 运维层面：上线后必须同步更新的 3 个地方

每次新站点上线，以下 **3 个地方要同时更新**，不能只改一个：

1. **`{site}/lib/seo-config.ts`** → 填 `googleAnalyticsId`
2. **`dashboard/lib/sites.ts`** → 添加站点条目（`propertyId` 用纯数字）
3. **`STATS-游戏站点统计.md`** → 更新表格行 + 汇总数字

只改 1+2 忘改 3 → 统计文档过时
只改 1 忘改 2+3 → Dashboard 看不到新站

> 2026-10-26 起 1+2 可以只做一次：把两个 GA4 ID 填进飞书「站点台账(人工)」，
> `sync-ledger-manual.mjs` 会自动写两处并部署。检查命令：
> `node scripts/check-dashboard-registry.mjs --site <site>`。

### C.6 战略层面：游戏发售时间决定搜索流量

| 站点 | 建站日期 | 游戏发售 | 建站时状态 | 30天流量 |
|------|---------|---------|-----------|---------|
| Witchspire | 6/30 | 6/10 | ✅ 已发售 20 天 | 40 PV |
| Mistfall Hunter | 7/4 | **7/29** | ❌ 未发售（差 25 天） | 5 PV |
| Aincrad | 7/7 | 7/10 | ⚠️ 发售前 3 天 | 6 PV |
| The Mound | 7/11 | 7/15 | ⚠️ 发售前 4 天 | 0 PV |
| SpiritVale | 7/12 | EA | ❓ 发售状态不明 | 0 PV |
| Skills & Raids | 7/14 | **7/27** | ❌ 未发售（差 13 天） | 0 PV |

**结论**：
- **游戏没发售 = 没人搜索 = 建站白做**。搜索引擎流量来自真实用户的搜索需求，游戏没上线就没有玩家搜攻略。
- 提前建站不是坏事（给 Google 时间收录），但要做好 **0 流量等几周** 的心理准备。
- 理想窗口：游戏发售前 1-2 周建站，发售当天内容就位。

### C.7 战略层面：游戏名关键词碰撞

**症状**：关键词调研抓了 116 个词，但大量与其他游戏/产品混淆

**实战**：SpiritVale 的关键词列表包含：
- `spirit island solo` → Spirit Island 是另一个热门桌游
- `spirit blossom valorant` → Valorant 皮肤
- `spirit weapons valheim` → Valheim 游戏
- `beginners guide stardew` → 星露谷物语

**预防**：关键词调研后，手动剔除明显不属于目标游戏的词。如果噪声词占比 > 20%，考虑用更长尾的标题做区分（如 "SpiritVale MMORPG builds" 而非 "SpiritVale builds"）。

### C.8 战略层面：Google 收录需要时间

**时间线（实战数据）**：
- Witchspire：6/30 建站 → 7/1 首次搜索出现 → 约 1 天开始收录
- 后续站点：建站 1-2 周后用 `site:` 搜索仍无结果 → Google 对 vercel.app 子域名的收录速度慢于独立域名

**建议**：
- 建站后立即提交 GSC sitemap（加速收录）
- 不要期望建站 1 周内就有搜索流量
- 2-4 周是正常收录周期
- 如果 4 周后 `site:` 搜索仍无结果 → 检查 robots.txt、sitemap、GSC 是否有错误

### C.9 上线验证一句话清单

每次新站上线，跑这 7 条命令验证：

```bash
SITE="your-site.vercel.app"

# 1. 站点可访问
curl -sI "https://$SITE" | head -1                    # 必须 200

# 2. Sitemap 正常
curl -s "https://$SITE/sitemap.xml" | head -5         # 有效 XML

# 3. Robots 正确
curl -s "https://$SITE/robots.txt"                     # Allow: /

# 4. GSC 验证文件可访问
curl -sI "https://$SITE/google12f8715471cef7b7.html"  # 必须 200

# 5. 无模板残留
grep -r "Witchspire" --include="*.ts" --include="*.tsx" --include="*.md" . | grep -v node_modules | grep -v .next
# 预期输出：空

# 6. 广告位覆盖到每一个页面（不是只查 zones 配置）
node scripts/check-ad-slots.mjs --live <site-dir>
# 必须 exit 0：/faq /guides /tier-list /about /contact /privacy /terms 各 1 个
# id="container-…"，攻略页恰好 1 个（2 个 = PageAdBanner 与 GuideLayout 叠了）

# 7. SEO 合规（见 3.3 节）
node scripts/seo-check.mjs --site <site-dir> --live
# exit 0 才算过；ERROR 必改，WARN 记录不改
```

---

> **最后更新**：2026-10-30（七、新增 7.0b「上线 D+2～D+3 Trends 复检」；七、新增 7.0「上线后每天查新站」：`node scripts/check-new-sites.mjs`）；2026-10-29（C.9 加第 7 条 SEO 合规检查 + 三、3.3 节 SEO 合规机器检查）  
> **基于实战**：Witchspire / Mistfall Hunter / Aincrad / The Mound / SpiritVale / Skills & Raids 六个站点  
> **维护**：每上线一个新站点，回来更新本文档中遇到的新的坑。
