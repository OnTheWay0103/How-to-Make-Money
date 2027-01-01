# Nivalis Nights Wiki（nivalisnightswiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-04 → 2026-12-31（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **主判定表只用 GSC 的 CTR 口径**（批 1）；GA4 sessions / 参与率的联合判定见文末「GA4 落地页参与率」节（2027-01-01 起，批 2）——取不到 GA4 时不显示该节，MUST NOT 假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/beginner-guide | 3656 | 9 | 0.25% | 12.4 | 0.56% | 0.44 | cyberpunk restaurant game | 改 title/description |
| /guides | 2779 | 13 | 0.47% | 14.8 | 0.56% | 0.83 | nivalis nights character creation | — |
| /guides/photo-mode-snapshot-quest-guide | 2366 | 22 | 0.93% | 5.1 | 0.67% | 1.40 | nivalis nights snapshot quest | — |
| / | 2313 | 13 | 0.56% | 12.3 | 0.56% | 1.00 | nivalis nights | — |
| /guides/day-night-cycle-guide | 2064 | 13 | 0.63% | 7.5 | 0.67% | 0.95 | nivalis nights rush hours | — |
| /guides/cloudpunk-comparison-guide | 1818 | 9 | 0.50% | 6.2 | 0.67% | 0.74 | cloudpunk sequel | — |
| /guides/best-business-guide | 1559 | 15 | 0.96% | 7.8 | 0.67% | 1.45 | nivalis nights how to make money | — |
| /guides/no-customers-venue-empty-guide | 1090 | 15 | 1.38% | 6.2 | 0.67% | 2.07 | nivalis nights honeycomb | — |
| /guides/cooking-recipes-rotten-food-guide | 864 | 3 | 0.35% | 9.0 | 0.67% | 0.52 | nivalis nights rotten food | — |
| /guides/character-customization-guide | 848 | 2 | 0.24% | 7.2 | 0.67% | 0.35 | nivalis nights character creation | 改 title/description |
| /guides/manager-restock-guide | 676 | 3 | 0.44% | 9.6 | 0.67% | 0.67 | nivalis nights manager not restocking | — |
| /guides/hidden-locations-guide | 634 | 8 | 1.26% | 11.5 | 0.56% | 2.25 | nivalis nights mica rain | — |
| /guides/chess-tournament-guide | 529 | 14 | 2.65% | 5.5 | 0.67% | 3.98 | nivalis nights chess | — |
| /guides/apartment-customization-guide | 509 | 3 | 0.59% | 9.0 | 0.67% | 0.89 | nivalis nights apartments | — |
| /guides/thaddeus-retirement-quest-guide | 458 | 25 | 5.46% | 7.7 | 0.67% | 8.21 | nivalis nights thaddeus retirement | — |
| /guides/save-guide | 451 | 3 | 0.67% | 6.0 | 0.67% | 1.00 | nivalis nights save location | — |
| /guides/how-long-to-beat-guide | 382 | 1 | 0.26% | 6.0 | 0.67% | 0.39 | how long to beat nivalis nights | 改 title/description |
| /guides/npc-relationships-guide | 372 | 7 | 1.88% | 11.4 | 0.56% | 3.35 | nivalis nights romance | — |
| /guides/fill-venue-inventory-stuck-guide | 324 | 3 | 0.93% | 8.1 | 0.67% | 1.39 | nivalis nights fill venue inventory | — |
| /guides/cyberpunk-cafe-restaurant-games | 289 | 3 | 1.04% | 6.2 | 0.67% | 1.56 | cyberpunk ramen shop game | — |

## GA4 落地页参与率（§4.2 批 2：词页不匹配，2027-01-01 加）

- 口径：GSC 弱页行 join GA4 topPages（pagePath，近 30 天）；sessions ≥ 20 且 engagementRate 比本站参与率中位数（39.6%）低 10 个百分点以上 → 判「词页不匹配」。
- 动作三选一：改首段直答 / 拆页（词跨两个意图）/ 补内容（词比页深）。sessions < 20 不服判定（样本不足）。
- 只 join 得到 GA4 topPages 里出现的页（每站 top 10 PV 页），不在 top 10 的弱页不显示。

| 落地页 | GSC CTR | GA4 sessions | GA4 参与率 | 差值 vs 中位数 | 判定 |
|---|---|---:|---:|---:|---|
| /guides/beginner-guide | 0.25% | 27 | 29.63% | -9.9pt | — |
| /guides | 0.47% | 19 | 47.37% | 7.8pt | 样本不足 |
| /guides/photo-mode-snapshot-quest-guide | 0.93% | 22 | 22.73% | -16.8pt | 词页不匹配：改首段直答 / 补内容 |
| / | 0.56% | 26 | 50.00% | 10.4pt | — |
| /guides/day-night-cycle-guide | 0.63% | 14 | 35.71% | -3.9pt | 样本不足 |
| /guides/best-business-guide | 0.96% | 20 | 40.00% | 0.4pt | — |
| /guides/no-customers-venue-empty-guide | 1.38% | 24 | 41.67% | 2.1pt | — |
| /guides/hidden-locations-guide | 1.26% | 23 | 39.13% | -0.4pt | — |
| /guides/thaddeus-retirement-quest-guide | 5.46% | 41 | 48.78% | 9.2pt | — |
| /guides/fill-venue-inventory-stuck-guide | 0.93% | 24 | 4.17% | -35.4pt | 词页不匹配：改首段直答 / 补内容 |

