# QA (quick) — waterparksimulatorwiki — 2026-11-05

## 范围

- 材料版本：HEAD `0a879e2` + 未提交新稿
- 审查对象：`waterparksimulatorwiki/content/guides/lifeguard-drowning-rescue-guide.md`（新增 1 篇，1,498 词）
- 线上：https://waterparksimulatorwiki.vercel.app/guides/lifeguard-drowning-rescue-guide
- 上游交接：`.agent/expand-waterparksimulatorwiki-2026-11-05.md`

## 结果

**QA: ❌ FAIL（🔴 2 / 🟡 6）** — 两处事实/来源表述需改；结构、残留、SEO、广告位、线上全部通过，修完可直接复验。

| 审查重点 | 结论 | 说明 |
|---|---|---|
| 1 编造检查 | ❌ 2 处 | 4 个特别核数值全部通过；Kade 冲突定性、Yogi 任务归属错误 |
| 2 一致性 | ⚠️ 2 处 | 与 `visitor-problems-guide`、`money-making-guide` 各 1 处冲突；其余一致 |
| 3 模板残留 | ✅ | `check-site-residue` exit 0；占位符/跨游戏名 grep 0 |
| 4 结构 | ✅ | title 60 / desc 151 / H1 1 / 首段 57 词 / related 块状 6 / 内链 6 / sources 25 |
| 5 线上 | ✅ | HTTP 200、H1=1、canonical 自身、广告容器 1、sitemap 收录、/guides 已列 |

## 🔴 阻断（2）

### 🔴-1 Kade「官方 vs 第三方」冲突定性错误

证据位置：正文行 211、251；sources 行 99、149。

- 正文称第三方「poster unlock + deliberately bad joke hire」与官方口径冲突，「so trust the patch note」（行 211）。
- 但官方 2026-08-21 原文同时写了 `(obtainable via a secret way)` 与 `You can find them in the usual hiring list`（正文自己的 sources 行 99 已引全句，线上 Sources 块也渲染了这句）：
  https://store.steampowered.com/news/app/3293260/view/1841579228669287
- 第三方 star-staff 页的原话是：「The patch notes call him efficient with "his own personality (obtainable via a secret way)", and the secret is his own lifeguard poster.」——poster 是对官方「secret way」的解释，**解锁方式并不冲突**；真正冲突的只有「efficient」vs「deliberately bad joke hire」。
  https://waterparksimulatorgame.wiki/guides/star-staff/
- 影响：读者会以为第三方的解锁说法被官方否定；`What is not confirmed`（行 251）同样只写「official = usual hiring list」，漏掉「secret way」，并不可靠。
- 建议（不代改）：拆成两条原子裁定——
  (a) 解锁方式：官方「secret way」+ 第三方「poster」→ 标 `[Third-party]`，方法本身可 `[Unconfirmed]`；
  (b) 质量：官方「efficient」vs 第三方「joke hire」→ 这才是真冲突。
  同步修改 sources 行 149 的「directly contradicted by the official announcement」表述。

### 🔴-2 「A Yogi mission requires drownings」无来源，且与官方/站内不符

证据位置：正文行 234；sources 行 74。

- 官方 0.4.22 是两条独立 bullet：`Easy mode - The drowning mission increases the number of drownings while it is active...` 与 `Easy mode - the number of times a pool needs to be cleaned with chlorine during this Yogi mission goes up...`（后者指 chlorine 清理）。官方**没有**把 drowning mission 归给 Yogi。
  https://store.steampowered.com/news/app/3293260/view/1833968530888803
- Yogi 任务页列 21 个 wellness 目标（sauna / hot tub / Zen Towel / Taser 30 guests / chlorine / trash 等），全文 `drown` 命中 **0**：
  https://waterparksimulatorgame.wiki/guides/yogi-quests/
- 站内 `endgame-guide.md` 行 56 也说 Yogi quests「mostly buying and building intricate, expensive equipment」，本页与之不一致。
- 影响：把 drowning mission 写成 Yogi/wellness quest 属具名归属错误；行 244「Check the quest log」也随之误导。
- 建议（不代改）：改成官方原词「the drowning mission」，删掉 Yogi/wellness 归属；sources 行 74 的「Confirms a Yogi mission that requires drownings to occur」一并删除。

## 🟡 记录（6）

1. **`tool shed` 被包进 `[Official]` 句**（行 168）。官方只支持 chair（0.2.32）与「different buildings」（0.2.45），没有 tool shed；tool shed 有第三方 walkthrough 支持（https://waterparksimulatorwiki.wiki/guides/waterpark-simulator-walkthrough）。→ 把 tool shed 移出 `[Official]`，补第三方来源或改写成「supply buildings」。
2. **「the rescue timer starts when the guest panics」无来源**（行 203）。25 条来源与 87 篇官方公告均无「rescue timer」；waterparksimulator.wiki 只说「punishes slow life rings」，未给计时器。→ 改成「the guest is already in trouble / the walk is what you cannot control」，不要把计时器写成已文档化机制。
3. **与 `visitor-problems-guide` 行 39 冲突**：该页写 injuries「Cause: Almost always empty pools」；本页行 230 写「Players consistently name placement as the biggest injury source」，且本页自己的列表 #1 也是 empty pool。→ 统一主因口径（建议 visitor-problems 补 slide/board landing，或本页改成「after empty pools」）。
4. **与 `money-making-guide` 行 91 冲突**：该页写「full pools + life preservers = no injuries = no fees」；本页行 164 写「carrying a life ring does not stop a slide from injuring someone」。→ money-making 那句属过度概括，建议限定为 drowning/落水类伤害。
5. **两处轻微概化**：行 177「the most patched staff role in the game」未与其他 staff 角色比较；行 217「Injured guests progress from bandaged to unconscious」——injuries 源写「usually they go through the bandage stage first」，且 can go healthy→unconscious directly。→ 加「one of the」「usually」。
6. **上游报告证据数写错**：`.agent/expand-waterparksimulatorwiki-2026-11-05.md` 行 103 说该页广告容器 `container-` = 2；QA `check-ad-slots --live` 通过、线上实测 = **1**（Profile 要求攻略页恰好 1）。页面本身正确，报告数字错。→ 请协调员更正报告，勿按 2 复验。

