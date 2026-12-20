# Nivalis Nights Wiki（nivalisnightswiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-22 → 2026-12-19（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| / | 3459 | 14 | 0.40% | 11.8 | 0.40% | 1.00 | nivalis nights | — |
| /guides | 3372 | 11 | 0.33% | 14.3 | 0.40% | 0.81 | nivalis nights character creation | — |
| /guides/beginner-guide | 3123 | 10 | 0.32% | 13.8 | 0.40% | 0.79 | cyberpunk restaurant game | — |
| /guides/day-night-cycle-guide | 2373 | 23 | 0.97% | 7.4 | 1.02% | 0.95 | nivalis nights rush hours | — |
| /guides/photo-mode-snapshot-quest-guide | 1908 | 26 | 1.36% | 5.0 | 1.02% | 1.34 | nivalis nights snapshot quest | — |
| /guides/cloudpunk-comparison-guide | 1743 | 7 | 0.40% | 6.3 | 1.02% | 0.39 | cloudpunk sequel | 改 title/description |
| /guides/best-business-guide | 1088 | 11 | 1.01% | 8.4 | 1.02% | 0.99 | nivalis nights best second business | — |
| /guides/no-customers-venue-empty-guide | 1055 | 24 | 2.27% | 6.2 | 1.02% | 2.24 | nivalis nights honeycomb no customers | — |
| /guides/cooking-recipes-rotten-food-guide | 909 | 3 | 0.33% | 9.0 | 1.02% | 0.32 | nivalis nights rotten food | 改 title/description |
| /guides/how-long-to-beat-guide | 719 | 3 | 0.42% | 6.0 | 1.02% | 0.41 | nivalis nights how long to beat | 改 title/description |
| /guides/apartment-customization-guide | 606 | 5 | 0.83% | 8.7 | 1.02% | 0.81 | nivalis nights decorations | — |
| /guides/chess-tournament-guide | 511 | 16 | 3.13% | 5.4 | 1.02% | 3.08 | nivalis nights chess | — |
| /guides/hidden-locations-guide | 493 | 9 | 1.83% | 12.8 | 0.40% | 4.51 | nivalis nights historical place of wisdom | — |
| /tier-list | 489 | 5 | 1.02% | 9.6 | 1.02% | 1.01 | nivalis nights making money | — |
| /guides/save-guide | 461 | 3 | 0.65% | 5.9 | 1.02% | 0.64 | nivalis nights save location | — |
| /guides/npc-relationships-guide | 400 | 7 | 1.75% | 12.1 | 0.40% | 4.32 | nivalis nights romance | — |
| /guides/fill-venue-inventory-stuck-guide | 355 | 4 | 1.13% | 8.0 | 1.02% | 1.11 | nivalis nights fill venue inventory | — |
| /guides/thaddeus-retirement-quest-guide | 322 | 21 | 6.52% | 8.9 | 1.02% | 6.41 | nivalis nights retirement party | — |
| /faq | 114 | 0 | 0.00% | 28.5 | — | — | nivalis nights wiki | 样本不足 |
| /guides/hide-and-seek-quest-guide | 113 | 9 | 7.96% | 5.4 | 1.02% | 7.83 | nivalis nights hide and seek | — |

