# Fallen Tear: The Ascension Wiki（fallentearwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-04 → 2026-12-31（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **主判定表只用 GSC 的 CTR 口径**（批 1）；GA4 sessions / 参与率的联合判定见文末「GA4 落地页参与率」节（2027-01-01 起，批 2）——取不到 GA4 时不显示该节，MUST NOT 假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/fated-bonds-guide | 589 | 49 | 8.32% | 5.1 | 4.05% | 2.05 | fallen tear the ascension all bonds | — |
| /guides/walkthrough-guide | 405 | 10 | 2.47% | 8.2 | 4.05% | 0.61 | fallen tear the ascension walkthrough | — |
| /guides/endings-guide | 273 | 26 | 9.52% | 4.1 | 4.05% | 2.35 | what kind of endings are there | — |
| /guides/progression-ascension-guide | 223 | 4 | 1.79% | 6.2 | 4.05% | 0.44 | fallen tear the ascension guide | 改 title/description |
| /guides/map-regions-guide | 222 | 9 | 4.05% | 5.9 | 4.05% | 1.00 | fallen tear the ascension map | — |
| /guides/game-length-guide | 150 | 0 | 0.00% | 6.6 | 4.05% | 0.00 | fallen tear the ascension how long to beat | 改 title/description |
| /tier-list | 101 | 8 | 7.92% | 8.0 | 4.05% | 1.95 | fallen tear bonds | — |

## GA4 落地页参与率（§4.2 批 2：词页不匹配，2027-01-01 加）

- 口径：GSC 弱页行 join GA4 topPages（pagePath，近 30 天）；sessions ≥ 20 且 engagementRate 比本站参与率中位数（34.2%）低 10 个百分点以上 → 判「词页不匹配」。
- 动作三选一：改首段直答 / 拆页（词跨两个意图）/ 补内容（词比页深）。sessions < 20 不服判定（样本不足）。
- 只 join 得到 GA4 topPages 里出现的页（每站 top 10 PV 页），不在 top 10 的弱页不显示。

| 落地页 | GSC CTR | GA4 sessions | GA4 参与率 | 差值 vs 中位数 | 判定 |
|---|---|---:|---:|---:|---|
| /guides/fated-bonds-guide | 8.32% | 79 | 45.57% | 11.4pt | — |
| /guides/walkthrough-guide | 2.47% | 35 | 22.86% | -11.4pt | 词页不匹配：改首段直答 / 补内容 |
| /guides/endings-guide | 9.52% | 31 | 61.29% | 27.1pt | — |
| /guides/progression-ascension-guide | 1.79% | 16 | 43.75% | 9.5pt | 样本不足 |
| /guides/map-regions-guide | 4.05% | 13 | 30.77% | -3.4pt | 样本不足 |
| /tier-list | 7.92% | 11 | 72.73% | 38.5pt | 样本不足 |

