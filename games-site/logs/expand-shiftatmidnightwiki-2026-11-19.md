# 扩充记录 — shiftatmidnightwiki — 2026-11-19

## 1. 本轮结论（先给结论）

- **WROTE**：新增 1 篇 `thieves-shoplifters-guide`
- 标题：`Shift At Midnight Thieves: Catch Shoplifters or Let Them Go`（59 字符）
- 搜索意图：决策型（小偷/扒手怎么处理：两个对话选项、杀了会不会被罚、怎么抓、联机为什么卡死）
- 词数：**1,490**（`seo-check` 口径，正文，不含 frontmatter / URL）
- 线上：`https://shiftatmidnightwiki.vercel.app/guides/thieves-shoplifters-guide` **HTTP 200**（两个 A 记录均验）
- 证据强度：**中强**——GSC thief 词族合计曝光 ~74、点击 8，且「how to catch/stop thieves」这类明确问法 0 点击；Steam 讨论区 4 条独立玩家帖 + 2 条官方/发行方回复；站内 0 篇专门页，现有页面只有一句话带过。

## 2. 选题依据

### 需求证据（GSC，窗口 2026-10-14 → 2026-11-10，取自 `logs/gsc-raw.json`）

| query | 曝光 | 点击 | 平均排名 | 当前落点 |
|---|---:|---:|---:|---|
| shift at midnight thieves | 28 | 7 | 3.0 | `/guides/enemy-bestiary`（该页只有 1 句） |
| shift at midnight thief | 15 | 1 | 7.9 | `/guides/enemy-bestiary#enemy-overview-table` |
| how to catch thieves in shift at midnight game | 8 | 0 | 7.8 | `/guides/enemy-bestiary` |
| how to stop thieves in shift at midnight | 7 | 0 | 20.7 | `/guides/advanced-tactics` |
| shift at midnight shoplifters | 10 | 0 | 6.0 | `/guides/story-walkthrough` |
| shift at midnight dont pay bill | 6 | 0 | 5.3 | — |
| shift at midnight criminal on the run | 5 | 1 | 1.4 | `/guides/enemy-bestiary` |

合计约 74 曝光 / 8 点击。头部词排名第 3 却只有一句话答案。

### 玩家原声（Steam 讨论区，2026-11-19 实时抓取）

| 来源 | 日期 | 原文要点 |
|---|---|---|
| 讨论区「Stealing」 | 2026-07-23 | OP：「Do we tell them "You may leave" or "Give items back" There are no question marks or anything so it feels odd whats the option for "GIVE ME BACK WHAT YOU STOLE"」；回帖 Caybob：「if they don't give the items back, kill them and the game doesn't punish you for it...」；回帖 Killermajaro：「Treat thieves the same you would as a doppleganger. Neither are human」 |
| 讨论区「For Creator, another gamebreaker」 | 2026-09-21 | Fafnir131：「when the night comes of the first shoplifters, when i wanna catch them in the store, without alarm and a costumer stays near, i catched the thief and the costumer speaked to me, i can't do any action no more」 |
| 讨论区「screen keeps becoming uninteractable-unplayable」 | 2026-07-23 | Betelgeuse：「Just now I went to stop a thief but also got pulled into a conversation by a customer at the exact same time, it froze my screen and both people so my co-op person couldn't dismiss them and I have to restart entirely.」Jake Kwalee（Kwalee 发行方账号）2026-07-24 回复：「ty for the report weve had it a few times!」 |
| 讨论区「Severe lag/bugs while playing two-player...」 | 2026-07-26 | Toby_Tired：「If one player talks to a thief while the other talks to a customer at the same time, the thief's dialogue options become glitched.」hermionekw **[developer]** 2026-07-27 回复：「Thank you for reporting these bugs! I have logged them to be checked」 |
| 讨论区「A comprehensive list on doppelgangers」 | 2025-12-23（demo 期） | Secra：「shoot the robber once in the chest so you don't lose anything」——仅在正文标注为 demo 期、正式版未确认 |

### 为什么现有 52 篇没覆盖

全站 grep：`shoplift` **0 命中**；`thief/thieves/theft` 仅出现在 `enemy-bestiary`（1 句）、`boss-tactics`（2 句）、`advanced-tactics`（3 步）、`story-walkthrough` 表格、`solo-guide`/`survival-strategies` 各 1 句、`all-doppelgangers-list` 1 句。**没有任何一篇写**：

- 柜台两个选项（"You may leave" / "Give items back"）分别是什么、选了会怎样；
- 杀了小偷会不会被罚（与「误杀人类要扣钱」的规则冲突）；
- 小偷算不算人类（玩家说法与站内现有说法相反）；
- 联机双对话冻结的 bug 与官方确认（3 条独立报告 + 2 条官方回复，站内 0 处）；
- robber 与 thief 是两种事件。

