# Nivalis Nights Wiki（nivalisnightswiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-28 → 2026-12-25（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/beginner-guide | 3391 | 10 | 0.29% | 13.5 | 0.92% | 0.32 | cyberpunk restaurant game | 改 title/description |
| /guides | 3136 | 14 | 0.45% | 14.9 | 0.92% | 0.49 | nivalis nights character creation | 改 title/description |
| / | 2658 | 11 | 0.41% | 12.4 | 0.92% | 0.45 | nivalis nights | 改 title/description |
| /guides/photo-mode-snapshot-quest-guide | 2115 | 27 | 1.28% | 5.1 | 0.87% | 1.46 | nivalis nights snapshot quest | — |
| /guides/day-night-cycle-guide | 2051 | 15 | 0.73% | 7.8 | 0.87% | 0.84 | nivalis nights rush hours | — |
| /guides/cloudpunk-comparison-guide | 1885 | 9 | 0.48% | 6.2 | 0.87% | 0.55 | cloudpunk sequel | — |
| /guides/best-business-guide | 1310 | 11 | 0.84% | 8.0 | 0.87% | 0.96 | nivalis nights best second business | — |
| /guides/no-customers-venue-empty-guide | 1083 | 15 | 1.39% | 6.3 | 0.87% | 1.59 | nivalis nights honeycomb | — |
| /guides/cooking-recipes-rotten-food-guide | 874 | 3 | 0.34% | 9.3 | 0.87% | 0.39 | nivalis nights rotten food | 改 title/description |
| /guides/greenhouse-guide | 578 | 8 | 1.38% | 11.1 | 0.92% | 1.51 | nivalis nights greenhouse guide | — |
| /guides/apartment-customization-guide | 553 | 5 | 0.90% | 8.9 | 0.87% | 1.04 | nivalis nights decorations | — |
| /guides/how-long-to-beat-guide | 529 | 2 | 0.38% | 5.8 | 0.87% | 0.43 | how long to beat nivalis nights | 改 title/description |
| /guides/chess-tournament-guide | 522 | 13 | 2.49% | 5.6 | 0.87% | 2.86 | nivalis nights chess | — |
| /guides/hidden-locations-guide | 511 | 8 | 1.57% | 12.6 | 0.92% | 1.71 | nivalis nights historical place of wisdom | — |
| /guides/save-guide | 440 | 2 | 0.45% | 6.0 | 0.87% | 0.52 | nivalis nights save location | — |
| /guides/npc-relationships-guide | 389 | 6 | 1.54% | 12.0 | 0.92% | 1.69 | nivalis nights romance | — |
| /guides/thaddeus-retirement-quest-guide | 339 | 22 | 6.49% | 8.7 | 0.87% | 7.44 | nivalis nights retirement party | — |
| /guides/fill-venue-inventory-stuck-guide | 336 | 4 | 1.19% | 8.2 | 0.87% | 1.37 | nivalis nights fill venue inventory | — |
| /guides/character-customization-guide | 260 | 2 | 0.77% | 5.9 | 0.87% | 0.88 | nivalis nights character creation | — |
| /guides/cyberpunk-cafe-restaurant-games | 170 | 2 | 1.18% | 6.3 | 0.87% | 1.35 | games like nivalis nights | — |
| /faq | 108 | 0 | 0.00% | 29.2 | — | — | nivalis nights wiki | 样本不足 |

