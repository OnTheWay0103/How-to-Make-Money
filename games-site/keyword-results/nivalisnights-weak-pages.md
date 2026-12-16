# Nivalis Nights Wiki（nivalisnightswiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-18 → 2026-12-15（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| / | 3589 | 14 | 0.39% | 11.7 | 0.96% | 0.41 | nivalis nights | 改 title/description |
| /guides | 3254 | 13 | 0.40% | 14.2 | 0.96% | 0.42 | nivalis nights character creation | 改 title/description |
| /guides/beginner-guide | 3035 | 9 | 0.30% | 13.8 | 0.96% | 0.31 | nivalis | 改 title/description |
| /guides/day-night-cycle-guide | 2394 | 23 | 0.96% | 7.4 | 1.11% | 0.87 | nivalis nights rush hours | — |
| /guides/photo-mode-snapshot-quest-guide | 1804 | 28 | 1.55% | 5.1 | 1.11% | 1.40 | nivalis nights snapshot quest | — |
| /guides/cloudpunk-comparison-guide | 1802 | 8 | 0.44% | 6.2 | 1.11% | 0.40 | cloudpunk sequel | 改 title/description |
| /guides/best-business-guide | 1088 | 12 | 1.10% | 8.2 | 1.11% | 0.99 | nivalis nights best second business | — |
| /guides/no-customers-venue-empty-guide | 1044 | 26 | 2.49% | 6.1 | 1.11% | 2.24 | nivalis nights honeycomb no customers | — |
| /guides/cooking-recipes-rotten-food-guide | 917 | 5 | 0.55% | 8.4 | 1.11% | 0.49 | nivalis nights rotten food | 改 title/description |
| /guides/how-long-to-beat-guide | 797 | 5 | 0.63% | 5.9 | 1.11% | 0.57 | nivalis nights how long to beat | — |
| /guides/apartment-customization-guide | 627 | 7 | 1.12% | 8.5 | 1.11% | 1.01 | nivalis nights apartments | — |
| /guides/chess-tournament-guide | 561 | 14 | 2.50% | 5.5 | 1.11% | 2.25 | nivalis nights chess | — |
| /guides/greenhouse-guide | 542 | 10 | 1.85% | 11.0 | 0.96% | 1.93 | nivalis nights greenhouse guide | — |
| /tier-list | 496 | 5 | 1.01% | 9.2 | 1.11% | 0.91 | nivalis nights making money | — |
| /guides/hidden-locations-guide | 487 | 9 | 1.85% | 12.8 | 0.96% | 1.93 | nivalis nights historical place of wisdom | — |
| /guides/save-guide | 480 | 3 | 0.63% | 5.9 | 1.11% | 0.56 | nivalis nights save location | — |
| /guides/npc-relationships-guide | 396 | 6 | 1.52% | 12.0 | 0.96% | 1.58 | nivalis nights romance | — |
| /guides/fill-venue-inventory-stuck-guide | 354 | 4 | 1.13% | 8.1 | 1.11% | 1.02 | nivalis nights fill venue inventory | — |
| /guides/thaddeus-retirement-quest-guide | 317 | 20 | 6.31% | 8.9 | 1.11% | 5.69 | nivalis nights retirement party | — |
| /faq | 119 | 0 | 0.00% | 27.6 | — | — | is nivalis nights multiplayer | 样本不足 |
| /guides/hide-and-seek-quest-guide | 109 | 8 | 7.34% | 5.4 | 1.11% | 6.61 | nivalis nights hide and seek | — |

