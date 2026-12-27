# The Mound Wiki（themoundwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-29 → 2026-12-26（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/beginner-guide | 5937 | 14 | 0.24% | 6.2 | 0.95% | 0.25 | how to play mound | 改 title/description |
| /guides/enemy-bestiary | 3420 | 118 | 3.45% | 5.6 | 0.95% | 3.64 | the mound creatures | — |
| /guides/coop-strategy-guide | 2532 | 8 | 0.32% | 6.3 | 0.95% | 0.33 | the mound omen of cthulhu local co op | 改 title/description |
| /guides/maps-locations-guide | 2250 | 42 | 1.87% | 7.1 | 0.95% | 1.97 | the mound omen of cthulhu map | — |
| /guides/money-guide | 2133 | 7 | 0.33% | 6.3 | 0.95% | 0.35 | how to shop mound | 改 title/description |
| /guides/weapons-guide | 2096 | 26 | 1.24% | 5.9 | 0.95% | 1.31 | the mound omen of cthulhu weapons | — |
| /guides/ending-guide | 2041 | 18 | 0.88% | 4.6 | 0.95% | 0.93 | the mound ending | — |
| /guides/solo-guide | 1592 | 11 | 0.69% | 5.4 | 0.95% | 0.73 | can you play the mound omen of cthulhu solo | — |
| / | 1507 | 22 | 1.46% | 9.1 | 0.95% | 1.54 | the mound | — |
| /guides | 1406 | 16 | 1.14% | 8.2 | 0.95% | 1.20 | the mound trophy guide | — |
| /guides/characters-classes | 1292 | 37 | 2.86% | 5.5 | 0.95% | 3.02 | the mound characters | — |
| /guides/progression-system-guide | 1241 | 16 | 1.29% | 5.4 | 0.95% | 1.36 | how to upgrade mound | — |
| /guides/contracts-guide | 1222 | 14 | 1.15% | 6.1 | 0.95% | 1.21 | the mound portal mission | — |
| /guides/combat-survival-guide | 1061 | 6 | 0.57% | 6.5 | 0.95% | 0.60 | how to punish mound | — |
| /guides/sanity-guide | 785 | 6 | 0.76% | 7.5 | 0.95% | 0.81 | how to dive sanity | — |
| /guides/controls-settings-guide | 747 | 7 | 0.94% | 5.2 | 0.95% | 0.99 | how to modify mound | — |
| /guides/stealth-guide | 704 | 5 | 0.71% | 6.4 | 0.95% | 0.75 | evil mound | — |
| /guides/patron-saints-guide | 679 | 14 | 2.06% | 5.0 | 0.95% | 2.18 | the mound patron saint | — |
| /guides/extraction-guide | 593 | 4 | 0.67% | 5.9 | 0.95% | 0.71 | how to fetch mound | — |
| /faq | 553 | 0 | 0.00% | 9.2 | 0.95% | 0.00 | the mound | 改 title/description |
| /guides/walkthrough-guide | 522 | 5 | 0.96% | 5.7 | 0.95% | 1.01 | how to navigate mound | — |
| /guides/motion-sickness-camera-fix-guide | 499 | 4 | 0.80% | 6.4 | 0.95% | 0.85 | what is nauseating mound | — |
| /guides/trophy-achievement-guide | 428 | 16 | 3.74% | 6.3 | 0.95% | 3.95 | the mound trophy guide | — |
| /guides/nightmare-mode | 428 | 1 | 0.23% | 7.1 | 0.95% | 0.25 | what is difficult mound | 改 title/description |
| /guides/boss-weakness-drops-chart | 318 | 4 | 1.26% | 9.0 | 0.95% | 1.33 | evil mound | — |
| /tier-list | 315 | 4 | 1.27% | 7.1 | 0.95% | 1.34 | the mound wiki | — |

