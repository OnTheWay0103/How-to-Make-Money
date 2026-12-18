# Nivalis Nights Wiki（nivalisnightswiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-20 → 2026-12-17（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| / | 3520 | 15 | 0.43% | 11.7 | 1.04% | 0.41 | nivalis nights | 改 title/description |
| /guides | 3365 | 13 | 0.39% | 14.2 | 1.04% | 0.37 | nivalis nights character creation | 改 title/description |
| /guides/beginner-guide | 3114 | 10 | 0.32% | 13.8 | 1.04% | 0.31 | cyberpunk restaurant game | 改 title/description |
| /guides/day-night-cycle-guide | 2389 | 23 | 0.96% | 7.4 | 1.01% | 0.95 | nivalis nights rush hours | — |
| /guides/photo-mode-snapshot-quest-guide | 1865 | 27 | 1.45% | 5.0 | 1.01% | 1.43 | nivalis nights snapshot quest | — |
| /guides/cloudpunk-comparison-guide | 1755 | 6 | 0.34% | 6.2 | 1.01% | 0.34 | cloudpunk sequel | 改 title/description |
| /guides/best-business-guide | 1094 | 11 | 1.01% | 8.4 | 1.01% | 0.99 | nivalis nights best second business | — |
| /guides/no-customers-venue-empty-guide | 1048 | 26 | 2.48% | 6.2 | 1.01% | 2.45 | nivalis nights honeycomb no customers | — |
| /guides/cooking-recipes-rotten-food-guide | 921 | 3 | 0.33% | 8.9 | 1.01% | 0.32 | nivalis nights rotten food | 改 title/description |
| /guides/how-long-to-beat-guide | 754 | 3 | 0.40% | 6.0 | 1.01% | 0.39 | nivalis nights how long to beat | 改 title/description |
| /guides/apartment-customization-guide | 615 | 5 | 0.81% | 8.7 | 1.01% | 0.80 | nivalis nights apartments | — |
| /guides/greenhouse-guide | 547 | 9 | 1.65% | 11.0 | 1.04% | 1.59 | nivalis nights greenhouse guide | — |
| /guides/chess-tournament-guide | 520 | 14 | 2.69% | 5.4 | 1.01% | 2.66 | nivalis nights chess | — |
| /tier-list | 489 | 5 | 1.02% | 9.6 | 1.01% | 1.01 | nivalis nights making money | — |
| /guides/hidden-locations-guide | 484 | 10 | 2.07% | 13.0 | 1.04% | 1.99 | nivalis nights historical place of wisdom | — |
| /guides/save-guide | 464 | 3 | 0.65% | 5.9 | 1.01% | 0.64 | nivalis nights save location | — |
| /guides/npc-relationships-guide | 399 | 7 | 1.75% | 12.0 | 1.04% | 1.69 | nivalis nights romance | — |
| /guides/fill-venue-inventory-stuck-guide | 360 | 4 | 1.11% | 8.0 | 1.01% | 1.10 | nivalis nights fill venue inventory | — |
| /guides/thaddeus-retirement-quest-guide | 319 | 20 | 6.27% | 8.9 | 1.01% | 6.18 | nivalis nights retirement party | — |
| /faq | 116 | 0 | 0.00% | 28.1 | — | — | nivalis nights wiki | 样本不足 |
| /guides/hide-and-seek-quest-guide | 111 | 8 | 7.21% | 5.4 | 1.01% | 7.11 | nivalis nights hide and seek | — |

