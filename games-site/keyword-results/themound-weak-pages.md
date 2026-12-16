# The Mound Wiki（themoundwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-18 → 2026-12-15（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/beginner-guide | 4785 | 23 | 0.48% | 6.1 | 1.27% | 0.38 | the mound tips and tricks | 改 title/description |
| /guides/enemy-bestiary | 3452 | 129 | 3.74% | 5.7 | 1.27% | 2.95 | the mound creatures | — |
| /guides/maps-locations-guide | 2481 | 67 | 2.70% | 6.9 | 1.27% | 2.13 | the mound map | — |
| /guides/coop-strategy-guide | 2046 | 8 | 0.39% | 6.3 | 1.27% | 0.31 | is the mound split screen | 改 title/description |
| /guides/ending-guide | 2019 | 23 | 1.14% | 4.5 | 1.27% | 0.90 | the mound ending | — |
| /guides/solo-guide | 1750 | 12 | 0.69% | 5.6 | 1.27% | 0.54 | can you play the mound omen of cthulhu solo | — |
| /guides/weapons-guide | 1691 | 27 | 1.60% | 5.8 | 1.27% | 1.26 | the mound weapons | — |
| /guides/money-guide | 1654 | 6 | 0.36% | 6.3 | 1.27% | 0.29 | best routes | 改 title/description |
| / | 1563 | 18 | 1.15% | 9.4 | 1.27% | 0.91 | the mound | — |
| /guides | 1432 | 26 | 1.82% | 7.9 | 1.27% | 1.43 | the mound wiki | — |
| /guides/contracts-guide | 1133 | 16 | 1.41% | 6.3 | 1.27% | 1.12 | the mound portal mission | — |
| /guides/progression-system-guide | 1079 | 14 | 1.30% | 5.3 | 1.27% | 1.03 | the mound roadmap | — |
| /guides/characters-classes | 1029 | 29 | 2.82% | 5.4 | 1.27% | 2.23 | the mound characters | — |
| /guides/combat-survival-guide | 761 | 9 | 1.18% | 6.4 | 1.27% | 0.93 | backstabbing | — |
| /guides/controls-settings-guide | 751 | 10 | 1.33% | 4.8 | 1.27% | 1.05 | 1080p 300hz | — |
| /guides/sanity-guide | 723 | 7 | 0.97% | 7.7 | 1.27% | 0.76 | sanity time | — |
| /guides/patron-saints-guide | 666 | 18 | 2.70% | 4.7 | 1.27% | 2.14 | the mound patron saint | — |
| /faq | 572 | 0 | 0.00% | 9.5 | 1.27% | 0.00 | the mound | 改 title/description |
| /guides/motion-sickness-camera-fix-guide | 544 | 4 | 0.74% | 6.8 | 1.27% | 0.58 | what is nauseating mound | — |
| /guides/trophy-achievement-guide | 417 | 25 | 6.00% | 5.4 | 1.27% | 4.74 | the mound trophy guide | — |
| /guides/extraction-guide | 385 | 4 | 1.04% | 6.0 | 1.27% | 0.82 | how much time do i have | — |
| /guides/stealth-guide | 362 | 6 | 1.66% | 6.0 | 1.27% | 1.31 | what is numberless mound | — |
| /guides/nightmare-mode | 290 | 1 | 0.34% | 7.2 | 1.27% | 0.27 | how to guarantee mound | 改 title/description |
| /guides/boss-weakness-drops-chart | 273 | 4 | 1.47% | 9.1 | 1.27% | 1.16 | are there bosses | — |
| /tier-list | 237 | 3 | 1.27% | 7.5 | 1.27% | 1.00 | the mound wiki | — |

