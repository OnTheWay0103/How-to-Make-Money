# Nivalis Nights Wiki（nivalisnightswiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-30 → 2026-12-27（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/beginner-guide | 3404 | 10 | 0.29% | 13.5 | 0.81% | 0.36 | cyberpunk restaurant game | 改 title/description |
| /guides | 3034 | 13 | 0.43% | 15.1 | 0.81% | 0.53 | nivalis nights character creation | — |
| / | 2525 | 11 | 0.44% | 12.5 | 0.81% | 0.54 | nivalis nights | — |
| /guides/photo-mode-snapshot-quest-guide | 2129 | 25 | 1.17% | 5.1 | 0.86% | 1.36 | nivalis nights snapshot quest | — |
| /guides/day-night-cycle-guide | 2004 | 14 | 0.70% | 7.8 | 0.86% | 0.81 | nivalis nights rush hours | — |
| /guides/cloudpunk-comparison-guide | 1868 | 10 | 0.54% | 6.2 | 0.86% | 0.62 | cloudpunk sequel | — |
| /guides/best-business-guide | 1365 | 11 | 0.81% | 7.9 | 0.86% | 0.93 | nivalis nights best second business | — |
| /guides/no-customers-venue-empty-guide | 1078 | 15 | 1.39% | 6.4 | 0.86% | 1.61 | nivalis nights honeycomb | — |
| /guides/cooking-recipes-rotten-food-guide | 862 | 3 | 0.35% | 9.4 | 0.86% | 0.40 | nivalis nights rotten food | 改 title/description |
| /guides/greenhouse-guide | 590 | 7 | 1.19% | 11.0 | 0.81% | 1.46 | nivalis nights greenhouse guide | — |
| /guides/apartment-customization-guide | 544 | 5 | 0.92% | 8.9 | 0.86% | 1.07 | nivalis nights apartments | — |
| /guides/hidden-locations-guide | 525 | 9 | 1.71% | 12.6 | 0.81% | 2.11 | nivalis nights historical place of wisdom | — |
| /guides/chess-tournament-guide | 520 | 13 | 2.50% | 5.5 | 0.86% | 2.90 | nivalis nights chess | — |
| /guides/how-long-to-beat-guide | 510 | 2 | 0.39% | 5.8 | 0.86% | 0.45 | how long to beat nivalis nights | 改 title/description |
| /guides/save-guide | 430 | 2 | 0.47% | 6.1 | 0.86% | 0.54 | nivalis nights save location | — |
| /guides/npc-relationships-guide | 387 | 6 | 1.55% | 12.0 | 0.81% | 1.91 | nivalis nights romance | — |
| /guides/character-customization-guide | 383 | 2 | 0.52% | 6.3 | 0.86% | 0.61 | nivalis nights character creation | — |
| /guides/thaddeus-retirement-quest-guide | 339 | 22 | 6.49% | 8.7 | 0.86% | 7.52 | nivalis nights retirement party | — |
| /guides/fill-venue-inventory-stuck-guide | 329 | 4 | 1.22% | 8.2 | 0.86% | 1.41 | nivalis nights fill venue inventory | — |
| /guides/cyberpunk-cafe-restaurant-games | 192 | 2 | 1.04% | 6.2 | 0.86% | 1.21 | games like nivalis nights | — |
| /faq | 109 | 0 | 0.00% | 29.0 | — | — | nivalis nights wiki | 样本不足 |

