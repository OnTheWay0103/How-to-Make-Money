# Chrono CCG — 素材文档（每页 ≥2 源，且 ≥1 官方）

> 抓取日期：**2026-11-30**（全部来源同日抓取）。规则：`docs/STRATEGY-内容生产.md` §三。
> A 官方 / B 社区。**搜索建议、竞对正文、模型记忆一律不作事实来源。**
> 抓取方式（可复现）：本机对 `store.steampowered.com` 有 DNS 污染，先 `dig @1.1.1.1` 取真实 IP，再 `curl --resolve`。
> 数值纪律：官方没给的一律写 `不可判定`；B 级社区数据标日期，**不得**当作当前版本事实。

## 来源索引

| ID | 级别 | 来源 | 用途 |
|---|---|---|---|
| A1 | A 官方 | Steam 商店页 + appdetails（appid 4221310） | 名称/开发/发行/发售日/价格/平台/模式/评测 |
| A2 | A 官方 | 官方规则页 `playchrono.com/rules` | 牌组规则、回合流程、Chain、Timeline、Immortalize、关键词全集 |
| A3 | A 官方 | 官方卡片库 `playchrono.com/collections/cards` | 卡池/ Syndicate 归属（写稿时只引用页面存在与用途） |
| A4 | A 官方 | 官方新闻 `playchrono.com/news` | 版本 0.10.8–0.11.2、11-25 周更、赛事时间 |
| A5 | A 官方 | 官方商店 `playchrono.com/store` | Crystals/礼包/野卡价格、限时活动 |
| A6 | A 官方 | 官方移动下载页 `playchrono.com/download-mobile` | Android 已上线、iOS coming soon |
| A7 | A 官方 | 官方 Grand Prix 页 `playchrono.com/grand-prix/decklists` | 32 人/64 套、Bo3、两套牌各赢一局、Round 1 时间 |
| B1 | B 社区 | Runeterra AR — Chrono Decks `runeterra.ar/chrono/decks` | 玩家上传牌组（仅线索，非胜率样本） |
| B2 | B 社区 | 官方 Discord / Reddit r/ChronoCCG / X @ChronoCCG | 社区入口（仅用于“去哪找社区”，不作事实断言） |

---

## A1. Steam 商店页 / appdetails

- URL：https://store.steampowered.com/app/4221310/Chrono_CCG/
- 已核实：免费游玩、Early Access 2026-06-23、Infinite or Bust Games Inc.、Windows/macOS、In-App Purchases、Draft/ladder/direct challenges/solo practice；描述强调 Immortalize 与 Shift the Timeline。
- 用途：所有“发售/平台/价格/模式”事实的第一来源。

## A2. 官方规则

- URL：https://playchrono.com/rules
- 已核实：42 张 = 2 Divers + 40；最多 3 张同 Syndicate 卡；同 Syndicate 双 Diver 限制；起手 4 张可换 0–4；每回合抽 1、+1 空水晶、补满；Reserve ≤3 仅付 Action；Core 20/50；场上 ≤6 Agents；手牌 ≤10；攻击标记/优先权/Chain（Slow/Fast/Immediate）；Timeline Stack 仅顶生效；Immortalize 转化所有同名副本；六 Syndicate；完整关键词表。
- 用途：规则、关键词、战斗顺序页的核心事实。

## A3. 官方卡片库

- URL：https://playchrono.com/collections/cards
- 已核实：页面存在，用于查卡与 Syndicate 归属（数据经 Livewire 动态加载，本轮未逐卡抓取）。
- 用途：只写“去哪里查卡”，不编造具体卡牌数值。

## A4. 官方新闻

- URL：https://playchrono.com/news
- 已核实：Patch 0.11.2（11-17）、0.11.1、0.10.10、0.10.9 中季更新、0.10.8；11-25 周更提到新 Timelines/Attack Token/Store、Grand Prix 周五开赛；11-17 提到 in-client tournament 与 Invitational 冠军。
- 用途：版本节奏、赛事时间、meta 会变的依据。

## A5. 官方商店

- URL：https://playchrono.com/store
- 已核实：Crystals 1,920/$4.99、3,840/$9.99、10,200/$24.99；Agent $34.99、Diver $69.99、Immortal $139.99；Escalation Packs、Lost/Divergent Wildcards；网页商店加成、黑五活动。
- 用途：F2P/内购/预算页事实。

## A6. 官方移动下载页

- URL：https://playchrono.com/download-mobile
- 已核实：Android available now、iOS coming soon、iPhone/iPad 暂不可用。
- 用途：平台/移动端事实。

## A7. 官方 Grand Prix 页

- URL：https://playchrono.com/grand-prix/decklists
- 已核实：Day 2 Top 32、32 选手/64 套、Bo3、两套牌各赢一局、支持按玩家/卡搜索与 Syndicate 筛选、Round 1 11-29 16:00 UTC。
- 用途：赛事页与 meta 页的官方证据。

## B1. 社区牌组库

- URL：https://runeterra.ar/chrono/decks
- 已核实：列出玩家上传牌组、作者与时间；官方首页外链。
- 用途：只作“社区在试什么”的线索；不当作胜率/tier 依据。

## B2. 社区入口

- Discord：https://discord.gg/TQVUuABSKQ
- Reddit：https://www.reddit.com/r/ChronoCCG/
- X：https://x.com/ChronoCCG
- 用途：FAQ 的“去哪找社区”；不作事实来源。

---

## 不可判定项（MUST NOT 补写）

- 跨平台进度 / 跨平台联机：官方页面未说明。
- Grand Prix 两套牌是否可共享卡牌、deck 提交/check-in 细则：官方页未写明。
- Linux / Steam Deck 官方支持：Steam 页只列 Windows/macOS。
- 具体卡牌数值与完整卡表：官方卡库为动态加载，本轮未逐卡抓取。
- 公网兑换码：官方页面未发现公开兑换码系统。
