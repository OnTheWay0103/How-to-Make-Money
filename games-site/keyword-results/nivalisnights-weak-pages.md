# Nivalis Nights Wiki（nivalisnightswiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-01 → 2026-12-28（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/beginner-guide | 3487 | 10 | 0.29% | 13.3 | 0.81% | 0.36 | cyberpunk restaurant game | 改 title/description |
| /guides | 2987 | 14 | 0.47% | 15.2 | 0.81% | 0.58 | nivalis nights character creation | — |
| / | 2464 | 12 | 0.49% | 12.5 | 0.81% | 0.60 | nivalis nights | — |
| /guides/photo-mode-snapshot-quest-guide | 2160 | 24 | 1.11% | 5.1 | 0.78% | 1.43 | nivalis nights snapshot quest | — |
| /guides/day-night-cycle-guide | 2037 | 15 | 0.74% | 7.7 | 0.78% | 0.95 | nivalis nights rush hours | — |
| /guides/cloudpunk-comparison-guide | 1888 | 10 | 0.53% | 6.2 | 0.78% | 0.68 | cloudpunk sequel | — |
| /guides/best-business-guide | 1396 | 11 | 0.79% | 7.9 | 0.78% | 1.01 | nivalis nights best second business | — |
| /guides/no-customers-venue-empty-guide | 1092 | 16 | 1.47% | 6.4 | 0.78% | 1.89 | nivalis nights honeycomb | — |
| /guides/cooking-recipes-rotten-food-guide | 867 | 3 | 0.35% | 9.4 | 0.78% | 0.45 | nivalis nights rotten food | 改 title/description |
| /guides/hidden-locations-guide | 553 | 8 | 1.45% | 12.3 | 0.81% | 1.79 | nivalis nights historical place of wisdom | — |
| /guides/character-customization-guide | 534 | 1 | 0.19% | 6.8 | 0.78% | 0.24 | nivalis nights character creation | 改 title/description |
| /guides/apartment-customization-guide | 523 | 4 | 0.76% | 9.0 | 0.78% | 0.99 | nivalis nights apartments | — |
| /guides/chess-tournament-guide | 487 | 13 | 2.67% | 5.4 | 0.78% | 3.44 | nivalis nights chess | — |
| /guides/how-long-to-beat-guide | 486 | 2 | 0.41% | 5.8 | 0.78% | 0.53 | how long to beat nivalis nights | — |
| /guides/save-guide | 429 | 2 | 0.47% | 6.1 | 0.78% | 0.60 | nivalis nights save location | — |
| /guides/npc-relationships-guide | 384 | 7 | 1.82% | 11.9 | 0.81% | 2.26 | nivalis nights romance | — |
| /tier-list | 355 | 4 | 1.13% | 11.0 | 0.81% | 1.40 | nivalis nights making money | — |
| /guides/fill-venue-inventory-stuck-guide | 322 | 3 | 0.93% | 8.4 | 0.78% | 1.20 | nivalis nights fill venue inventory | — |
| /guides/thaddeus-retirement-quest-guide | 307 | 21 | 6.84% | 9.1 | 0.78% | 8.81 | nivalis nights retirement party | — |
| /guides/cyberpunk-cafe-restaurant-games | 219 | 2 | 0.91% | 6.2 | 0.78% | 1.18 | games like nivalis nights | — |
| /faq | 106 | 0 | 0.00% | 29.7 | — | — | nivalis nights wiki | 样本不足 |

