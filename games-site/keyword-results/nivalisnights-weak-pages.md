# Nivalis Nights Wiki（nivalisnightswiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-14 → 2026-12-11（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| / | 3603 | 23 | 0.64% | 11.5 | 1.18% | 0.54 | nivalis nights | — |
| /guides | 3214 | 17 | 0.53% | 14.1 | 1.18% | 0.45 | nivalis nights character creation | 改 title/description |
| /guides/beginner-guide | 3132 | 11 | 0.35% | 13.4 | 1.18% | 0.30 | nivalis | 改 title/description |
| /guides/day-night-cycle-guide | 2494 | 22 | 0.88% | 7.2 | 1.21% | 0.73 | nivalis nights rush hours | — |
| /guides/cloudpunk-comparison-guide | 1965 | 14 | 0.71% | 6.1 | 1.21% | 0.59 | cloudpunk sequel | — |
| /guides/photo-mode-snapshot-quest-guide | 1665 | 35 | 2.10% | 5.0 | 1.21% | 1.74 | nivalis nights snapshot quest | — |
| /guides/best-business-guide | 1149 | 14 | 1.22% | 8.0 | 1.21% | 1.01 | nivalis nights best second business | — |
| /guides/no-customers-venue-empty-guide | 985 | 30 | 3.05% | 6.2 | 1.21% | 2.52 | nivalis nights honeycomb no customers | — |
| /guides/how-long-to-beat-guide | 925 | 6 | 0.65% | 5.9 | 1.21% | 0.54 | nivalis nights how long to beat | — |
| /guides/cooking-recipes-rotten-food-guide | 909 | 6 | 0.66% | 8.3 | 1.21% | 0.55 | nivalis nights rotten food | — |
| /guides/apartment-customization-guide | 609 | 6 | 0.99% | 8.4 | 1.21% | 0.81 | nivalis nights apartments | — |
| /guides/chess-tournament-guide | 545 | 20 | 3.67% | 5.4 | 1.21% | 3.03 | nivalis nights chess | — |
| /tier-list | 525 | 9 | 1.71% | 9.0 | 1.21% | 1.42 | nivalis nights making money | — |
| /guides/greenhouse-guide | 518 | 12 | 2.32% | 11.0 | 1.18% | 1.97 | nivalis nights greenhouse guide | — |
| /guides/hidden-locations-guide | 498 | 11 | 2.21% | 12.6 | 1.18% | 1.88 | nivalis nights secrets | — |
| /guides/save-guide | 488 | 3 | 0.61% | 5.8 | 1.21% | 0.51 | nivalis nights save location | — |
| /guides/npc-relationships-guide | 408 | 7 | 1.72% | 11.6 | 1.18% | 1.46 | nivalis nights romance | — |
| /guides/fill-venue-inventory-stuck-guide | 333 | 4 | 1.20% | 8.2 | 1.21% | 0.99 | nivalis nights fill venue inventory | — |
| /guides/thaddeus-retirement-quest-guide | 304 | 18 | 5.92% | 9.0 | 1.21% | 4.89 | nivalis nights retirement party | — |
| /faq | 111 | 0 | 0.00% | 29.1 | — | — | nivalis nights wiki | 样本不足 |
| /guides/hide-and-seek-quest-guide | 102 | 8 | 7.84% | 5.6 | 1.21% | 6.48 | nivalis nights hide and seek | — |

