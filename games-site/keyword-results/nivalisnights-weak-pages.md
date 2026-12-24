# Nivalis Nights Wiki（nivalisnightswiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-26 → 2026-12-23（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides | 3286 | 13 | 0.40% | 14.5 | 0.42% | 0.94 | nivalis nights character creation | — |
| /guides/beginner-guide | 3277 | 10 | 0.31% | 13.6 | 0.42% | 0.73 | cyberpunk restaurant game | — |
| / | 3091 | 13 | 0.42% | 12.1 | 0.42% | 1.00 | nivalis nights | — |
| /guides/day-night-cycle-guide | 2146 | 18 | 0.84% | 7.7 | 1.10% | 0.76 | nivalis nights rush hours | — |
| /guides/photo-mode-snapshot-quest-guide | 2015 | 27 | 1.34% | 5.1 | 1.10% | 1.21 | nivalis nights snapshot quest | — |
| /guides/cloudpunk-comparison-guide | 1809 | 8 | 0.44% | 6.3 | 1.10% | 0.40 | cloudpunk sequel | 改 title/description |
| /guides/best-business-guide | 1170 | 12 | 1.03% | 8.3 | 1.10% | 0.93 | nivalis nights best second business | — |
| /guides/no-customers-venue-empty-guide | 1057 | 19 | 1.80% | 6.3 | 1.10% | 1.63 | nivalis nights honeycomb no customers | — |
| /guides/cooking-recipes-rotten-food-guide | 887 | 3 | 0.34% | 9.1 | 1.10% | 0.31 | nivalis nights rotten food | 改 title/description |
| /guides/how-long-to-beat-guide | 613 | 2 | 0.33% | 5.8 | 1.10% | 0.30 | nivalis nights how long to beat | 改 title/description |
| /guides/apartment-customization-guide | 590 | 5 | 0.85% | 8.8 | 1.10% | 0.77 | nivalis nights apartments | — |
| /guides/chess-tournament-guide | 520 | 13 | 2.50% | 5.4 | 1.10% | 2.26 | nivalis nights chess | — |
| /guides/hidden-locations-guide | 507 | 8 | 1.58% | 12.7 | 0.42% | 3.75 | nivalis nights historical place of wisdom | — |
| /guides/save-guide | 429 | 1 | 0.23% | 5.9 | 1.10% | 0.21 | nivalis nights save location | 改 title/description |
| /guides/npc-relationships-guide | 402 | 7 | 1.74% | 12.1 | 0.42% | 4.14 | nivalis nights romance | — |
| /guides/fill-venue-inventory-stuck-guide | 338 | 4 | 1.18% | 8.0 | 1.10% | 1.07 | nivalis nights fill venue inventory | — |
| /guides/thaddeus-retirement-quest-guide | 336 | 22 | 6.55% | 8.7 | 1.10% | 5.93 | nivalis nights retirement party | — |
| /guides/character-customization-guide | 122 | 2 | 1.64% | 4.9 | 1.10% | 1.48 | — | — |
| /guides/hide-and-seek-quest-guide | 118 | 9 | 7.63% | 5.4 | 1.10% | 6.91 | nivalis nights hide and seek | — |
| /faq | 112 | 0 | 0.00% | 28.9 | — | — | is nivalis nights multiplayer | 样本不足 |

