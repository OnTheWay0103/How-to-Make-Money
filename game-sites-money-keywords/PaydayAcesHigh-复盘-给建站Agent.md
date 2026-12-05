# Payday Aces High 站点复盘：给建站 Agent 的分析材料

> 站点：`paydayaceshighwiki.vercel.app`
> 游戏：**PAYDAY: Aces High**（Fast Travel Games，VR 合作劫案，1–4 人，2026-11-05 发售，$24.99，Steam appid 3456660）
> 复盘日期：2026-12-05
> 方法：按 money-keywords 十步流程，从词根、候选、初筛、查量、前 20、收费、打分、挑刺到结论，完整跑一遍。
> 结论：**0 押注，不建站，不再给这个站加页。** 这份文档不是追责，是让建站 Agent 看清「为什么会出现这些问题、偏差是怎么形成的」。

---

## 一、先看三个硬事实

| 事实 | 数据 | 含义 |
|---|---|---|
| 游戏规模 | Steam 当前在线 3，24h 峰值 18，历史峰值 **85** | 这是一个非常小的 VR 游戏 |
| 站点规模 | sitemap **16 个 URL**，其中 **9 个 guide 页** | 对一个峰值 85 人的游戏，内容量偏大 |
| 搜索需求 | 8 个核心词月量全部 **<100**；Google Trends 五词对比返回「数据不足」 | 需求天花板很低 |

**站点现有 guide 页：**

- `beginner-guide`
- `co-op-multiplayer`
- `faq`
- `heists-maps`
- `skills-progression`
- `the-aces`
- `vr-platforms-crossplay`
- `weapons-gadgets`

（另有首页、`/guides`、`/faq`、`/tier-list`、about/privacy/terms/contact）

---

## 二、十步流程跑出来的关键数据

### 第 1 步：词根

- 词根：`payday aces high`
- 官方名：`PAYDAY: Aces High`（只用于 title/H1，不做扩词词干）
- 不是词根：`aces high`（歧义：歌/电影/其他游戏）、`payday`（系列，混 Payday 2/3）、`payday aces high wiki`（品牌/站点词）

### 第 2 步：候选词

- 谷歌下拉 a–z：**128 条**
- 主要簇：
  - 发售/平台/测试：release date、playtest、beta、quest 2、quest 3、psvr2、crossplay、price、review
  - 攻略：heists、maps、missions、levels、characters、enemies、bulldozer、masks、stealth、silencer、safe tutorial、tutorial、tips、walkthrough、solo、difficulty
  - 工具/数据：meta、mods、player count、steam charts
  - 品牌/资讯：steam、wiki、discord、soundtrack、voice actors、roadmap、dlc
  - 歧义：highest scoring aces、chase the ace、ace payday loans

**定向查站内页对应的词：**

| 站内页 | 下拉结果 |
|---|---|
| `skills` | **0 条** |
| `the aces` | **0 条** |
| `heists` | **2 条** |
| `weapons` | **2 条** |
| `tips` | **4 条** |

这是第一个明显偏差：**站内页和搜索需求对不上。**

### 第 3 步：初筛

- 保留 13 个常规词 + 2 个站内观察项（skills / the aces）+ 6 个风险词
- 合并：heists ← maps/missions/levels；crossplay ← quest 2/3/psvr2/platforms；price ← cost/free/how much；review ← rating/metacritic/worth it
- 划掉：release/playtest/beta 等资讯、discord/twitter 社区、wiki/steam 品牌、同名异物

### 第 4 步：查量

| 词 | 月量估算 |
|---|---:|
| heists | <100 |
| weapons | <100 |
| characters | <100 |
| tips | <100 |
| walkthrough | <100 |
| solo | <100 |
| crossplay | <100 |
| price | <100 |

- 依据：Trends 无数据 + Steam 3 在线/85 峰值 + 下拉每个词 1–2 条
- 全部是**新词**（游戏发售 30 天）
- CPC 全部未知

**这是最应该停下来的地方。** 8 个词 <100，游戏峰值 85，继续做前 20 已经没有意义。

### 第 5 步：前 20

| 词 | 专门页 | 竞争 | 前排 |
|---|---:|---|---|
| heists | 5 | 1 | 官方、Steam、Fandom、vrcricketguy（2023）、Meta |
| weapons | 1 | 2 | 官方、allvirtualreality 教程（2013）、Road to VR |
| characters | 3 | 2 | Fandom The Aces、官方 Meet the Aces、Fandom 分类 |
| tips | 2 | 2 | YouTube、allvirtualreality、Road to VR |
| walkthrough | 0（文章/wiki） | 2 | YouTube 多条、Amazon、教程 |
| solo | 0（文章/wiki） | 2 | YouTube 多条、官方、Reddit/Steam |
| crossplay | 1 | 2 | YouTube、Steam、UploadVR、Reddit |
| price | 6 | 1 | Steam、Meta、官方、SteamDB、player.gg、vr.org、vrdb、aof.gg |

