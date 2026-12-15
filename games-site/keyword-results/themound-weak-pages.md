# The Mound Wiki（themoundwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-17 → 2026-12-14（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/beginner-guide | 4635 | 23 | 0.50% | 6.1 | 1.29% | 0.39 | the mound tips and tricks | 改 title/description |
| /guides/enemy-bestiary | 3454 | 135 | 3.91% | 5.7 | 1.29% | 3.04 | the mound creatures | — |
| /guides/maps-locations-guide | 2472 | 70 | 2.83% | 6.9 | 1.29% | 2.20 | the mound map | — |
| /guides/coop-strategy-guide | 2038 | 8 | 0.39% | 6.3 | 1.29% | 0.30 | is the mound split screen | 改 title/description |
| /guides/ending-guide | 2017 | 22 | 1.09% | 4.5 | 1.29% | 0.85 | the mound ending | — |
| /guides/solo-guide | 1734 | 12 | 0.69% | 5.7 | 1.29% | 0.54 | can you play the mound omen of cthulhu solo | — |
| /guides/weapons-guide | 1699 | 26 | 1.53% | 5.8 | 1.29% | 1.19 | the mound weapons | — |
| /guides/money-guide | 1600 | 6 | 0.38% | 6.2 | 1.29% | 0.29 | best routes | 改 title/description |
| / | 1554 | 18 | 1.16% | 9.4 | 1.29% | 0.90 | the mound | — |
| /guides | 1427 | 27 | 1.89% | 7.8 | 1.29% | 1.47 | the mound wiki | — |
| /guides/contracts-guide | 1101 | 16 | 1.45% | 6.3 | 1.29% | 1.13 | the mound portal mission | — |
| /guides/progression-system-guide | 1059 | 14 | 1.32% | 5.3 | 1.29% | 1.03 | the mound roadmap | — |
| /guides/characters-classes | 1019 | 28 | 2.75% | 5.4 | 1.29% | 2.13 | the mound characters | — |
| /guides/controls-settings-guide | 744 | 10 | 1.34% | 4.8 | 1.29% | 1.04 | 1080p 300hz | — |
| /guides/combat-survival-guide | 730 | 9 | 1.23% | 6.5 | 1.29% | 0.96 | backstabbing | — |
| /guides/sanity-guide | 700 | 7 | 1.00% | 7.8 | 1.29% | 0.78 | ammonia salts the mound game | — |
| /guides/patron-saints-guide | 658 | 17 | 2.58% | 4.7 | 1.29% | 2.01 | the mound patron saint | — |
| /guides/motion-sickness-camera-fix-guide | 547 | 4 | 0.73% | 6.7 | 1.29% | 0.57 | what is nauseating mound | — |
| /faq | 530 | 0 | 0.00% | 9.8 | 1.29% | 0.00 | the mound | 改 title/description |
| /guides/trophy-achievement-guide | 408 | 25 | 6.13% | 5.6 | 1.29% | 4.76 | the mound trophy guide | — |
| /guides/extraction-guide | 373 | 4 | 1.07% | 6.0 | 1.29% | 0.83 | how to wake mound | — |
| /guides/stealth-guide | 320 | 6 | 1.88% | 6.1 | 1.29% | 1.46 | backstabbing | — |
| /guides/boss-weakness-drops-chart | 275 | 4 | 1.45% | 9.1 | 1.29% | 1.13 | are there bosses | — |
| /guides/nightmare-mode | 269 | 1 | 0.37% | 7.3 | 1.29% | 0.29 | how to guarantee mound | 改 title/description |
| /tier-list | 233 | 3 | 1.29% | 7.5 | 1.29% | 1.00 | the mound wiki | — |