## 🟢 通过项（证据）

### 4 个特别核

| 项目 | 结论 | 证据 |
|---|---|---|
| 救生圈投掷距离/冷却 | ✅ 无编造 | 全文无距离、无冷却秒数；只写「throw it at the panicking guest」 |
| 救生椅补给成本 | ✅ 无编造 | 只写 0.2.35「Reduced the cost of a lifeguard chair」，无金额；行 249 明说 chair cost 未公布 |
| 救护车罚款金额 | ✅ 无编造 | 正文无金额；`$100-500` 只在 sources 行 134 的第三方条目，正文行 217 只写「fine attached」并标 `[Third-party]` |
| 关门前 30 分钟阈值 | ✅ 正确 | 1.0.43 原文「Visitors can no longer drown 30 minutes before the park closes」逐字一致 |

### 官方引文与日期

- 0.2.18 / 0.2.21 / 0.2.32 / 0.2.35 / 0.2.70 / 0.2.74 / 1.0.43 / 1.0.63 / 1.0.119 / 2026-08-21 / 2026-08-13 全部与 Steam `ISteamNews`（appid 3293260，87 篇）的 gid + UTC 日期 + 原文对得上。例：1.0.63 gid `1840944183788841` = 2026-08-18；1.0.43「30 minutes」原文逐字命中。

### 结构

- title 60 字符（口径 40–60）；description 151（140–160）；H1 = 1；首段 57 词；H2 = 10、无跳级。
- `node scripts/lint-guides.mjs waterparksimulatorwiki`：28 篇全部通过，本页 1,498 词。
- related 为块状数组 6 条，线上渲染 6 个链接；站内链接 6 条目标全部存在。
- sources 25 条：Official 15 / Community 5 / Third-party 5。

### 残留

- `node scripts/check-site-residue.mjs waterparksimulatorwiki` → exit 0，无模板残留。
- grep 占位符 / 其他游戏名 / Hugo shortcode → 0 命中。

### SEO 与广告

- `node scripts/seo-check.mjs --site waterparksimulatorwiki --live --json` → exit 0，ERROR 0 / WARN 56（全为存量；JSON findings 无 `lifeguard-drowning` 命中）。
- `node scripts/check-ad-slots.mjs waterparksimulatorwiki --live` → exit 0。

### 线上

- `dig @1.1.1.1 +short` 取 IP + `curl --resolve` → **HTTP 200**（82,109 B）。
- `<h1>` 数量 = 1；canonical = 自身 URL；广告容器 `id="container-` = 1。
- 正文 marker：`life ring` 30、`Kade` 12、`0.2.70` 8、`Heal Guest` 6、`tool shed` 2、`Yogi` 4。
- `sitemap.xml` 36 个 URL 含该 slug；`/guides` 索引第 1 位列出该页（可发现性 ✅）。

## 交接

- 退回建站协调员修 🔴-1、🔴-2，并顺手处理 🟡 1–4；QA 未改任何 `content/guides/*.md` 或站点代码。
- 修完复验：`node scripts/lint-guides.mjs waterparksimulatorwiki` + `node scripts/seo-check.mjs --site waterparksimulatorwiki --live` + 线上 `curl --resolve` 复核。

## 一句话

**FAIL**：数值、结构、线上都干净，但 Kade 冲突定性和「Yogi drowning mission」两处事实错误需改；改完复验即可 PASS。

## 复验（主 Agent，2026-11-05 21:5x）

两条 🔴 与 🟡 1–5 已由主 Agent 直接改稿消解，🟡6 已更正上游报告数字。

| 项 | 处理 | 复验证据 |
|---|---|---|
| 🔴-1 Kade 定性 | 拆成两条：解锁 = 官方「secret way」+ 第三方「poster 即那个 secret」；质量 = 官方「efficient」vs 第三方「joke hire」才是真冲突。sources 行 149 同步改写 | 线上含 `interpretation of the official hint` |
| 🔴-2 Yogi drowning mission | 删除 Yogi/wellness 归属，改回官方原词 `the drowning mission`；sources 行 74 删除「Confirms a Yogi mission…」 | 线上 `A Yogi mission requires` 命中 0 |
| 🟡1 tool shed | 移出 `[Official]`，改标 `[Third-party]` 并注明补丁未点名 | — |
| 🟡2 rescue timer | 删除无来源机制描述 | 线上 `rescue timer` 命中 0 |
| 🟡3 伤害主因 | 改为「After empty pools …」与 visitor-problems 统一 | 线上已生效 |
| 🟡4 money-making 冲突 | 该页行 91 限定为 drowning/panic，与本站一致 | 同次部署 |
| 🟡5 两处概化 | `one of the most patched` / `usually pass through a bandaged stage` | 线上已生效 |
| 🟡6 广告容器数 | `.agent/expand-…-2026-11-05.md` 由 2 更正为 1 | check-ad-slots --live exit 0 |

复验命令与结果：
- `lint-guides waterparksimulatorwiki` → 28 篇全部通过
- `seo-check --site waterparksimulatorwiki --live` → exit 0，ERROR 0 / WARN 56（全存量）
- `check-ad-slots --live` → exit 0
- 线上 `curl --resolve` → HTTP 200（83,453 B），5 项内容标记全部符合预期

**结论：复验 PASS。**
