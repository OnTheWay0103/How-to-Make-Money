# V1 现有站 GSC 补页任务（来自 V3 Money Keywords 第 3 轮）

- 生成日期：2026-11-21
- 来源：`How-to-Make-Money/game-sites-money-keywords/runs/money-keywords-GSC缺口-2026-11-21/09-报告.md`
- 数据：V1 的 `keyword-results/*-gsc-gaps.md`，GSC API，窗口 2026-10-06 → 2026-11-02
- 结论：**不新开站；在现有 V1 站补页面/小节。** 现有页已经排在前 10（3.2–7.2），只差对应意图的页面或小节。

## 执行记录（2026-11-24）

- ✅ **P0 `gotownwiki`**：`content/guides/best-layout-guide.md` 扩写为完整 layout ideas 页（starter crossroads / production belt / tourist quarter 三套模板 + zone-by-zone + 常见错误 + 检查清单；1,774 词）。`node scripts/seo-check.mjs --site gotownwiki`：ERROR 0。
- ✅ **P1 `moonlightpeakswiki`**：`potions-guide.md` 原本已有 Luck Dust 小节（GSC 缺口文件偏旧）；本轮补「Lucky Dust」别名、H2 改为「Moonlight Peaks Lucky Dust — How to Get Luck Dust」、加 FAQ 问答，标题/描述收进 query。`seo-check`：ERROR 0。
- ✅ **P1 `sephiriawiki`**：`builds-guide.md` 原本已存在（GSC 缺口文件偏旧）；本轮加「Sephira builds」拼写别名、Quick Build Picks 表、Build FAQ，标题/描述收进 query。`seo-check`：ERROR 0。
- ⛔ **P1 `nivalisnightswiki`：未写**。Steam 指南详情页 429、wiki.gg Cloudflare 403、Fandom/DuckDuckGo 不可达；只有 Google AI 摘要的高层描述（25 步、Ava、Gideon、Harbour Overlook、Alan Fontus），不足以写完整步骤，按双源规则不编。需要本人提供任务步骤截图/攻略原文，或等 Steam 指南可访问后再写。
- ⏸ **P2 `waterparksimulatorwiki`**：未做（等 P0/P1 验证后再评估）。
- **改动状态**：3 个文件已在工作区修改，**未 commit、未部署**；请 V1 会话按本仓 QA/部署流程复核后提交。

## 执行前必读

- 补页素材按 V1 的双源规则走，**不编造游戏内容**。GSC query 只证明有人这么搜，不证明游戏里有这个东西。
- 只改本任务指定的站，不动其他站。
- 每页做完按 V1 的 QA/部署流程走，记录改动文件、部署结果、线上 URL。
- 4 周后重新拉这 4 个站的 GSC，比较曝光/点击/CTR/排名；生效判据＝对应查询从缺口清单消失、点击上升。
- 数据窗口截至 2026-11-02，执行前建议先重拉一次确认趋势。

---

## P0（先做，最快见效）

### 1. `gotownwiki` — 补「Go-Go Town Layout Ideas」专门页/大节

- 目标站：`games-site/gotownwiki/`
- Query：`gogo town layout ideas`
- GSC 证据：28 曝光 / 3 点击 / CTR 10.71% / 平均排名 3.2（28 天）
- 现状：没有专门页；最接近 `achievements-guide`
- 要做：
  - 新增页或大节，标题/H1 直接写 **Go-Go Town Layout Ideas**。
  - 内容：分区模板（crop / ranch / fishing 分开，worker 不跨区）、processor 紧邻 generator + dedicated storage、商店靠近游客落点、道路/地铁连接远端、移动建筑不耗体力、早期/中期/后期各一套示意。
  - 用文字/表格/ASCII 示意即可，不编游戏截图。
- 验收：页面可访问；H1 含 query；内链到现有 guide；4 周后该 query 点击上升或从缺口清单消失。
- 注意：AI 摘要已经给出布局原则，页面必须比摘要更具体（分区示例、worker 规则、阶段模板），否则没有增量。

