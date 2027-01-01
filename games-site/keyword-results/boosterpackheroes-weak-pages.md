# Booster Pack Heroes Wiki（boosterpackheroeswiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-03 → 2026-12-30（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **主判定表只用 GSC 的 CTR 口径**（批 1）；GA4 sessions / 参与率的联合判定见文末「GA4 落地页参与率」节（2027-01-01 起，批 2）——取不到 GA4 时不显示该节，MUST NOT 假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/boss-walkthrough-guide | 1150 | 83 | 7.22% | 5.2 | 5.70% | 1.27 | booster pack heroes final boss | — |
| /guides/how-to-get-all-relics | 807 | 13 | 1.61% | 8.1 | 5.70% | 0.28 | booster pack heroes how to get all relics | 改 title/description |
| /tier-list | 702 | 67 | 9.54% | 6.7 | 5.70% | 1.68 | booster pack heroes best relics | — |
| /guides/faq-guide | 531 | 5 | 0.94% | 5.7 | 5.70% | 0.17 | booster pack heroes ps5 | 改 title/description |
| / | 415 | 49 | 11.81% | 6.6 | 5.70% | 2.07 | booster pack heroes wiki | — |
| /guides/beginner-guide | 328 | 12 | 3.66% | 5.7 | 5.70% | 0.64 | booster pack heroes gate to the stars | — |
| /guides | 222 | 4 | 1.80% | 7.8 | 5.70% | 0.32 | booster pack heroes wiki | 改 title/description |
| /guides/best-relic-builds | 201 | 15 | 7.46% | 7.2 | 5.70% | 1.31 | booster pack heroes best relics | — |
| /guides/unit-synergies | 158 | 9 | 5.70% | 5.0 | 5.70% | 1.00 | booster pack heroes best build | — |

## GA4 落地页参与率（§4.2 批 2：词页不匹配，2027-01-01 加）

- 口径：GSC 弱页行 join GA4 topPages（pagePath，近 30 天）；sessions ≥ 20 且 engagementRate 比本站参与率中位数（56.0%）低 10 个百分点以上 → 判「词页不匹配」。
- 动作三选一：改首段直答 / 拆页（词跨两个意图）/ 补内容（词比页深）。sessions < 20 不服判定（样本不足）。
- 只 join 得到 GA4 topPages 里出现的页（每站 top 10 PV 页），不在 top 10 的弱页不显示。

| 落地页 | GSC CTR | GA4 sessions | GA4 参与率 | 差值 vs 中位数 | 判定 |
|---|---|---:|---:|---:|---|
| /guides/boss-walkthrough-guide | 7.22% | 96 | 60.42% | 4.4pt | — |
| /guides/how-to-get-all-relics | 1.61% | 25 | 56.00% | 0.0pt | — |
| /tier-list | 9.54% | 83 | 57.83% | 1.8pt | — |
| /guides/faq-guide | 0.94% | 15 | 40.00% | -16.0pt | 样本不足 |
| / | 11.81% | 94 | 36.17% | -19.8pt | 词页不匹配：改首段直答 / 补内容 |
| /guides/beginner-guide | 3.66% | 19 | 47.37% | -8.6pt | 样本不足 |
| /guides | 1.80% | 8 | 75.00% | 19.0pt | 样本不足 |
| /guides/best-relic-builds | 7.46% | 32 | 46.88% | -9.1pt | — |
| /guides/unit-synergies | 5.70% | 11 | 54.55% | -1.5pt | 样本不足 |