`advanced-tactics` 的 3 步只回答「追还是打」，其余问法（catch / dialog option / punished / co-op）无落点。

### 被否掉的候选（原因）

| 候选 | 信号 | 否决原因 |
|---|---|---|
| tv tropes / tvtropes | GSC 28+26+26+23 | 指向第三方站点 TVTropes，不是本站可服务意图 |
| cobra cola | GSC 10+9+7（含「what does cobra cola do」） | 官方页面、公告、Steam 讨论区均 0 命中，无法证实是游戏内物品，素材不足 |
| crystal compton / sad face plant / dumpster guy | GSC 10~13 | 同上，无任何一手来源，不能凭 GSC query 编内容 |
| invisible man / camouflage guy | GSC 11 | 已被 `all-doppelgangers-list` / `antler-men-forest-folk-guide` 覆盖，属同义重复 |
| gnome guy / norbert blocking door | GSC 26/23 | `norbert-the-gnome-guide` 已专门覆盖 |
| 角色名批量（trey banks / frank park / jin seo / dia nuur / oswald snoot） | GSC 48/23/19/16/12 | `new-customers-guide` 已排名 5–7，正确动作是补小节，新开页会自噬 |
| 顾客 patience / day 13 计时 | Steam 2 帖反馈真实 | 无 GSC 需求，且属补充小节；本轮不占新页 |
| rudnick / rudnick wex | GSC 25+8 | `all-doppelgangers-list` 已有「Who Is Rudnick Wex?」小节，是内链/标题问题不是新页 |
| rat / mice | GSC 19 | `shop-rating-cleaning-guide` 已有完整小节（活鼠搬 dumpster ≈$3） |

## 3. 与现有 52 篇的查重结论

| 意图 | 现有覆盖 | 结论 |
|---|---|---|
| 小偷是什么 / 是不是 doppelganger | `boss-tactics` 1 句「human threat, not doppelgangers」 | 新页展开，并把「算不算人类」的争议单列 |
| 追还是打 | `advanced-tactics` 3 步、`enemy-bestiary` 1 句 | 新页不重写这套，只作为第 3 步引用并给内链 |
| 两个对话选项 | **全站 0 处** | 新建 |
| 杀了会不会被罚 | **全站 0 处** | 新建 |
| 联机冻结 bug | **全站 0 处** | 新建（含官方回复） |
| robber 与 thief 区别 | **全站 0 处**（`shop-rating-cleaning-guide` 只在来源里引了 1 条 robber 免疫熊夹的玩家报告） | 新建 |
| Shift 7 时间点 | `story-walkthrough` 表格、`boss-tactics` 有 | 新页引用并明确标注「论坛原文没有给夜晚号，Shift 7 来自社区攻略」 |

判定：**无自噬**——头部词落点 `enemy-bestiary` 是威胁清单页，回答的是「有哪些怪」，不是「怎么处理偷窃事件」；新页把决策与联机处理讲全，两者内链互通。

## 4. 来源表

| # | 来源 | 层级 | URL | 访问/发布 | 用途 |
|---|---|---|---|---|---|
| O1 | Steam 商店页（appdetails，HTTP 200） | Official | https://store.steampowered.com/app/3722330/Shift_At_Midnight/ | 2026-11-19 抓取 | 13 个随机班次、doppelganger 判定规则；**全文无 thief/shoplift/robber** |
| O2 | Steam News API（36 条全量） | Official | https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3722330&count=100&maxlength=0&format=json | 2026-11-19 抓取 | 逐条检索 thief/thieves/shoplift/steal/robber/theft **0 命中**；仅 2025-09-29 demo FAQ 有「random silly/scary/funny events」 |
| O3 | 讨论区「Severe lag/bugs...」开发者回复 | Official（[developer] 徽章） | https://steamcommunity.com/app/3722330/discussions/1/581677784229860108/ | 2026-07-26 发帖 / 2026-07-27 回复 / 2026-11-19 抓取 | 开发者承认 thief 对话 bug 并记录 |
| O4 | 讨论区「screen keeps becoming uninteractable」发行方回复 | Official（Kwalee 员工账号） | https://steamcommunity.com/app/3722330/discussions/0/581677493394813303/ | 2026-07-23 / 2026-07-24 / 2026-11-19 | 发行方确认「weve had it a few times」 |
| C1 | 讨论区「Stealing」 | Community | https://steamcommunity.com/app/3722330/discussions/0/581677493394796899/ | 2026-07-23 / 2026-11-19 | 两个对话选项原文、「不罚」、人类争议 |
| C2 | 讨论区「For Creator, another gamebreaker」 | Community | https://steamcommunity.com/app/3722330/discussions/0/569298022367931550/ | 2026-09-21 / 2026-11-19 | 「first shoplifters」夜晚、在店内抓、alarm 措辞 |
| C3 | 讨论区「screen keeps becoming uninteractable-unplayable」 | Community | https://steamcommunity.com/app/3722330/discussions/0/581677493394813303/ | 2026-07-23 / 2026-11-19 | 双对话冻结、需队友解围 |
| C4 | 讨论区「Severe lag/bugs...（两人联机）」 | Community | https://steamcommunity.com/app/3722330/discussions/1/581677784229860108/ | 2026-07-26 / 2026-11-19 | thief 对话选项 glitch |
| C5 | 讨论区「A comprehensive list on doppelgangers」 | Community（demo 期） | https://steamcommunity.com/app/3722330/discussions/0/690870479611973333/ | 2025-12-23 / 2026-11-19 | robber 一枪胸口；正文已标注 demo 期 |
| E1 | 决策顺序、抓法、联机分工、未确认清单 | Editorial | https://shiftatmidnightwiki.vercel.app/guides/thieves-shoplifters-guide | 2026-11-19 | 本站整理，非开发者声明 |

