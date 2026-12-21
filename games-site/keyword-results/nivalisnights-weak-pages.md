# Nivalis Nights Wiki（nivalisnightswiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-23 → 2026-12-20（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides | 3331 | 11 | 0.33% | 14.4 | 0.46% | 0.72 | nivalis nights character creation | — |
| / | 3252 | 15 | 0.46% | 12.0 | 0.46% | 1.00 | nivalis nights | — |
| /guides/beginner-guide | 3129 | 10 | 0.32% | 13.8 | 0.46% | 0.69 | cyberpunk restaurant game | — |
| /guides/day-night-cycle-guide | 2187 | 19 | 0.87% | 7.6 | 1.04% | 0.83 | nivalis nights rush hours | — |
| /guides/photo-mode-snapshot-quest-guide | 1943 | 26 | 1.34% | 5.1 | 1.04% | 1.28 | nivalis nights snapshot quest | — |
| /guides/cloudpunk-comparison-guide | 1735 | 7 | 0.40% | 6.4 | 1.04% | 0.39 | cloudpunk sequel | 改 title/description |
| /guides/best-business-guide | 1111 | 11 | 0.99% | 8.4 | 1.04% | 0.95 | nivalis nights best second business | — |
| /guides/no-customers-venue-empty-guide | 1067 | 24 | 2.25% | 6.2 | 1.04% | 2.15 | nivalis nights honeycomb no customers | — |
| /guides/cooking-recipes-rotten-food-guide | 892 | 4 | 0.45% | 9.0 | 1.04% | 0.43 | nivalis nights rotten food | 改 title/description |
| /guides/how-long-to-beat-guide | 648 | 2 | 0.31% | 5.9 | 1.04% | 0.30 | nivalis nights how long to beat | 改 title/description |
| /guides/apartment-customization-guide | 603 | 5 | 0.83% | 8.8 | 1.04% | 0.79 | nivalis nights apartments | — |
| /guides/chess-tournament-guide | 506 | 15 | 2.96% | 5.4 | 1.04% | 2.84 | nivalis nights chess | — |
| /guides/hidden-locations-guide | 486 | 7 | 1.44% | 12.9 | 0.46% | 3.12 | nivalis nights historical place of wisdom | — |
| /tier-list | 455 | 5 | 1.10% | 9.8 | 1.04% | 1.05 | nivalis nights making money | — |
| /guides/save-guide | 432 | 3 | 0.69% | 5.9 | 1.04% | 0.66 | nivalis nights save location | — |
| /guides/npc-relationships-guide | 384 | 7 | 1.82% | 12.4 | 0.46% | 3.95 | nivalis nights romance | — |
| /guides/fill-venue-inventory-stuck-guide | 343 | 4 | 1.17% | 8.1 | 1.04% | 1.12 | nivalis nights fill venue inventory | — |
| /guides/thaddeus-retirement-quest-guide | 327 | 22 | 6.73% | 8.8 | 1.04% | 6.44 | nivalis nights retirement party | — |
| /guides/hide-and-seek-quest-guide | 113 | 9 | 7.96% | 5.4 | 1.04% | 7.63 | nivalis nights hide and seek | — |
| /faq | 111 | 0 | 0.00% | 29.1 | — | — | nivalis nights wiki | 样本不足 |

