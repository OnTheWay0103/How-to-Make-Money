# Nivalis Nights Wiki（nivalisnightswiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-01 → 2026-12-28（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/beginner-guide | 3576 | 8 | 0.22% | 13.2 | 0.73% | 0.31 | cyberpunk restaurant game | 改 title/description |
| /guides | 2943 | 14 | 0.48% | 15.4 | 0.73% | 0.65 | nivalis nights character creation | — |
| / | 2427 | 14 | 0.58% | 12.6 | 0.73% | 0.79 | nivalis nights | — |
| /guides/photo-mode-snapshot-quest-guide | 2253 | 21 | 0.93% | 5.1 | 0.78% | 1.20 | nivalis nights snapshot quest | — |
| /guides/day-night-cycle-guide | 2076 | 15 | 0.72% | 7.7 | 0.78% | 0.93 | nivalis nights rush hours | — |
| /guides/cloudpunk-comparison-guide | 1878 | 10 | 0.53% | 6.2 | 0.78% | 0.69 | cloudpunk sequel | — |
| /guides/best-business-guide | 1450 | 12 | 0.83% | 7.8 | 0.78% | 1.07 | nivalis nights how to make money | — |
| /guides/no-customers-venue-empty-guide | 1091 | 15 | 1.37% | 6.2 | 0.78% | 1.77 | nivalis nights honeycomb | — |
| /guides/cooking-recipes-rotten-food-guide | 874 | 3 | 0.34% | 9.4 | 0.78% | 0.44 | nivalis nights rotten food | 改 title/description |
| /guides/character-customization-guide | 652 | 2 | 0.31% | 6.9 | 0.78% | 0.40 | nivalis nights character creation | 改 title/description |
| /guides/hidden-locations-guide | 588 | 9 | 1.53% | 12.0 | 0.73% | 2.10 | nivalis nights historical place of wisdom | — |
| /guides/apartment-customization-guide | 511 | 3 | 0.59% | 9.1 | 0.78% | 0.76 | nivalis nights apartments | — |
| /guides/chess-tournament-guide | 500 | 14 | 2.80% | 5.4 | 0.78% | 3.61 | nivalis nights chess | — |
| /guides/how-long-to-beat-guide | 474 | 2 | 0.42% | 5.8 | 0.78% | 0.54 | how long to beat nivalis nights | — |
| /guides/save-guide | 441 | 2 | 0.45% | 6.1 | 0.78% | 0.59 | nivalis nights save location | — |
| /guides/npc-relationships-guide | 390 | 7 | 1.79% | 11.8 | 0.73% | 2.46 | nivalis nights romance | — |
| /guides/thaddeus-retirement-quest-guide | 348 | 21 | 6.03% | 8.8 | 0.78% | 7.79 | nivalis nights thaddeus retirement | — |
| /tier-list | 341 | 3 | 0.88% | 11.3 | 0.73% | 1.21 | nivalis nights making money | — |
| /guides/fill-venue-inventory-stuck-guide | 336 | 3 | 0.89% | 8.4 | 0.78% | 1.15 | nivalis nights fill venue inventory | — |
| /guides/cyberpunk-cafe-restaurant-games | 249 | 3 | 1.20% | 6.2 | 0.78% | 1.55 | games like nivalis nights | — |
| /faq | 108 | 0 | 0.00% | 29.2 | — | — | nivalis nights wiki | 样本不足 |

