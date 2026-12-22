# The Mound Wiki（themoundwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-24 → 2026-12-21（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/beginner-guide | 5914 | 16 | 0.27% | 6.1 | 1.03% | 0.26 | the mound tips and tricks | 改 title/description |
| /guides/enemy-bestiary | 3686 | 131 | 3.55% | 5.6 | 1.03% | 3.45 | the mound creatures | — |
| /guides/maps-locations-guide | 2485 | 62 | 2.49% | 7.0 | 1.03% | 2.42 | the mound maps | — |
| /guides/coop-strategy-guide | 2405 | 7 | 0.29% | 6.4 | 1.03% | 0.28 | the mound omen of cthulhu local co op | 改 title/description |
| /guides/ending-guide | 2095 | 23 | 1.10% | 4.6 | 1.03% | 1.07 | the mound ending | — |
| /guides/money-guide | 1986 | 8 | 0.40% | 6.3 | 1.03% | 0.39 | how to pay mound | 改 title/description |
| /guides/weapons-guide | 1951 | 29 | 1.49% | 5.9 | 1.03% | 1.44 | the mound weapons | — |
| /guides/solo-guide | 1799 | 12 | 0.67% | 5.6 | 1.03% | 0.65 | can you play the mound omen of cthulhu solo | — |
| / | 1627 | 22 | 1.35% | 9.0 | 1.03% | 1.31 | the mound | — |
| /guides | 1452 | 22 | 1.52% | 7.9 | 1.03% | 1.47 | the mound wiki | — |
| /guides/characters-classes | 1252 | 34 | 2.72% | 5.3 | 1.03% | 2.64 | the mound characters | — |
| /guides/contracts-guide | 1239 | 17 | 1.37% | 6.1 | 1.03% | 1.33 | the mound portal mission | — |
| /guides/progression-system-guide | 1190 | 16 | 1.34% | 5.4 | 1.03% | 1.31 | the mound roadmap | — |
| /guides/combat-survival-guide | 980 | 8 | 0.82% | 6.5 | 1.03% | 0.79 | carry mound online | — |
| /guides/sanity-guide | 823 | 7 | 0.85% | 7.7 | 1.03% | 0.83 | how to unite sanity | — |
| /guides/controls-settings-guide | 789 | 10 | 1.27% | 4.9 | 1.03% | 1.23 | how to shut mound | — |
| /guides/patron-saints-guide | 661 | 15 | 2.27% | 4.9 | 1.03% | 2.20 | the mound patron saint | — |
| /faq | 592 | 0 | 0.00% | 9.2 | 1.03% | 0.00 | the mound | 改 title/description |
| /guides/stealth-guide | 583 | 6 | 1.03% | 6.1 | 1.03% | 1.00 | evil mound | — |
| /guides/motion-sickness-camera-fix-guide | 569 | 5 | 0.88% | 6.7 | 1.03% | 0.85 | what is nauseating mound | — |
| /guides/extraction-guide | 502 | 4 | 0.80% | 5.9 | 1.03% | 0.77 | how to wake mound | — |
| /guides/trophy-achievement-guide | 458 | 18 | 3.93% | 6.0 | 1.03% | 3.82 | the mound trophy guide | — |
| /guides/nightmare-mode | 393 | 1 | 0.25% | 7.0 | 1.03% | 0.25 | how to guarantee mound | 改 title/description |
| /guides/boss-weakness-drops-chart | 318 | 3 | 0.94% | 8.8 | 1.03% | 0.92 | obtainable mound | — |
| /tier-list | 297 | 3 | 1.01% | 7.2 | 1.03% | 0.98 | the mound wiki | — |
| /guides/walkthrough-guide | 182 | 4 | 2.20% | 5.5 | 1.03% | 2.14 | how to open mound | — |
| /about | 179 | 0 | 0.00% | 9.9 | 1.03% | 0.00 | mound | 改 title/description |

