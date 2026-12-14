# Nivalis Nights Wiki（nivalisnightswiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-16 → 2026-12-13（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| / | 3536 | 19 | 0.54% | 11.7 | 1.14% | 0.47 | nivalis nights | 改 title/description |
| /guides | 3159 | 13 | 0.41% | 14.3 | 1.14% | 0.36 | nivalis nights character creation | 改 title/description |
| /guides/beginner-guide | 3039 | 7 | 0.23% | 13.7 | 1.14% | 0.20 | nivalis | 改 title/description |
| /guides/day-night-cycle-guide | 2405 | 22 | 0.91% | 7.3 | 1.16% | 0.79 | nivalis nights rush hours | — |
| /guides/cloudpunk-comparison-guide | 1867 | 12 | 0.64% | 6.2 | 1.16% | 0.55 | cloudpunk sequel | — |
| /guides/photo-mode-snapshot-quest-guide | 1697 | 33 | 1.94% | 5.0 | 1.16% | 1.68 | nivalis nights snapshot quest | — |
| /guides/best-business-guide | 1090 | 12 | 1.10% | 8.1 | 1.16% | 0.95 | nivalis nights best second business | — |
| /guides/no-customers-venue-empty-guide | 1021 | 29 | 2.84% | 6.1 | 1.16% | 2.45 | nivalis nights honeycomb no customers | — |
| /guides/cooking-recipes-rotten-food-guide | 899 | 6 | 0.67% | 8.4 | 1.16% | 0.58 | nivalis nights rotten food | — |
| /guides/how-long-to-beat-guide | 855 | 5 | 0.58% | 5.9 | 1.16% | 0.50 | nivalis nights how long to beat | — |
| /guides/apartment-customization-guide | 619 | 7 | 1.13% | 8.5 | 1.16% | 0.98 | nivalis nights apartments | — |
| /guides/chess-tournament-guide | 543 | 17 | 3.13% | 5.5 | 1.16% | 2.70 | nivalis nights chess | — |
| /tier-list | 510 | 8 | 1.57% | 9.3 | 1.16% | 1.35 | nivalis nights making money | — |
| /guides/greenhouse-guide | 502 | 11 | 2.19% | 11.1 | 1.14% | 1.92 | nivalis nights greenhouse guide | — |
| /guides/hidden-locations-guide | 490 | 11 | 2.24% | 12.8 | 1.14% | 1.97 | nivalis nights historical place of wisdom | — |
| /guides/save-guide | 467 | 3 | 0.64% | 6.0 | 1.16% | 0.55 | nivalis nights save location | — |
| /guides/npc-relationships-guide | 401 | 7 | 1.75% | 11.9 | 1.14% | 1.53 | nivalis nights romance | — |
| /guides/fill-venue-inventory-stuck-guide | 337 | 4 | 1.19% | 8.1 | 1.16% | 1.02 | nivalis nights fill venue inventory | — |
| /guides/thaddeus-retirement-quest-guide | 309 | 18 | 5.83% | 9.0 | 1.16% | 5.03 | nivalis nights retirement party | — |
| /faq | 123 | 0 | 0.00% | 27.1 | — | — | nivalis nights wiki | 样本不足 |
| /guides/hide-and-seek-quest-guide | 108 | 8 | 7.41% | 5.5 | 1.16% | 6.39 | nivalis nights hide and seek | — |