### 事实分级

- `[Official]`：13 个随机班次；doppelganger 判定与「确认是人才放走」；官方从未在商店页/公告里描述偷窃事件；开发者与发行方均已确认 thief 对话 bug 存在。
- `[Community]`：柜台两个选项；「Give items back」可能被拒；拒绝后击杀不被罚；在店内拦截；联机双对话会冻结/glitch；Shift 7 来自社区攻略而非论坛原文；robber 一枪胸口（demo 期）。
- `[Unconfirmed]`：小偷是否算人类；「You may leave」的代价；被盗数量与计入哪个账户；alarm 指什么；Shift 7 是否固定；联机 bug 是否已修；Endless 是否有小偷。
- **未编造**：没有虚构价格、数量、数值、成就、补丁号或玩家引述；demo 期内容在正文与来源里双重标注。

## 5. 构建与检查

```
cd shiftatmidnightwiki && pnpm install --prefer-offline && pnpm build
```

- `pnpm install`：Already up to date（pnpm v12.15.0）
- `pnpm build`：exit 0，`● /guides/thieves-shoplifters-guide` 出现在 prerender 路由列表（66/66 页）

| 检查 | 命令 | 结果 |
|---|---|---|
| 指南 lint | `node scripts/lint-guides.mjs shiftatmidnightwiki --changed` | 全部通过 ✅ |
| SEO（部署前） | `node scripts/seo-check.mjs --site shiftatmidnightwiki --live --report logs/seo-fix-shiftatmidnightwiki.md` | **exit 0**，ERROR 0 / WARN 87 |
| 广告位（部署前） | `node scripts/check-ad-slots.mjs shiftatmidnightwiki --live` | ✅ 通过 |
| SEO（部署后） | 同上 | **exit 0**，ERROR 0 / WARN 87（全部为存量 WARN，新页 0 条） |
| 广告位（部署后） | 同上 | ✅ 通过 |

WARN 说明：87 条全部是存量页的 title/description 长度、词数、canonical 等已知项（按 2026-10-29 决定暂不处理），**新页未产生任何 WARN**。

## 6. QA quick 结论（按 `quality-assurance` skill）

- **虚构检测**：核心名词 `thief` / `shoplifter` / `You may leave` / `Give items back` 均在 Steam 讨论区原文命中；`Shift 7`、`robber` 已按来源降级标注；未出现官方从未公布的数值或名字。**无 🔴**。
- **模板残留**：新文件 grep 其他站名（SpiritVale / Witchspire / Mistfall / Aincrad / The Mound / Waterpark / Nivalis 等）**0 命中**。
- **内部一致性**：与 `boss-tactics`「thieves are a human threat」的表述差异已在正文显式写出并标 `[Unconfirmed]`，不构成互相矛盾；`advanced-tactics` 的「shooting beats chasing」在新页以 `[Community]` 引用，未升级为事实。
- **诚实标注**：`[Community]` / `[Unconfirmed]` 逐段标注；单列「What is still unconfirmed」6 条；robber 段明确写 demo 期与单例报告。
- **结论**：**无 🔴 阻断**；🟡 记录：robber 一枪胸口只有 demo 期单源，已在正文与表格标注置信度，后续若拿到正式版玩家报告应更新。

## 7. 部署与线上验证

- 命令：`./deploy-wiki-site.sh shiftatmidnightwiki`
- 新部署：`https://shiftatmidnightwiki-jpjxlwn65-zhaoq0103s-projects.vercel.app`
- 脚本提示「vercel inspect 取不到生产别名」→ 已按 memory `vercel-dns-poisoning-local` 自行验证：

