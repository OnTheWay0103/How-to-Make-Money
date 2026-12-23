# Nivalis Nights Wiki（nivalisnightswiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-25 → 2026-12-22（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides | 3321 | 13 | 0.39% | 14.4 | 0.47% | 0.83 | nivalis nights character creation | — |
| / | 3189 | 15 | 0.47% | 12.0 | 0.47% | 1.00 | nivalis nights | — |
| /guides/beginner-guide | 3185 | 11 | 0.35% | 13.7 | 0.47% | 0.73 | cyberpunk restaurant game | — |
| /guides/day-night-cycle-guide | 2164 | 19 | 0.88% | 7.7 | 1.06% | 0.83 | nivalis nights rush hours | — |
| /guides/photo-mode-snapshot-quest-guide | 1989 | 26 | 1.31% | 5.0 | 1.06% | 1.24 | nivalis nights snapshot quest | — |
| /guides/cloudpunk-comparison-guide | 1740 | 7 | 0.40% | 6.4 | 1.06% | 0.38 | cloudpunk sequel | 改 title/description |
| /guides/best-business-guide | 1157 | 11 | 0.95% | 8.4 | 1.06% | 0.90 | nivalis nights best second business | — |
| /guides/no-customers-venue-empty-guide | 1054 | 21 | 1.99% | 6.3 | 1.06% | 1.89 | nivalis nights honeycomb no customers | — |
| /guides/cooking-recipes-rotten-food-guide | 897 | 4 | 0.45% | 9.0 | 1.06% | 0.42 | nivalis nights rotten food | 改 title/description |
| /guides/how-long-to-beat-guide | 635 | 2 | 0.31% | 5.8 | 1.06% | 0.30 | nivalis nights how long to beat | 改 title/description |
| /guides/apartment-customization-guide | 587 | 5 | 0.85% | 8.8 | 1.06% | 0.81 | nivalis nights apartments | — |
| /guides/chess-tournament-guide | 511 | 13 | 2.54% | 5.4 | 1.06% | 2.41 | nivalis nights chess | — |
| /guides/hidden-locations-guide | 502 | 8 | 1.59% | 12.7 | 0.47% | 3.39 | nivalis nights historical place of wisdom | — |
| /guides/save-guide | 430 | 2 | 0.47% | 5.9 | 1.06% | 0.44 | nivalis nights save location | 改 title/description |
| /guides/npc-relationships-guide | 395 | 7 | 1.77% | 12.2 | 0.47% | 3.77 | nivalis nights romance | — |
| /guides/fill-venue-inventory-stuck-guide | 344 | 4 | 1.16% | 8.1 | 1.06% | 1.10 | nivalis nights fill venue inventory | — |
| /guides/thaddeus-retirement-quest-guide | 333 | 22 | 6.61% | 8.7 | 1.06% | 6.25 | nivalis nights retirement party | — |
| /guides/hide-and-seek-quest-guide | 114 | 9 | 7.89% | 5.4 | 1.06% | 7.47 | nivalis nights hide and seek | — |
| /faq | 112 | 0 | 0.00% | 28.9 | — | — | is nivalis nights multiplayer | 样本不足 |
| /guides/character-customization-guide | 101 | 2 | 1.98% | 4.8 | 1.06% | 1.87 | — | — |

