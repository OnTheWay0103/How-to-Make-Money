# Nivalis Nights Wiki（nivalisnightswiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-19 → 2026-12-16（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| / | 3626 | 15 | 0.41% | 11.6 | 0.41% | 1.00 | nivalis nights | — |
| /guides | 3416 | 14 | 0.41% | 14.1 | 0.41% | 0.99 | nivalis nights character creation | — |
| /guides/beginner-guide | 3209 | 10 | 0.31% | 13.5 | 0.41% | 0.75 | cyberpunk restaurant game | — |
| /guides/day-night-cycle-guide | 2471 | 23 | 0.93% | 7.3 | 1.03% | 0.91 | nivalis nights rush hours | — |
| /guides/photo-mode-snapshot-quest-guide | 1906 | 28 | 1.47% | 5.0 | 1.03% | 1.43 | nivalis nights snapshot quest | — |
| /guides/cloudpunk-comparison-guide | 1813 | 6 | 0.33% | 6.2 | 1.03% | 0.32 | cloudpunk sequel | 改 title/description |
| /guides/best-business-guide | 1135 | 12 | 1.06% | 8.3 | 1.03% | 1.03 | nivalis nights best second business | — |
| /guides/no-customers-venue-empty-guide | 1076 | 27 | 2.51% | 6.2 | 1.03% | 2.44 | nivalis nights honeycomb no customers | — |
| /guides/cooking-recipes-rotten-food-guide | 950 | 4 | 0.42% | 8.8 | 1.03% | 0.41 | nivalis nights rotten food | 改 title/description |
| /guides/how-long-to-beat-guide | 768 | 5 | 0.65% | 5.9 | 1.03% | 0.63 | nivalis nights how long to beat | — |
| /guides/apartment-customization-guide | 637 | 5 | 0.78% | 8.6 | 1.03% | 0.76 | nivalis nights apartments | — |
| /guides/chess-tournament-guide | 547 | 14 | 2.56% | 5.5 | 1.03% | 2.49 | nivalis nights chess | — |
| /tier-list | 502 | 5 | 1.00% | 9.6 | 1.03% | 0.97 | nivalis nights making money | — |
| /guides/hidden-locations-guide | 494 | 10 | 2.02% | 12.9 | 0.41% | 4.89 | nivalis nights historical place of wisdom | — |
| /guides/save-guide | 484 | 3 | 0.62% | 5.9 | 1.03% | 0.60 | nivalis nights save location | — |
| /guides/npc-relationships-guide | 408 | 7 | 1.72% | 11.9 | 0.41% | 4.15 | nivalis nights romance | — |
| /guides/fill-venue-inventory-stuck-guide | 368 | 4 | 1.09% | 8.0 | 1.03% | 1.06 | nivalis nights fill venue inventory | — |
| /guides/thaddeus-retirement-quest-guide | 319 | 20 | 6.27% | 8.9 | 1.03% | 6.11 | nivalis nights retirement party | — |
| /faq | 118 | 0 | 0.00% | 27.7 | — | — | nivalis nights wiki | 样本不足 |
| /guides/hide-and-seek-quest-guide | 111 | 8 | 7.21% | 5.4 | 1.03% | 7.02 | nivalis nights hide and seek | — |