---

## P1（接着做，接住已有排名）

### 2. `nivalisnightswiki` — 补 Thaddeus Retirement 任务页

- Query：`nivalis nights thaddeus retirement`
- GSC：36 曝光 / 0 点击 / 0.00% / 平均排名 5.6
- 现状：无专门任务页
- 要做：25 步流程、起始条件（离开前和 Thaddeus 对话）、Gideon 与 Ava、Docks / Harbour Overlook 最高点、Alan Fontus、对话失败分支、成就点；不确定的标「待核实」。
- 验收：页面可访问；步骤可跟做；内链角色/任务页。

### 3. `moonlightpeakswiki` — 补 Lucky Dust 小节/页

- Query：`moonlight peaks lucky dust`（德语变体 `glücksstaub` 也归这组）
- GSC：29 曝光 / 0 点击 / 0.00% / 平均排名 7.1
- 现状：最接近 `potions-guide`，无专门小节
- 要做：在 `potions-guide` 补一节 **Lucky Dust (Luck Dust)**，或新页：
  - Rabbicula 解锁（Year 2 Spring，Luna's Farm 2,800）
  - 掉落/挖点、shovel / Hellkitten form、happiness 影响数量
  - Rabbicula 吃作物，需要围栏
  - Love Potion 配方（1 Luck Dust + 1 Hold-Me-Close + 1 Muse Nut + 1 Amour + 1 Suffrain Powder）与售价
  - 送礼（除 Death 外通用）、直接售价
  - 不确定的标「待核实」
- 验收：小节标题含 query；4 周后点击/排名变化。

### 4. `sephiriawiki` — 补 builds 页

- Query：`sephira builds`（GSC 会纠成 `sephiria builds`）
- GSC：35 曝光 / 1 点击 / 2.86% / 平均排名 7.2
- 现状：无 builds 页
- 要做：新增 builds 页：
  - top build 方向（magitech katana + electrocution + chakrams、fire aura、sword & shield 等）
  - 武器/神器组合、Hard Mode 差异
  - 来源标 Reddit / Steam / 实测；不编数值
- 验收：页面可访问；内链武器/神器页。

---

## P2（做完 P0/P1 再评估）

### 5. `waterparksimulatorwiki` — 游戏专用 layout designer/planner

- Query：`water park layout designer`（45 曝光 / 0 点击 / 0.00% / 排名 14.2）+ `water park planner`（30 / 0 / 0.00% / 19.1）
- 现状：有 `park-design-layout-guide`，但没接住工具意图
- 要做：游戏专用页/工具，**标题必须含 "Waterpark Simulator"**；先做静态布局模板 + 可勾选清单，再考虑交互；不要写成现实水上乐园设计。
- 验收：H1 含游戏名；4 周后排名/点击变化。

---

## 不做

- `moonlight peaks casino`（2,982 曝光 / 0 点击 / 排名 15.7）：**误搜陷阱**，游戏里没有赌场；不要写「赌场攻略」。可写「Is there a casino in Moonlight Peaks? No…」的诚实解释页，但不列入本轮任务。
- `the mound interactive map`：Gamer Guides 已有 809 markers，moundcodex 已有交互地图；成本高、胜率低。
- 新开同名 `.wiki` 域名：第 1 轮已证明是红海（发售 1–5 天内被抢注）。
- 静态游戏工具/数据库：第 2 轮已证明需要数据护城河（存档解析、pick 率、live prices）。

---

## 参考文件

- 第 3 轮完整报告：`game-sites-money-keywords/runs/money-keywords-GSC缺口-2026-11-21/09-报告.md`
- 候选词全表：`game-sites-money-keywords/runs/money-keywords-GSC缺口-2026-11-21/08-候选词全表.html`
- 三轮总结：`game-sites-money-keywords/README.md`
- 原始 GSC 缺口：`games-site/keyword-results/*-gsc-gaps.md`