- **Top 5 无注册 ≤180 天的新站**
- 前排是官方/Steam/Fandom/YouTube/老媒体（allvirtualreality 2013、vrcricketguy 2023、roadtovr 2012、uploadvr 2014）
- **你的站没有出现在这 8 个词的前 10**

### 第 6 步：收费

- 官方 / Steam / Meta：卖游戏 **$24.99**
- Fandom：免费 + 广告
- 内容站：Amazon affiliate、sponsored、newsletter
- **没有「为攻略本身反复收费」的付费产品**

### 第 7 步：打分

| 词 | 流量 | 竞争 | 付钱 | 差别 | 能做 | 总分 |
|---|---:|---:|---:|---:|---:|---:|
| heists | 0 | 1 | 1 | 0 | 2 | 4 |
| weapons | 0 | 2 | 1 | 0 | 2 | 5 |
| characters | 0 | 2 | 1 | 0 | 2 | 5 |
| tips | 0 | 2 | 1 | 0 | 2 | 5 |
| walkthrough | 0 | 2 | 1 | 0 | 2 | 5 |
| solo | 0 | 2 | 1 | 0 | 2 | 5 |
| crossplay | 0 | 2 | 1 | 0 | 2 | 5 |
| price | 0 | 1 | 0 | 0 | 2 | 3 |

- **0 个「值得做」**
- 6 个备选（5 分），2 个先放下
- AI 摘要：solo / crossplay / price 是**直答**；其余是**概览**

### 第 8 步：挑刺

五查：

1. 前 20 以外有无免费同款 → 官方/Steam/Fandom/YouTube 都有
2. 大平台/官方是否自带 → Steam、Meta、官方、Fandom 已覆盖
3. 第一页是否全指一家官网 → 否，但官方/Steam 占头部
4. 趋势是否回落 → Trends 无数据，不可判定
5. AI 摘要是否说死 → solo/crossplay/price 直答

**差别证据**：没有找到「三家都没做好」的真人抱怨/实测/官网限制；「没有文字页」不等于差别 1，所以 6 个词从 6 分扣回 5 分。

---

## 三、问题出在哪：五个偏差

### 偏差 1：先建站，后验证需求

正确的顺序是：**先查量 → 再决定建不建**。

这个站是反过来的：先建了 9 个 guide 页，再回头跑流程。第 4 步已经给出答案：8 个词全部 `<100`，游戏峰值 85——如果先跑第 4 步，这个站不会存在。

### 偏差 2：页面按「游戏系统」列，不按「搜索需求」列

站内页：beginner、co-op、heists、skills、the aces、vr platforms、weapons、faq。

但下拉验证：

- `skills` → **0 条**
- `the aces` → **0 条**
- `heists` → 2 条
- `weapons` → 2 条
- `tips` → 4 条

这说明页面更像是「把游戏里有什么系统写一遍」，而不是「用户实际在搜什么」。`skills` 和 `the aces` 是最典型的两个：游戏里确实有，但没人搜。

### 偏差 3：把「低竞争」当成「机会」

第 5 步里 weapons、walkthrough、solo、crossplay 都只有 0–1 个专门页，竞争分可以给 2。

但这不代表机会——**它们低竞争，是因为没人搜**。第 4 步的 `<100` 已经说明需求很小；第 5 步的低竞争只是「没人做」，不是「做的人做得不好」。

### 偏差 4：内容量和需求不匹配

- 站点：16 个 URL / 9 个 guide 页
- 需求：8 个词全部 `<100`
- 游戏：峰值 85 人

这是典型的「内容过建」：页面数量、维护成本、域名权重投入，都超过了这个游戏能承载的搜索需求。

### 偏差 5：没有「非文字资产」，也没有差别

- 没有交互工具（planner / map / calculator / database）
- 没有结构化数据（武器表、角色表、价格对比）
- 没有 UGC / 社区
- 页面是文字 + 少量表格，和官方/Fandom/YouTube 没有本质差别
- solo/crossplay/price 还被 AI 摘要直接回答

在一个 `<100` 量级的游戏上，做纯文字 wiki，既没有流量，也没有差别。

---

## 四、这些问题是怎么形成的（因果链）

