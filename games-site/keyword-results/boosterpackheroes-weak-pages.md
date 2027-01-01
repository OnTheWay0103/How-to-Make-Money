# Booster Pack Heroes Wiki（boosterpackheroeswiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-04 → 2026-12-31（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **主判定表只用 GSC 的 CTR 口径**（批 1）；GA4 sessions / 参与率的联合判定见文末「GA4 落地页参与率」节（2027-01-01 起，批 2）——取不到 GA4 时不显示该节，MUST NOT 假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/boss-walkthrough-guide | 1429 | 98 | 6.86% | 5.1 | 5.29% | 1.30 | booster pack heroes final boss | — |
| /guides/how-to-get-all-relics | 1020 | 16 | 1.57% | 8.0 | 5.29% | 0.30 | booster pack heroes how to get all relics | 改 title/description |
| /tier-list | 765 | 74 | 9.67% | 6.6 | 5.29% | 1.83 | booster pack heroes best relics | — |
| /guides/faq-guide | 570 | 5 | 0.88% | 5.7 | 5.29% | 0.17 | booster pack heroes ps5 | 改 title/description |
| / | 455 | 56 | 12.31% | 6.5 | 5.29% | 2.32 | booster pack heroes wiki | — |
| /guides/beginner-guide | 387 | 14 | 3.62% | 5.4 | 5.29% | 0.68 | booster pack heroes gate to the stars | — |
| /guides/best-relic-builds | 295 | 20 | 6.78% | 7.1 | 5.29% | 1.28 | booster pack heroes best relics | — |
| /guides | 258 | 6 | 2.33% | 7.8 | 5.29% | 0.44 | booster pack heroes wiki | 改 title/description |
| /guides/unit-synergies | 170 | 9 | 5.29% | 5.0 | 5.29% | 1.00 | booster pack heroes best build | — |

## GA4 落地页参与率（§4.2 批 2：词页不匹配，2027-01-01 加）

- 口径：GSC 弱页行 join GA4 topPages（pagePath，近 30 天）；sessions ≥ 20 且 engagementRate 比本站参与率中位数（51.8%）低 10 个百分点以上 → 判「词页不匹配」。
- 动作三选一：改首段直答 / 拆页（词跨两个意图）/ 补内容（词比页深）。sessions < 20 不服判定（样本不足）。
- 只 join 得到 GA4 topPages 里出现的页（每站 top 10 PV 页），不在 top 10 的弱页不显示。

| 落地页 | GSC CTR | GA4 sessions | GA4 参与率 | 差值 vs 中位数 | 判定 |
|---|---|---:|---:|---:|---|
| /guides/boss-walkthrough-guide | 6.86% | 102 | 60.78% | 9.0pt | — |
| /guides/how-to-get-all-relics | 1.57% | 25 | 56.00% | 4.2pt | — |
| /tier-list | 9.67% | 83 | 57.83% | 6.0pt | — |
| /guides/faq-guide | 0.88% | 16 | 37.50% | -14.3pt | 样本不足 |
| / | 12.31% | 95 | 35.79% | -16.0pt | 词页不匹配：改首段直答 / 补内容 |
| /guides/beginner-guide | 3.62% | 21 | 47.62% | -4.2pt | — |
| /guides/best-relic-builds | 6.78% | 32 | 46.88% | -4.9pt | — |
| /guides | 2.33% | 9 | 66.67% | 14.9pt | 样本不足 |
| /guides/unit-synergies | 5.29% | 12 | 58.33% | 6.5pt | 样本不足 |

