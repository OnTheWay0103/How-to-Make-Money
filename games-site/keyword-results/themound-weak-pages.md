# The Mound Wiki（themoundwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-01 → 2026-12-28（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/beginner-guide | 5889 | 12 | 0.20% | 6.3 | 0.83% | 0.24 | how to play mound | 改 title/description |
| /guides/enemy-bestiary | 3331 | 114 | 3.42% | 5.5 | 0.83% | 4.11 | the mound creatures | — |
| /guides/coop-strategy-guide | 2583 | 8 | 0.31% | 6.2 | 0.83% | 0.37 | the mound omen of cthulhu local co op | 改 title/description |
| /guides/maps-locations-guide | 2197 | 43 | 1.96% | 7.1 | 0.83% | 2.35 | the mound omen of cthulhu map | — |
| /guides/money-guide | 2137 | 7 | 0.33% | 6.3 | 0.83% | 0.39 | how to shop mound | 改 title/description |
| /guides/weapons-guide | 2108 | 25 | 1.19% | 5.8 | 0.83% | 1.42 | the mound omen of cthulhu weapons | — |
| /guides/ending-guide | 1969 | 17 | 0.86% | 4.7 | 0.83% | 1.04 | the mound ending | — |
| /guides/solo-guide | 1595 | 8 | 0.50% | 5.4 | 0.83% | 0.60 | the mound solo | — |
| / | 1493 | 22 | 1.47% | 9.2 | 0.83% | 1.77 | the mound | — |
| /guides | 1374 | 13 | 0.95% | 8.0 | 0.83% | 1.14 | the mound trophy guide | — |
| /guides/characters-classes | 1299 | 35 | 2.69% | 5.4 | 0.83% | 3.24 | the mound characters | — |
| /guides/progression-system-guide | 1257 | 16 | 1.27% | 5.4 | 0.83% | 1.53 | how to upgrade mound | — |
| /guides/contracts-guide | 1239 | 14 | 1.13% | 6.2 | 0.83% | 1.36 | the mound portal mission | — |
| /guides/combat-survival-guide | 1089 | 5 | 0.46% | 6.5 | 0.83% | 0.55 | how to punish mound | — |
| /guides/sanity-guide | 769 | 6 | 0.78% | 7.4 | 0.83% | 0.94 | how to dive sanity | — |
| /guides/controls-settings-guide | 762 | 6 | 0.79% | 5.2 | 0.83% | 0.95 | how to modify mound | — |
| /guides/stealth-guide | 727 | 5 | 0.69% | 6.5 | 0.83% | 0.83 | what is sneaky mound | — |
| /guides/patron-saints-guide | 656 | 11 | 1.68% | 5.1 | 0.83% | 2.01 | the mound patron saint | — |
| /guides/extraction-guide | 616 | 4 | 0.65% | 5.9 | 0.83% | 0.78 | how to fetch mound | — |
| /guides/walkthrough-guide | 595 | 4 | 0.67% | 5.7 | 0.83% | 0.81 | how to attain mound | — |
| /faq | 538 | 0 | 0.00% | 9.2 | 0.83% | 0.00 | the mound | 改 title/description |
| /guides/motion-sickness-camera-fix-guide | 499 | 4 | 0.80% | 6.2 | 0.83% | 0.96 | nauseating mound | — |
| /guides/nightmare-mode | 442 | 1 | 0.23% | 7.1 | 0.83% | 0.27 | difficult mound | 改 title/description |
| /guides/trophy-achievement-guide | 413 | 15 | 3.63% | 6.4 | 0.83% | 4.36 | the mound trophy guide | — |
| /guides/boss-weakness-drops-chart | 309 | 3 | 0.97% | 9.0 | 0.83% | 1.17 | evil mound | — |
| /tier-list | 306 | 4 | 1.31% | 7.0 | 0.83% | 1.57 | the mound wiki | — |