```
看到一个新 VR 游戏（PAYDAY: Aces High，2026-11-05 发售）
  → 决定做一个 wiki
  → 按游戏系统列页面（Aces、skills、heists、weapons、VR platforms、co-op、beginner、FAQ）
  → 写 9 个 guide 页 + 首页/FAQ/tier-list
  → 上线
  → 没有先查：这些词有没有人搜？量多大？前 20 是谁？
  → 结果：skills/the aces 下拉 0 条；heists/weapons 只有 2 条
  → 站内页没有对应搜索需求
  → 8 个核心词月量 <100
  → 前 10 没有自己的站
  → 没有流量、没有排名、没有收入
```

**根因不是「写得不好」，是「选题顺序反了」：先有页面，再找需求；而不是先有需求，再做页面。**

---

## 五、如果重来，正确的停止点

| 步骤 | 应该发生什么 |
|---|---|
| 第 1 步 | 词根 `payday aces high`，没问题 |
| 第 2 步 | 下拉 128 条，能看出「发售/平台」远多于「攻略」 |
| 第 3 步 | 保留词里 skills/the aces 下拉 0 条，应标「观察」而不是直接做页 |
| **第 4 步** | **8 词全 <100、Steam 峰值 85 → 直接写「不建站」，停在这里** |
| 第 5 步 | 如果继续，才会看到低竞争；但低竞争 ≠ 机会 |
| 第 6 步 | 没有付费产品；内容站只能吃广告/affiliate |
| 第 7 步 | 流量 0，最高 5 分，0 个「值得做」 |
| 第 8 步 | 没有真人证据，差别 0 |
| 第 9 步 | 0 押注，不建站 |

**正确的停止点是第 4 步，不是第 9 步。** 第 4 步的成本最低，越往后越贵。

---

## 六、给建站 Agent 的问题清单

请建站 Agent 逐条回答，用来定位它的判断偏差：

1. **选题来源**：这 9 个 guide 页是按什么选的？是游戏系统、官方页面、Reddit 讨论，还是搜索下拉/趋势？
2. **需求验证**：写页之前，有没有查过 `payday aces high heists`、`... weapons`、`... skills`、`... the aces` 的月量或下拉？
3. **为什么是 skills / the aces**：这两个词下拉 0 条，为什么仍然做成独立页？
4. **竞争判断**：有没有看前 20？看到官方/Steam/Fandom/YouTube 时，判断是「做不了」还是「可以差异化」？依据是什么？
5. **AI 摘要**：有没有看 solo/crossplay/price 的 AI 直答？如果看了，为什么还认为文字页有点击？
6. **差别**：这个站比官方/Fandom/YouTube 好在哪里？有没有具体的「三家没做好」的证据？
7. **非文字资产**：为什么没有做武器表/角色表/价格对比/交互地图/planner？是没想过，还是判断不值得？
8. **流量预期**：建站时预期月访问多少？对应哪个词的量？现在实际是多少？
9. **变现预期**：这个量级，广告/affiliate 能覆盖域名、托管、内容成本吗？
10. **如果拿到这份 01–09 数据，你会改哪几步？**

---

## 七、需要建站 Agent 重点看的证据文件

都在 `runs/money-keywords-payday-aces-high-2026-12-05/`：

| 文件 | 内容 |
|---|---|
| `01-词根.tsv` | 词根与官方名 |
| `02-候选词.tsv` / `02a-下拉词.txt` | 128 条下拉原始词 |
| `03-初筛.tsv` | 保留/划掉/并组；skills/the aces 标观察 |
| `04-查量与新旧.tsv` | 8 词全部 <100 的依据 |
| `05-前20与站龄.tsv` / `05a-serp.json` | 真实前 20、竞争、AI 摘要类型 |
| `05b-新站观察.tsv` | 本轮无半年内新站 |
| `06-对标站与收费.tsv` | 官方/Steam/Fandom/内容站怎么收钱 |
| `06a-新站拆解.md` | 无新站样本；相邻老站 allvirtualreality / vrcricketguy |
| `07-打分与挑刺.tsv` | 最终 5 分版 |
| `08a-挑刺清单.md` | 8 词 × 五查 |
| `08-候选词全表.html` | 可排序全表 |
| `09-报告.md` | 完整复盘 |

---

## 八、一句话总结

**这个站的问题不是「页面做得不好」，是「页面做在了没有需求的地方」。**

- 游戏峰值 85 人，8 个核心词 <100；
- 站内 9 个 guide 页里，`skills`/`the aces` 下拉 0 条，`heists`/`weapons` 只有 2 条；
- 低竞争是因为没人搜，不是因为没人做好；
- 正确顺序是「先查量 → 再决定建不建」，这个站是反过来的。

**如果建站 Agent 只能改一件事：在第 4 步看到 8 个词全 <100 时，停下来，不要建站。**
