# EXPAND-2026-11-03-A — shiftatmidnightwiki

- 状态：**成功**
- 站点：`shiftatmidnightwiki`（Shift At Midnight）
- 新页 slug：`night-10-bucket-stuck-guide`
- 标题：Shift At Midnight Night 10 Stuck: Bucket, Coffin & Barrels
- 文件：`shiftatmidnightwiki/content/guides/night-10-bucket-stuck-guide.md`
- 线上：https://shiftatmidnightwiki.vercel.app/guides/night-10-bucket-stuck-guide

## 1. 所选玩家问题

**「Shift At Midnight 第 10 夜（Night 10）把桶里的液体倒进坟墓之后卡住——是不是还要找两个桶？桶消失了怎么办？」**

选题依据（三条同时成立才写）：

1. **有真实玩家反馈**：社区排障页 `shiftatmidnight.co/guides/night-10-stuck/`（页面 last reviewed 2026-10-05）明确说明它整理自 Steam 讨论区帖子，并列出三种症状：只刷浏览者、不刷真实顾客；倒完之后找不到桶；拿着桶时不能放下/倒/补，且掉血。帖源跨 2026 年 7 月至 10 月。
2. **具体**：不是「第 10 夜全流程」，而是「桶的数量误解 + 森林双桶补液顺序 + 桶消失/失控后的恢复」。
3. **站内未覆盖**：逐篇 grep 现有 25 篇——`Night 10` 只在 `story-walkthrough` 出现 1 行（「fill a bucket and pour liquid into the grave」）；`bucket`、`barrel`、`coffin`、`Night 10 stuck` 在任何标题与正文中都没有独立展开。昨日已写的 `gas-pump-guide` 讲加油站油泵操作，与森林水桶任务无关。

**查重结论**：与 `story-walkthrough`（13 夜路线）意图不同——本页只答 Night 10 桶任务卡住的诊断与恢复；与 `item-locations`（物品位置）不重叠，桶是任务道具不是可携带物品。

## 2. 玩家反馈与素材来源（真实来源 + 抓取日期）

| 来源 | 层级 | URL | 日期 | 关键内容 |
|---|---|---|---|---|
| Steam 商店页 | Official | https://store.steampowered.com/app/3722330/ | 2026-11-03 抓取 | 「Story Mode with 13 Randomly Generated Shifts」「Gas Station Management」「Interrogate customers」「Multiplayer Proximity chat」；未描述 Night 10 桶任务 |
| Night 10 Stuck: Bucket & Browsers | Community | https://shiftatmidnight.co/guides/night-10-stuck/ | 2026-11-03 抓取（页面 last reviewed 2026-10-05） | 三种症状：只刷浏览者；倒完桶消失；持桶不能放下/倒/补且掉血。引述回复「there are no two extra buckets」「reuse the bucket and refill it from two forest barrels」。明写「Restarting the night is a community suggestion for a vanished or unusable bucket, not guaranteed recovery」「Gasoline is an unsuccessful player experiment」；帖源跨 2026-07 至 2026-10，无 build 标识 |
| Speedrun Walkthrough: All 13 Shifts and the True Ending（AllThingsHow） | Community | https://allthings.how/shift-at-midnight-speedrun-walkthrough-all-13-shifts-and-the-true-ending/ | 2026-11-03 抓取（页面 updated 2026-07-29） | Shift 10 分身：Rudnick Wex / Vivien Marrow / Net Pongsak；血雨回归、武器在前半段更难拿；森林任务「fill a bucket and pour liquid into the grave」；班后揭示宠物需要 $250 手术；未提森林桶或 softlock |
| Shift At Midnight full walkthrough（igra4.ru） | Community | https://igra4.ru/polnoe-prohojdenie-shift-at-midnight-gaid-po-igre/ | 2026-11-03 抓取 | Night 10 血雨回归、前半段武器受限；电话叫去森林；拿桶、装液体、倒进坟墓；之后回店处理 entity。确认桶+坟墓任务，但未给桶数、补液点或 bug 细节 |
| 本站编辑整理 | Editorial | https://shiftatmidnightwiki.vercel.app/guides/night-10-bucket-stuck-guide | 2026-11-03 | 诊断顺序、确认/未确认对照表、班前清单、FAQ |

**采集限制（如实记录）**：本机 `steamcommunity.com` 与 Reddit 仍不可直连；Steam 讨论区原帖无法逐条打开，因此把社区排障页作为二手转述来源并明确标注「它引用的是 Steam 回复，不是开发者声明」。未引用任何无法核验的 Reddit 帖子。官方侧只核到 Steam 商店页；2026 年 7–10 月的官方 Steam 公告中没有检索到 Night 10 水桶修复条目（写作时按「未找到」表述，不写成「不存在」）。

## 3. 事实分级与不可核验项

- `[Official]`：Story Mode 含 13 个随机生成的班次；加油站经营/审讯顾客/ proximity chat 系统；商店页未描述桶任务。
- `[Community]`：Night 10 血雨 + 电话去森林；桶+坟墓任务（三份独立 walkthrough 一致）；一个桶 + 两个森林桶补液；「没有两个备用桶」；分身名单；宠物 $250 手术；桶消失/失控后的重启建议。
- `[Unconfirmed]`（正文 3 处，均带标签）：补液是否对玩家造成伤害（单一账号）；汽油是否可替代（玩家实验，社区称失败）；重启是否能恢复（有人成功有人不成）。
- **未编造数值**：全文只有 13 个班次、3 个分身名、$250 手术费（社区 walkthrough）、以及「一个桶 + 两个桶补液」（社区排障页）。没有编造桶的容量、任务时限、伤害数值或掉落率。