| 检查 | 结果 |
|---|---|
| `dig +short shiftatmidnightwiki.vercel.app` | 64.29.17.195 / 216.198.79.195 |
| `curl --resolve … /guides/thieves-shoplifters-guide` | **HTTP 200**（两个 IP 均 200，69,951 B） |
| `<title>` | `Shift At Midnight Thieves: Catch Shoplifters or Let Them Go · Shift At Midnight Wiki` |
| `<h1>` 数量 | **1** |
| meta description | 156 字符 |
| 正文关键词 | `You may leave` / `Give items back` / `shoplifter` / `co-op freeze` 均命中 |
| canonical | 存在 |
| sitemap | 含 `thieves-shoplifters-guide`（1 条） |

## 8. 改动文件

- 新增：`shiftatmidnightwiki/content/guides/thieves-shoplifters-guide.md`
- 更新：`logs/expand-shiftatmidnightwiki-2026-11-19.md`（本文件）
- 更新：`keyword-results/shiftatmidnightwiki-sources.md`（追加 2026-11-19 轮次来源）
- 附带：`keyword-results/shiftatmidnight-gsc-gaps.md` 被 `node scripts/gsc-gaps.mjs` 重新生成（窗口 2026-10-14 → 2026-11-10），属机器产物，内容为更新后的同站数据
- 未改动：`lib/seo-config.ts`、`lib/adsterra-zones.ts`、广告代码、`app/layout.tsx`、其他站点
- 未执行：git commit / push

---

# 扩充记录 — shiftatmidnightwiki — 2026-11-19 21:00 轮（美东上午轮）

> 同一站点同日第二轮扩充（04:00 轮写 `thieves-shoplifters-guide`，本轮写 `coop-items-disappearing-guide`）。

## 1. 本轮结论

- **WROTE**：新增 1 篇 `coop-items-disappearing-guide`
- 标题：`Shift At Midnight Co-op Items Disappearing: What to Try`（55 字符）
- 搜索意图：联机物品丢失/消失/desync 排障
- 词数：正文约 **1,462**（不含表格）；首段 62 词
- 线上：`https://shiftatmidnightwiki.vercel.app/guides/coop-items-disappearing-guide` **HTTP 200**（H1=1）
- 证据强度：**中强**——4 条独立 Steam 帖、9 条带日期回复，覆盖 2026-09-30 → 11-14，英文/俄文/中文三组；官方公告全量 0 命中

## 2. 选题理由

1. **高频且跨月跨语言**：不是单帖孤证。
2. **症状具体**：host 不受影响、guest 掉地/拾取即消失；一条回复给出触发时点（第 5 班后）；俄文帖描述拾取即消失后无法再拾取。
3. **站内 53 篇全未覆盖**：bug-fixes 只写单人拿不起物品与顾客物品消失，multiplayer-faq 只写入局失败，pc-performance 只写单人性能。
4. **官方从未描述**：Steam News API 全量 36 条按 item/drop/vanish/disappear/desync/sync/lag 扫描 0 命中；三条含修复的 changelog 均为泛化措辞。

## 3. 内容边界

- 明确写「无官方确认、无 changelog 命名、无公开技术成因」，不编 netcode 解释。
- 8 条排障步骤全标 `[Editorial]`；官方 `network-issues-patch` 明确标为入局修复、对物品同步未验证。
- 与单人 pickup bug / 顾客物品消失 / 补货锁屏三个近邻问题切开并互链。

## 4. 校验证据

| 检查 | 结果 |
|---|---|
| `pnpm build` | exit 0，67 页，含新页 |
| `lint-guides shiftatmidnightwiki` | 0 ERROR（23 WARN 为既有文件 H1 告警） |
| `check-site-residue` | exit 0 |
| `seo-check --site … --live` | exit 0，ERROR 0 / WARN 87（既有长度/canonical，暂不处理） |
| `check-ad-slots --live` | exit 0 |
| 线上页面 | 200、H1=1、title 一致 |
| sitemap / `/guides` | 均含该 slug |
| 内链 | 5 个目标 slug 全部存在 |

## 5. 改动文件

- 新增：`shiftatmidnightwiki/content/guides/coop-items-disappearing-guide.md`
- 更新：`logs/expand-shiftatmidnightwiki-2026-11-19.md`（本文件，追加本节）
- 更新：`keyword-results/shiftatmidnightwiki-sources.md`（追加本轮来源）
- 未改动：`lib/seo-config.ts`、`lib/adsterra-zones.ts`、广告代码、`app/layout.tsx`、其他站点
