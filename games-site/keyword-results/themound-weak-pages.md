# The Mound Wiki（themoundwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-16 → 2026-12-13（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/beginner-guide | 4461 | 22 | 0.49% | 6.1 | 1.32% | 0.37 | the mound tips and tricks | 改 title/description |
| /guides/enemy-bestiary | 3469 | 141 | 4.06% | 5.7 | 1.32% | 3.09 | the mound omen of cthulhu creatures | — |
| /guides/maps-locations-guide | 2459 | 67 | 2.72% | 7.0 | 1.32% | 2.07 | the mound map | — |
| /guides/ending-guide | 2015 | 22 | 1.09% | 4.5 | 1.32% | 0.83 | the mound ending | — |
| /guides/coop-strategy-guide | 1997 | 8 | 0.40% | 6.3 | 1.32% | 0.30 | is the mound split screen | 改 title/description |
| /guides/solo-guide | 1720 | 13 | 0.76% | 5.7 | 1.32% | 0.57 | can you play the mound omen of cthulhu solo | — |
| /guides/weapons-guide | 1663 | 26 | 1.56% | 5.8 | 1.32% | 1.19 | the mound weapons | — |
| / | 1548 | 18 | 1.16% | 9.4 | 1.32% | 0.88 | the mound | — |
| /guides/money-guide | 1538 | 6 | 0.39% | 6.2 | 1.32% | 0.30 | basic tier | 改 title/description |
| /guides | 1409 | 26 | 1.85% | 7.8 | 1.32% | 1.40 | the mound wiki | — |
| /guides/contracts-guide | 1057 | 15 | 1.42% | 6.3 | 1.32% | 1.08 | the mound portal mission | — |
| /guides/progression-system-guide | 1019 | 14 | 1.37% | 5.3 | 1.32% | 1.04 | the mound roadmap | — |
| /guides/characters-classes | 1007 | 29 | 2.88% | 5.4 | 1.32% | 2.19 | the mound characters | — |
| /guides/controls-settings-guide | 729 | 11 | 1.51% | 4.8 | 1.32% | 1.15 | 1080p 300hz | — |
| /guides/combat-survival-guide | 698 | 9 | 1.29% | 6.4 | 1.32% | 0.98 | backstabbing | — |
| /guides/sanity-guide | 675 | 6 | 0.89% | 7.8 | 1.32% | 0.68 | ammonia salts the mound game | — |
| /guides/patron-saints-guide | 645 | 15 | 2.33% | 4.8 | 1.32% | 1.77 | the mound patron saint | — |
| /guides/motion-sickness-camera-fix-guide | 542 | 3 | 0.55% | 6.7 | 1.32% | 0.42 | camera bob meaning | 改 title/description |
| /faq | 470 | 0 | 0.00% | 10.0 | 1.32% | 0.00 | the mound | 改 title/description |
| /guides/trophy-achievement-guide | 408 | 27 | 6.62% | 5.6 | 1.32% | 5.03 | the mound trophy guide | — |
| /guides/extraction-guide | 363 | 4 | 1.10% | 6.0 | 1.32% | 0.84 | how to wake mound | — |
| /guides/stealth-guide | 282 | 6 | 2.13% | 6.0 | 1.32% | 1.62 | backstabbing | — |
| /guides/boss-weakness-drops-chart | 278 | 4 | 1.44% | 9.1 | 1.32% | 1.09 | are there bosses | — |
| /guides/nightmare-mode | 247 | 1 | 0.40% | 7.3 | 1.32% | 0.31 | mound prairie | 改 title/description |
| /tier-list | 228 | 3 | 1.32% | 7.6 | 1.32% | 1.00 | the mound wiki | — |