## 4. 规格自检

| 项目 | 结果 |
|---|---|
| 正文词数 | **1,409**（口径 1,200–1,500，按 `seo-check.mjs` 的 countWords 口径） |
| title | 58 字符（40–60） |
| description | 146 字符（140–160） |
| H1 | 1 个 |
| 首段 | 60 词（40–60） |
| 站内链接 | 8 个唯一 slug，全部存在 |
| related | 块状数组 6 条，全部存在 |
| 表格 | 5 个 |
| 重复 | 站内 title/description 无重复（seo-check ERROR 0） |
| 未确认/社区标注 | `[Unconfirmed]` 3 处；`[Community]` 覆盖每条社区事实 |

## 5. 命令与 exit code

| 命令 | Exit | 结果 |
|---|---:|---|
| `node scripts/expansion-targets.mjs --verify shiftatmidnightwiki` | 0 | 在本轮可扩清单内：PV30≈1159 状态=加码 |
| `node scripts/lint-guides.mjs shiftatmidnightwiki` | 0 | 26 篇通过（0 ERROR / 24 存量 WARN） |
| `node scripts/seo-check.mjs --site shiftatmidnightwiki`（本地） | 0 | ERROR 0 / WARN 86 |
| `node scripts/check-ad-slots.mjs shiftatmidnightwiki` | 0 | 通过 1 / 失败 0 |
| `node scripts/check-site-residue.mjs shiftatmidnightwiki` | 0 | 无模板残留 |
| `./deploy-wiki-site.sh shiftatmidnightwiki` | 0 | 部署 `shiftatmidnightwiki-52rxjb9d4-…`，脚本报 HTTP 200 |
| `node scripts/seo-check.mjs --site shiftatmidnightwiki --live --report .agent/seo-fix-shiftatmidnightwiki.md` | 0 | ERROR 0 / WARN 97（全为存量） |
| `node scripts/check-ad-slots.mjs shiftatmidnightwiki --live` | 0 | 通过 1 / 失败 0 |

## 6. QA quick 结论

- **虚构检测**：✅ 通过。Rudnick Wex / Vivien Marrow / Net Pongsak、$250 手术、血雨、桶+坟墓任务均出自两份独立社区 walkthrough；「一个桶 + 两个森林桶」出自社区排障页并注明其为 Steam 回复转述；官方只用于 13 班次与系统清单。无自造任务、NPC、桶数或伤害数值。
- **模板残留**：✅ `check-site-residue.mjs` exit 0。
- **内部一致性**：✅ 与 `story-walkthrough` 一致（该页只一行带过桶任务，本页展开）；与 `gas-pump-guide` 不冲突（油泵 vs 森林水桶是两个道具链路）；`boss-tactics` / `entity-survival-guide` / `money-guide` / `pets-guide` 仅内链，不重复内容。
- **诚实标注**：✅ 社区事实逐条 `[Community]`；三条单一来源或矛盾说法标 `[Unconfirmed]`；官方无修复写成「未找到」而非「不存在」。
- **结论：PASS**（无 🔴 / 无 🟡）。

## 7. 部署与线上验证

- 最终部署：`https://shiftatmidnightwiki-52rxjb9d4-zhaoq0103s-projects.vercel.app`
- 验证方式：`dig @1.1.1.1 shiftatmidnightwiki.vercel.app` 取 IP `216.198.79.67` + `curl --resolve`。
- `/guides/night-10-bucket-stuck-guide` → **HTTP 200**（69,432 B）
- `<h1>` 数量 = **1**
- 广告容器 `id="container-` = **1**（攻略页由 `GuideLayout` 内联，`PageAdBanner` 按路径排除 `/guides/*`；`check-ad-slots --live` exit 0）
- `<title>` = `Shift At Midnight Night 10 Stuck: Bucket, Coffin &amp; Barrels · Shift At Midnight Wiki`
- canonical = 自身 URL `https://shiftatmidnightwiki.vercel.app/guides/night-10-bucket-stuck-guide`
- `/sitemap.xml` 含该 slug（1 条）；`/guides` 列表含该 slug（1 条）
- 正文关键短语「there are no two extra buckets」出现 2 次、「Rudnick Wex」出现 2 次（渲染成功）

## 8. 遗留问题 / 说明

1. Steam 讨论区与 Reddit 本机不可直连；帖子原话经社区排障页转述，正文已标「Community」，未升级为官方口径。
2. 「一个桶 + 两个森林桶」目前只有一份详细社区来源；三份 walkthrough 只确认「桶 + 坟墓」，未确认桶数与补液点。若后续有第二份独立来源，可把该条从单源升级。
3. 「重启是否修复」社区明确写为不保证；正文没有写成解法。
4. seo-check 的 97 条 WARN 全为存量（title/description 长度、旧页词数、首段长度、canonical），按 2026-10-29 决定不处理；新页未新增 WARN。
5. `deploy-wiki-site.sh` 输出的 `alias → 未知` 是脚本已知现象；已按 Profile 用内容级验证（新页 200 + 新标题 + 新 slug 进 sitemap 与 /guides）确认生产 alias 指向本次部署。
6. 未 git commit / 未 push（按指令）。未改 `lib/seo-config.ts`、`lib/adsterra-zones.ts`，未改其他站点目录，未手写 `AdsterraSlot`。

## 9. 本轮文件清单

- 新增：`shiftatmidnightwiki/content/guides/night-10-bucket-stuck-guide.md`
- 新增：`.agent/expand-shiftatmidnightwiki-2026-11-03.md`（本文件）
- 脚本重新生成：`.agent/seo-fix-shiftatmidnightwiki.md`（seo-check 报告，内容为存量 WARN 清单）
