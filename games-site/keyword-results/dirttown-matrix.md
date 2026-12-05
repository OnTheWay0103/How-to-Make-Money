# Dirt Town — 页面矩阵（词 → 页 → 意图 → 素材 → 优先级）

> 输入（只读）：`keyword-results/dirttown.md`（2026-12-06 采集；独立词 100，攻略型 28，噪声率 49.0%）。
> 上游：`logs/daily-scan-2026-12-06.md` 建站队列 #1（C 池，D+1，618 评测，P_eff=1）。
> 规则：`docs/STRATEGY-内容生产.md` §二（MECE / 一个搜索意图一行）、§三（双源素材）。
> 素材 ID 见 `keyword-results/dirttown-sources.md`（O=官方 / C=社区 / E=编辑）。
> 首批 **8 页**，目标总词数 **≥9,600**（单篇 ≥1,200）。

## 0. 事实基线（写稿直接引用）

| 字段 | 值 | 来源 |
|---|---|---|
| 官方写法 | `Dirt Town` | O1 |
| 开发商 / 发行商 | Skyturns（同一家） | O1 / C1 |
| Early Access 上线 | **2026-12-04**（Steam，Windows + macOS） | O1 / C1 |
| 价格 | **$24.99**；首发 20% off → **$19.99**，至 **2026-12-18** | C1（商店页数据） |
| 平台 | Windows、macOS（Apple Silicon）；无主机版官方记录 | O1 / C1 |
| 联机 | 单人 + **最多 4 人在线 co-op**；Steam Cloud、Family Sharing；25 种语言 | O1 / C1 |
| 品类 | 重机沙盒 / 物理模拟（sim） | O1 / scan |
| 核心循环 | 推土、挖方、运料、铺路、卖料/做合约 → 买机器/配件 | C1 / C3 |
| 地图 | **Flower Hill**（教程/小图）、**The Valley**（大图，含 load-out） | C1 |
| 机器 | EA 上线 **12 台**（另有 4 台在文件里未上线） | C1 |
| 商店价格 | 单钢轮压路机 **140,000**、筛分机 **80,000**、creek pipe **2,000**；配件 3,850–45,000 | C1 |
| 固定合约 | Flower Hill「Sand haul & more」合计 **14,750**；Valley「Sand beach」合计 **21,600** | C1 |
| 材料价 | 10–600 / 吨：Azurite 600、Quartz/Quartz gravel 550、Ironstone 200、Rock 50、Gravel/Roadmix 40、Sand 30、其余 10 | C1 |
| 联机经济 | 世界工资倍率 1.0 / 1.5 / 1.75 / 2.0（1–4 人）；复活费 100 | C1 |
| Demo | 2026-11 demo：目标奖励合计 **2,200**；EA 版 Flower Hill 改为 14,750 | C1 |
| 成就 | 18 个 Steam 成就 | C3 |
| 物理 | 持久地形；湿度影响抓地；水会流动；树/石可破坏；雪（路线图） | O1 / C1 |

> 官方商店页本机直连超时（`store.steampowered.com` / `api.steampowered.com` curl exit 28），
> 以上官方字段由商店页搜索索引 + 多个独立来源交叉确认；MUST NOT 把未确认数值写成官方。

## 1. 分组总览（MECE）

| # | 分组 | 行数 | 覆盖需求面 |
|---|---|---:|---|
| A | 上手 | 1 | 第一小时做什么、核心循环、先挖什么、demo 与正式版差异 |
| B | 操作（反复查阅） | 1 | 键盘/手柄/双摇杆键位、上下车、各机器控制 |
| C | 核心机制（反复查阅） | 1 | grade sticks、auto-level、做坡/找平 |
| D | 机器与配件（反复查阅） | 1 | 12 台机器、价格、规格、哪些在 demo/EA 可用 |
| E | 经济与成长 | 1 | 固定合约、卖料、crew 倍率、先买什么 |
| F | Demo 攻略 | 1 | 沙、找卡车、跳河、推巨石、锁住的挖掘机 |
| G | 联机 | 1 | 4 人 co-op、角色分工、存档/云、跨平台 |
| H | FAQ | 1 | 发售日、价格、平台、Mac、手机、mods、EA 内容量 |

## 2. 建站页表（P0 = 首批）

| # | 页面 slug | 页型 | 目标词（示例） | 搜索意图 | 素材 | 优先级 |
|--:|---|---|---|---|---|---|
| 1 | `beginner-guide` | Beginner | dirt town how to play / guide / tips | 第一小时怎么玩 | O1 C1 C3 | P0 |
| 2 | `controls-guide` | 核心机制（表） | dirt town controls / excavator controls / dozer controls | 查键位 | C1 C2 C3 | P0 |
| 3 | `grade-sticks-guide` | 核心机制 | how to use grade sticks / dirt town ramps / auto level | 学会找平做坡 | C1 C2 C3 | P0 |
| 4 | `machines-guide` | 物品（表） | dirt town machines / excavator / wheel loader / tier list | 查机器和价格 | O1 C1 C3 | P0 |
| 5 | `money-guide` | 成长 | dirt town money / how to make money | 赚钱顺序 | C1 C3 | P0 |
| 6 | `demo-walkthrough-guide` | 深度攻略 | dirt town demo walkthrough / where to put the boulder / find the truck | 打通 demo | C1 C3 | P1 |
| 7 | `multiplayer-guide` | 联机 | dirt town multiplayer / demo coop / 4 player | 怎么联机 | O1 C1 C3 | P1 |
| 8 | `faq` | FAQ | dirt town release date / price / mac / mobile / mods | 购买与平台决策 | O1 C1 C3 | P1 |

## 3. 反向排除（不建页）

- **mobile / android**：商店页无移动版；写进 FAQ 说明「无官方移动版」，不单独建页。
- **characters / skills**：本作是沙盒模拟，无角色/技能系统；这些 Suggest 词是撞名噪声，不建页。
- **minecraft / deli / boulder（地名）**：撞名噪声，不建页；巨石任务写进 demo 攻略。
- **mods**：无 Steam Workshop / 官方 mod 支持记录；写进 FAQ，不单独建页。
