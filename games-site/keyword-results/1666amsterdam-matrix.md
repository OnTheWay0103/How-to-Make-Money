# 1666: Amsterdam — 页面矩阵（词 → 页 → 意图 → 素材源 → 优先级）

> 生成：2026-11-18 | 依据 `keyword-results/1666amsterdam.md`（独立词 175 / 攻略型 19 / 噪声率 7.3% / 品牌锚定率 92.7%）
> 素材源清单：`keyword-results/1666amsterdam-sources.md`（每页 MUST 从那里取来源，MUST NOT 自己找「记忆里的」事实）
> 站目录：`1666amsterdamwiki/`｜域名 `1666amsterdamwiki.vercel.app`

## 一、词表归组（MECE）

| 组 | 覆盖词（原始建议里的代表词） | 页型 | 对应页面 |
|---|---|---|---|
| 入门与循环 | `1666 amsterdam guide` / `walkthrough` / `prologue walkthrough` / `demo walkthrough` | Beginner | `beginner-guide` |
| Esbat 与 Boss | `boss` / `boss fight` / `first boss` / `first boss fight` / `erster boss` / `1666 amsterdam boss fight` | 核心机制/Boss | `esbat-boss-guide` |
| 人物与阵营 | `characters` / `main character` / `character creation` / `character customization` | 角色 | `characters-guide` |
|  witchcraft 与战斗 | 战斗词来自 `Other` 组的 gameplay 类 + 官方 0.2.3 补丁（Perfect Dodge / Kinesia / Witch Hunter） | 核心机制 | `combat-witchcraft-guide` |
| 猫伙伴 Aaron | 官方机制词（`Switch between Noa and Aaron`），Suggest 侧无独立词，属**机制必写页** | 核心机制 | `aaron-cat-guide` |
| 地图与探索 | `1666 amsterdam game map` + 官方 `handcrafted Amsterdam` / `gablestone` | 地图 | `amsterdam-map-guide` |
| 版本与路线图 | 官方 0.2.1 / 0.2.2 / 0.2.3 补丁 + Roadmap + Horror Game Awards 提名 | 版本 | `updates-roadmap-guide` |
| 常见问题 | `co op` / `multiplayer` / `ps5 multiplayer` / `steam deck settings` / `parents guide` / `price` / `release date` | FAQ | `faq` |

**为什么没有 codes 页**：该作无兑换码体系（Suggest 中 `codes` 词未形成聚类），首次交付 8 页不含 codes，
`new-site.mjs` 用 `--no-codes`。

**为什么 multiplayer 词不建 multiplayer 页**：官方 Steam 分类只有 `Single-player`，游戏没有多人模式。
这 3 个词（`co op` / `multiplayer` / `ps5 multiplayer`）是**误搜**，正确处置是在 FAQ 里正面回答
「没有多人模式」，MUST NOT 为此造一个多人页 —— 造了就是编造玩法。

## 二、页面清单（首批 8 页，总词数目标 ≥ 9,600）

| # | 页面 slug | 搜索意图 | 目标词数 | 主关键词 | 素材源（详见 sources.md） |
|--:|---|---|--:|---|---|
| 1 | `beginner-guide` | 第一次进游戏怎么玩、白天黑夜分别做什么 | 1,500 | 1666 amsterdam guide / walkthrough | S1 官方商店页、S2 官方 0.2.3 补丁、S5 官方路线图、C1 Tom's Hardware 入门 |
| 2 | `esbat-boss-guide` | Esbat 是什么、每个 Boss 怎么找真名、满月怎么打 | 1,600 | 1666 amsterdam boss / first boss fight | S1、S3 官方 Midnight Chronicle #08、C2 AltChar 监狱逃脱、C3 Sportskeeda 全流程 |
| 3 | `characters-guide` | Noa / Aaron / Originals / Zaindaris 是谁，能不能改外观 | 1,400 | 1666 amsterdam characters / main character | S1、S4 官方 Midnight Chronicle #06、C4 ggguides |
| 4 | `combat-witchcraft-guide` | 战斗怎么打、法术怎么用、Kinesia 是什么 | 1,500 | 1666 amsterdam combat / witchcraft | S1、S2 官方 0.2.3（Perfect Dodge / Kinesia / Witch Hunter Lv2） |
| 5 | `aaron-cat-guide` | 变成猫能做什么、怎么切换、猫形态解谜 | 1,300 | 1666 amsterdam aaron cat | S1、S2（movement 修正）、C2 |
| 6 | `amsterdam-map-guide` | 阿姆斯特丹怎么分区、gablestone 是什么、资源在哪 | 1,300 | 1666 amsterdam game map | S1、C5 AltChar 资源效率、C6 Igromania 资源采集 |
| 7 | `updates-roadmap-guide` | 现在是什么版本、EA 路线图、值不值得现在买 | 1,300 | 1666 amsterdam update / roadmap | S2 0.2.3、S6 官方 0.2.2、S7 官方 0.2.1、S8 官方奖项公告 |
| 8 | `faq` | 平台、价格、有没有多人、存档、Steam Deck、家长须知 | 1,200 | 1666 amsterdam multiplayer / steam deck settings / price | S1、S5、S2 |

## 三、写作红线

1. 每个事实必须能在 `1666amsterdam-sources.md` 里找到出处；找不到的写 `[Unconfirmed]`，
   MUST NOT 用「一般来说」「通常」补空。
2. 官方措辞优先（Steam 商店页 / Steam 公告 / Panache 官网）。第三方攻略站只能当**线索**，不能当定论。
3. 具体数值（伤害、时长、坐标、掉落率）MUST NOT 编造 —— 官方没给就写「官方未公布」。
4. 没有兑换码 → 不写 codes；没有多人 → FAQ 明确说没有。
5. title 40–60 字符，description 140–160 字符，正文 ≥ 1,200 词，1 个 H1，首段 40–60 词直答。
6. `related:` MUST 用块状数组（内联数组会被静默忽略）。
