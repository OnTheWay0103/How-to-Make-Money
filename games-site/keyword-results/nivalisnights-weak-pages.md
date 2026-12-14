# Nivalis Nights Wiki（nivalisnightswiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-16 → 2026-12-13（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| / | 3563 | 19 | 0.53% | 11.6 | 1.12% | 0.47 | nivalis nights | 改 title/description |
| /guides | 3178 | 17 | 0.53% | 14.2 | 1.12% | 0.48 | nivalis nights character creation | 改 title/description |
| /guides/beginner-guide | 3012 | 9 | 0.30% | 13.7 | 1.12% | 0.27 | nivalis | 改 title/description |
| /guides/day-night-cycle-guide | 2435 | 20 | 0.82% | 7.3 | 1.19% | 0.69 | nivalis nights rush hours | — |
| /guides/cloudpunk-comparison-guide | 1892 | 12 | 0.63% | 6.2 | 1.19% | 0.53 | cloudpunk sequel | — |
| /guides/photo-mode-snapshot-quest-guide | 1687 | 34 | 2.02% | 5.0 | 1.19% | 1.69 | nivalis nights snapshot quest | — |
| /guides/best-business-guide | 1099 | 13 | 1.18% | 8.0 | 1.19% | 0.99 | nivalis nights best second business | — |
| /guides/no-customers-venue-empty-guide | 992 | 30 | 3.02% | 6.2 | 1.19% | 2.54 | nivalis nights honeycomb no customers | — |
| /guides/cooking-recipes-rotten-food-guide | 904 | 6 | 0.66% | 8.4 | 1.19% | 0.56 | nivalis nights rotten food | — |
| /guides/how-long-to-beat-guide | 882 | 6 | 0.68% | 5.8 | 1.19% | 0.57 | nivalis nights how long to beat | — |
| /guides/apartment-customization-guide | 612 | 7 | 1.14% | 8.4 | 1.19% | 0.96 | nivalis nights apartments | — |
| /guides/chess-tournament-guide | 557 | 19 | 3.41% | 5.5 | 1.19% | 2.86 | nivalis nights chess | — |
| /guides/greenhouse-guide | 517 | 11 | 2.13% | 11.0 | 1.12% | 1.89 | nivalis nights greenhouse guide | — |
| /tier-list | 513 | 9 | 1.75% | 9.2 | 1.19% | 1.47 | nivalis nights making money | — |
| /guides/hidden-locations-guide | 499 | 11 | 2.20% | 12.6 | 1.12% | 1.96 | nivalis nights historical place of wisdom | — |
| /guides/save-guide | 471 | 3 | 0.64% | 5.9 | 1.19% | 0.53 | nivalis nights save location | — |
| /guides/npc-relationships-guide | 409 | 7 | 1.71% | 11.6 | 1.12% | 1.52 | nivalis nights romance | — |
| /guides/fill-venue-inventory-stuck-guide | 333 | 4 | 1.20% | 8.2 | 1.19% | 1.01 | nivalis nights fill venue inventory | — |
| /guides/thaddeus-retirement-quest-guide | 307 | 18 | 5.86% | 9.0 | 1.19% | 4.92 | nivalis nights retirement party | — |
| /faq | 120 | 0 | 0.00% | 27.6 | — | — | is nivalis nights multiplayer | 样本不足 |
| /guides/hide-and-seek-quest-guide | 105 | 8 | 7.62% | 5.6 | 1.19% | 6.39 | nivalis nights hide and seek | — |

