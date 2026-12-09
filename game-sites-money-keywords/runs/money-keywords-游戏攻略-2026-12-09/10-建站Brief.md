# 10-建站Brief：Gunfire Reborn 2026 Builds + Planner

日期：2026-12-09  
押注词：`gunfire reborn builds 2026`（8 分，弱押注）  
参照新站：`gunfirereborn.wiki`（2026-12-08 注册，1 天，第 4，15 页）  
状态：**已建站并部署**（2026-12-09）：https://gunfirerebornbuilds.vercel.app；GA4 `G-0Y4SZM1D5K`、广告两位、GSC 验证文件已接；未买自定义域名。

---

## 一、范围

- 一个 5 页小站，不是 15 页 wiki。
- 核心差异：**交互式 build planner + 2026 当前版本 build**；不是再写一套 build 文章。
- 只做 PC/Steam 版；不做手游、不做 mod、不做 codes。
- 第一版 5 页，最多 7 页；不追 `gunfire reborn wiki` 头部词。

## 二、页面（5 页）

| # | 路径 | 主打查询 | 作用 |
|---|---|---|---|
| 1 | `/` 或 `/builds` | `gunfire reborn builds 2026` | 6 套当前版本 build：英雄 + 武器 + 回响 + 卷轴，表格化 |
| 2 | `/build-planner` | `gunfire reborn build planner` | 选英雄/武器/回响/卷轴 → 生成清单 + 分享链接（无登录） |
| 3 | `/lunar-melody-dlc` | `gunfire reborn lunar melody` | 新 DLC：Lang Yao & Loong、4 把新武器、Act V、Season 9 |
| 4 | `/tier-list` | `gunfire reborn tier list 2026` | 16 英雄 + 武器 S/A/B，注明版本 |
| 5 | `/beginner-builds` | `gunfire reborn beginner build` | Reincarnation 1–10 起步 build + 常见错误 |

**内链**：每页顶部导航 `Builds / Planner / Lunar Melody / Tier List / Beginner`；builds 页链到 planner 和 DLC；DLC 页链到 builds；tier 页链到 planner。

## 三、必须有功能

1. **Build Planner（客户端）**：英雄、武器、回响、卷轴四组选择；输出「build 清单 + 复制/分享链接」；URL 参数保存，无登录、无后端。
2. **当前版本标记**：每页 `Last updated` + `Version: Update 12/8 / Season 9`。
3. **来源**：官方 Steam 新闻、官方 patch notes、游戏内数据/公开 wiki；不抄 `gunfirereborn.wiki` 文案。
4. **结构化数据**：`WebApplication`（planner）+ `FAQPage`（builds 页）。
5. **移动端可用**：planner 在手机上一屏可操作。

## 四、差别要求

- 对比 `gunfirereborn.wiki`：它有 15 页内容，没有 planner；我们有 planner + 分享。
- 对比 Fextralife/Steam：它们是文章/wiki，不是可操作工具；我们给「选完就能照着配」的清单。
- **只做 1 个差异点**：planner + 分享。不要同时做伤害计算、codes、mods、cosmetics。
- 如果 4 周内 `gunfire reborn build planner` 没有曝光/点击，planner 不是需求，停。

## 五、内容深度

- builds 页：6 套 archetype，每套写英雄、武器、回响、卷轴、打法、优缺点；800–1,200 词 + 表格。
- DLC 页：新英雄/武器/Act V 事实表；800–1,000 词；只写可核实内容。
- tier 页：16 英雄 + 武器分层；表格 + 一句理由；不写没有证据的伤害数字。
- beginner 页：Reincarnation 1–10 路线；800–1,000 词。
- 全部英文；标题 50–60 字符；description 140–160 字符。

## 六、更新节奏

- 上线首周：每天检查官方 patch notes / Steam 新闻；有新修复就更新 `Last updated`。
- 第 2–4 周：每周至少 1 次；只更新受版本影响的页。
- 不做「每天新写一页」；5 页先跑 4 周数据。

## 七、变现

- 第一版：Adsterra（global + guide 两个 zone）+ 可选 Amazon/游戏周边 affiliate。
- 不卖订阅、不做付费 planner；先看流量。
- 广告不遮挡 planner 操作区。

## 八、验收标准

- [ ] 5 页全部 200，H1=1，title/description 合规。
- [ ] `sitemap.xml` 含 5 页；robots 正常。
- [ ] planner 可选四组、生成清单、复制分享链接；刷新后从 URL 恢复。
- [ ] 移动端 375px 宽可操作，无横向滚动。
- [ ] `Last updated` / `Version` 每页可见。
- [ ] 广告位不遮挡内容；GA4 正常。
- [ ] 构建/部署 exit 0；线上 5 URL 200。

## 九、不做什么

1. 不做 15 页纯文字 wiki（对手 1 天 15 页 + exact-match，拼不过）。
2. 不做伤害/词条 calculator（需要精确数据，先不碰）。
3. 不做 codes / mods / cosmetics / 手游。
4. 不追 `gunfire reborn wiki` 头部词。
5. 不买 `gunfirereborn.wiki` 同类 exact-match（已被注册）；用 `gunfirerebornbuilds.com` 或 `gunfirerebornplanner.com`。
6. 不抄对手文案/结构；只学「当天更新 + 一意图一页」。

## 十、候选域名（2026-12-09 查）

| 域名 | 状态 | 首年价 | 备注 |
|---|---|---|---|
| `gunfirerebornbuilds.com` | 未注册 | $11.81 | 首选；关键词匹配 builds |
| `gunfirerebornplanner.com` | 未注册 | $11.81 | 备选；更贴 planner |
| `gunfirereborn2026.com` | 未注册 | 未查价 | 年份域名，明年弱 |

> `domain_check.py` 的 archive.org 一项两次都「没查成」；注册前需再核一次黑历史。  
> 当前先用免费 `gunfirerebornbuilds.vercel.app`，未买域名；若 4 周数据成立再考虑。

## 十一、怎么算赢算输

- 第 2 周：GSC 有展示；planner 页有点击。
- 第 4 周：`gunfire reborn builds 2026` / `build planner` 至少一个进前 50；展示 >100。
- 第 8–12 周：进前 20；有搜索点击。
- 若 4 周展示 <50 或 planner 0 点击：停，不加页。
