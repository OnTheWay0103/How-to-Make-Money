# The Mound Wiki（themoundwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-22 → 2026-12-19（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/beginner-guide | 5547 | 15 | 0.27% | 6.1 | 1.04% | 0.26 | how to play mound | 改 title/description |
| /guides/enemy-bestiary | 3564 | 127 | 3.56% | 5.6 | 1.04% | 3.43 | the mound creatures | — |
| /guides/maps-locations-guide | 2451 | 62 | 2.53% | 7.0 | 1.04% | 2.43 | the mound map | — |
| /guides/coop-strategy-guide | 2159 | 8 | 0.37% | 6.4 | 1.04% | 0.36 | the mound omen of cthulhu local co op | 改 title/description |
| /guides/ending-guide | 2020 | 21 | 1.04% | 4.5 | 1.04% | 1.00 | the mound ending | — |
| /guides/money-guide | 1871 | 7 | 0.37% | 6.3 | 1.04% | 0.36 | obtainable mound | 改 title/description |
| /guides/weapons-guide | 1823 | 24 | 1.32% | 5.9 | 1.04% | 1.27 | the mound weapons | — |
| /guides/solo-guide | 1724 | 12 | 0.70% | 5.6 | 1.04% | 0.67 | can you play the mound omen of cthulhu solo | — |
| / | 1559 | 18 | 1.15% | 9.2 | 1.04% | 1.11 | the mound | — |
| /guides | 1422 | 23 | 1.62% | 7.9 | 1.04% | 1.56 | the mound wiki | — |
| /guides/contracts-guide | 1181 | 15 | 1.27% | 6.3 | 1.04% | 1.22 | the mound portal mission | — |
| /guides/characters-classes | 1153 | 33 | 2.86% | 5.3 | 1.04% | 2.75 | the mound characters | — |
| /guides/progression-system-guide | 1120 | 13 | 1.16% | 5.4 | 1.04% | 1.12 | the mound roadmap | — |
| /guides/combat-survival-guide | 917 | 8 | 0.87% | 6.4 | 1.04% | 0.84 | carry mound online | — |
| /guides/sanity-guide | 794 | 7 | 0.88% | 7.7 | 1.04% | 0.85 | how to unite sanity | — |
| /guides/controls-settings-guide | 728 | 10 | 1.37% | 5.0 | 1.04% | 1.32 | how to shut mound | — |
| /guides/patron-saints-guide | 653 | 16 | 2.45% | 4.8 | 1.04% | 2.36 | the mound patron saint | — |
| /faq | 588 | 0 | 0.00% | 9.4 | 1.04% | 0.00 | the mound | 改 title/description |
| /guides/motion-sickness-camera-fix-guide | 540 | 5 | 0.93% | 6.9 | 1.04% | 0.89 | what is nauseating mound | — |
| /guides/stealth-guide | 517 | 6 | 1.16% | 6.1 | 1.04% | 1.12 | how to murder mound | — |
| /guides/extraction-guide | 464 | 4 | 0.86% | 6.0 | 1.04% | 0.83 | how to wake mound | — |
| /guides/trophy-achievement-guide | 455 | 20 | 4.40% | 5.8 | 1.04% | 4.23 | the mound trophy guide | — |
| /guides/nightmare-mode | 368 | 1 | 0.27% | 7.2 | 1.04% | 0.26 | how to guarantee mound | 改 title/description |
| /guides/boss-weakness-drops-chart | 296 | 3 | 1.01% | 9.1 | 1.04% | 0.97 | obtainable mound | — |
| /tier-list | 272 | 2 | 0.74% | 7.4 | 1.04% | 0.71 | the mound wiki | — |

