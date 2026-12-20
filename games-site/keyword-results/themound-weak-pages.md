# The Mound Wiki（themoundwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-22 → 2026-12-19（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/beginner-guide | 5361 | 17 | 0.32% | 6.1 | 1.05% | 0.30 | the mound tips and tricks | 改 title/description |
| /guides/enemy-bestiary | 3567 | 126 | 3.53% | 5.6 | 1.05% | 3.37 | the mound creatures | — |
| /guides/maps-locations-guide | 2477 | 62 | 2.50% | 7.0 | 1.05% | 2.39 | the mound omen of cthulhu map | — |
| /guides/coop-strategy-guide | 2112 | 8 | 0.38% | 6.4 | 1.05% | 0.36 | is the mound split screen | 改 title/description |
| /guides/ending-guide | 2030 | 20 | 0.99% | 4.6 | 1.05% | 0.94 | the mound ending | — |
| /guides/money-guide | 1845 | 7 | 0.38% | 6.3 | 1.05% | 0.36 | obtainable mound | 改 title/description |
| /guides/weapons-guide | 1800 | 23 | 1.28% | 5.9 | 1.05% | 1.22 | the mound weapons | — |
| /guides/solo-guide | 1734 | 11 | 0.63% | 5.6 | 1.05% | 0.60 | can you play the mound omen of cthulhu solo | — |
| / | 1560 | 19 | 1.22% | 9.2 | 1.05% | 1.16 | the mound | — |
| /guides | 1437 | 25 | 1.74% | 7.9 | 1.05% | 1.66 | the mound wiki | — |
| /guides/contracts-guide | 1177 | 15 | 1.27% | 6.3 | 1.05% | 1.21 | the mound portal mission | — |
| /guides/characters-classes | 1123 | 33 | 2.94% | 5.3 | 1.05% | 2.80 | the mound characters | — |
| /guides/progression-system-guide | 1119 | 15 | 1.34% | 5.3 | 1.05% | 1.28 | the mound roadmap | — |
| /guides/combat-survival-guide | 861 | 9 | 1.05% | 6.4 | 1.05% | 1.00 | how to harm mound | — |
| /guides/sanity-guide | 797 | 7 | 0.88% | 7.7 | 1.05% | 0.84 | sanity time | — |
| /guides/controls-settings-guide | 743 | 8 | 1.08% | 4.9 | 1.05% | 1.03 | how to shut mound | — |
| /guides/patron-saints-guide | 648 | 16 | 2.47% | 4.7 | 1.05% | 2.35 | the mound patron saint | — |
| /faq | 580 | 0 | 0.00% | 9.4 | 1.05% | 0.00 | the mound | 改 title/description |
| /guides/motion-sickness-camera-fix-guide | 538 | 5 | 0.93% | 6.9 | 1.05% | 0.89 | what is nauseating mound | — |
| /guides/stealth-guide | 478 | 6 | 1.26% | 6.0 | 1.05% | 1.20 | how to guarantee mound | — |
| /guides/trophy-achievement-guide | 453 | 21 | 4.64% | 5.7 | 1.05% | 4.42 | the mound trophy guide | — |
| /guides/extraction-guide | 437 | 4 | 0.92% | 5.9 | 1.05% | 0.87 | how to wake mound | — |
| /guides/nightmare-mode | 358 | 1 | 0.28% | 7.2 | 1.05% | 0.27 | how to guarantee mound | 改 title/description |
| /guides/boss-weakness-drops-chart | 286 | 3 | 1.05% | 9.2 | 1.05% | 1.00 | obtainable mound | — |
| /tier-list | 259 | 2 | 0.77% | 7.5 | 1.05% | 0.74 | the mound wiki | — |

