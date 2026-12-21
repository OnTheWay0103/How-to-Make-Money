# Nivalis Nights Wiki（nivalisnightswiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-23 → 2026-12-20（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides | 3360 | 12 | 0.36% | 14.3 | 0.42% | 0.85 | nivalis nights character creation | — |
| / | 3332 | 14 | 0.42% | 11.9 | 0.42% | 1.00 | nivalis nights | — |
| /guides/beginner-guide | 3103 | 10 | 0.32% | 13.9 | 0.42% | 0.77 | cyberpunk restaurant game | — |
| /guides/day-night-cycle-guide | 2277 | 23 | 1.01% | 7.5 | 1.04% | 0.97 | nivalis nights rush hours | — |
| /guides/photo-mode-snapshot-quest-guide | 1938 | 29 | 1.50% | 5.1 | 1.04% | 1.44 | nivalis nights snapshot quest | — |
| /guides/cloudpunk-comparison-guide | 1731 | 7 | 0.40% | 6.3 | 1.04% | 0.39 | cloudpunk sequel | 改 title/description |
| /guides/best-business-guide | 1109 | 11 | 0.99% | 8.4 | 1.04% | 0.95 | nivalis nights best second business | — |
| /guides/no-customers-venue-empty-guide | 1065 | 24 | 2.25% | 6.2 | 1.04% | 2.17 | nivalis nights honeycomb no customers | — |
| /guides/cooking-recipes-rotten-food-guide | 894 | 3 | 0.34% | 9.0 | 1.04% | 0.32 | nivalis nights rotten food | 改 title/description |
| /guides/how-long-to-beat-guide | 672 | 3 | 0.45% | 5.9 | 1.04% | 0.43 | nivalis nights how long to beat | 改 title/description |
| /guides/apartment-customization-guide | 602 | 5 | 0.83% | 8.7 | 1.04% | 0.80 | nivalis nights apartments | — |
| /guides/chess-tournament-guide | 511 | 17 | 3.33% | 5.4 | 1.04% | 3.20 | nivalis nights chess | — |
| /guides/hidden-locations-guide | 491 | 7 | 1.43% | 12.9 | 0.42% | 3.39 | nivalis nights historical place of wisdom | — |
| /tier-list | 468 | 5 | 1.07% | 9.9 | 1.04% | 1.03 | nivalis nights making money | — |
| /guides/save-guide | 440 | 3 | 0.68% | 5.9 | 1.04% | 0.66 | nivalis nights save location | — |
| /guides/npc-relationships-guide | 390 | 7 | 1.79% | 12.3 | 0.42% | 4.27 | nivalis nights romance | — |
| /guides/fill-venue-inventory-stuck-guide | 349 | 4 | 1.15% | 8.1 | 1.04% | 1.10 | nivalis nights fill venue inventory | — |
| /guides/thaddeus-retirement-quest-guide | 325 | 21 | 6.46% | 8.9 | 1.04% | 6.22 | nivalis nights retirement party | — |
| /guides/hide-and-seek-quest-guide | 113 | 9 | 7.96% | 5.4 | 1.04% | 7.66 | nivalis nights hide and seek | — |
| /faq | 113 | 0 | 0.00% | 28.7 | — | — | nivalis nights wiki | 样本不足 |

