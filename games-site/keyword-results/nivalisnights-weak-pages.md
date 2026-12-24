# Nivalis Nights Wiki（nivalisnightswiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-26 → 2026-12-23（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/beginner-guide | 3311 | 10 | 0.30% | 13.5 | 0.91% | 0.33 | cyberpunk restaurant game | 改 title/description |
| /guides | 3261 | 13 | 0.40% | 14.6 | 0.91% | 0.44 | nivalis nights character creation | 改 title/description |
| / | 2948 | 13 | 0.44% | 12.1 | 0.91% | 0.49 | nivalis nights | 改 title/description |
| /guides/day-night-cycle-guide | 2139 | 17 | 0.79% | 7.7 | 1.15% | 0.69 | nivalis nights rush hours | — |
| /guides/photo-mode-snapshot-quest-guide | 2067 | 27 | 1.31% | 5.1 | 1.15% | 1.14 | nivalis nights snapshot quest | — |
| /guides/cloudpunk-comparison-guide | 1841 | 8 | 0.43% | 6.2 | 1.15% | 0.38 | cloudpunk sequel | 改 title/description |
| /guides/best-business-guide | 1257 | 13 | 1.03% | 8.1 | 1.15% | 0.90 | nivalis nights best second business | — |
| /guides/no-customers-venue-empty-guide | 1066 | 17 | 1.59% | 6.3 | 1.15% | 1.39 | nivalis nights honeycomb | — |
| /guides/cooking-recipes-rotten-food-guide | 888 | 3 | 0.34% | 9.2 | 1.15% | 0.29 | nivalis nights rotten food | 改 title/description |
| /guides/how-long-to-beat-guide | 584 | 2 | 0.34% | 5.8 | 1.15% | 0.30 | how long to beat nivalis nights | 改 title/description |
| /guides/apartment-customization-guide | 583 | 4 | 0.69% | 8.8 | 1.15% | 0.60 | nivalis nights decorations | — |
| /guides/greenhouse-guide | 583 | 8 | 1.37% | 11.0 | 0.91% | 1.51 | nivalis nights greenhouse guide | — |
| /guides/chess-tournament-guide | 527 | 13 | 2.47% | 5.4 | 1.15% | 2.15 | nivalis nights chess | — |
| /guides/hidden-locations-guide | 502 | 8 | 1.59% | 12.6 | 0.91% | 1.76 | nivalis nights historical place of wisdom | — |
| /guides/save-guide | 434 | 1 | 0.23% | 6.0 | 1.15% | 0.20 | nivalis nights save location | 改 title/description |
| /guides/npc-relationships-guide | 398 | 6 | 1.51% | 12.0 | 0.91% | 1.66 | nivalis nights romance | — |
| /guides/fill-venue-inventory-stuck-guide | 349 | 4 | 1.15% | 8.1 | 1.15% | 1.00 | nivalis nights fill venue inventory | — |
| /guides/thaddeus-retirement-quest-guide | 338 | 22 | 6.51% | 8.7 | 1.15% | 5.68 | nivalis nights retirement party | — |
| /guides/character-customization-guide | 131 | 2 | 1.53% | 4.8 | 1.15% | 1.33 | — | — |
| /guides/hide-and-seek-quest-guide | 118 | 9 | 7.63% | 5.4 | 1.15% | 6.65 | nivalis nights hide and seek | — |
| /guides/cyberpunk-cafe-restaurant-games | 118 | 2 | 1.69% | 6.2 | 1.15% | 1.48 | games like nivalis nights | — |
| /faq | 107 | 0 | 0.00% | 29.4 | — | — | nivalis nights wiki | 样本不足 |

