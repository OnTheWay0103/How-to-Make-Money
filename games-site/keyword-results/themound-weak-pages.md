# The Mound Wiki（themoundwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-23 → 2026-12-20（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/beginner-guide | 5688 | 15 | 0.26% | 6.1 | 1.09% | 0.24 | how to play mound | 改 title/description |
| /guides/enemy-bestiary | 3585 | 127 | 3.54% | 5.6 | 1.09% | 3.26 | the mound creatures | — |
| /guides/maps-locations-guide | 2415 | 62 | 2.57% | 7.0 | 1.09% | 2.37 | the mound maps | — |
| /guides/coop-strategy-guide | 2212 | 7 | 0.32% | 6.4 | 1.09% | 0.29 | the mound omen of cthulhu local co op | 改 title/description |
| /guides/ending-guide | 2027 | 22 | 1.09% | 4.5 | 1.09% | 1.00 | the mound ending | — |
| /guides/money-guide | 1915 | 7 | 0.37% | 6.2 | 1.09% | 0.34 | obtainable mound | 改 title/description |
| /guides/weapons-guide | 1860 | 26 | 1.40% | 5.9 | 1.09% | 1.29 | the mound weapons | — |
| /guides/solo-guide | 1730 | 12 | 0.69% | 5.6 | 1.09% | 0.64 | can you play the mound omen of cthulhu solo | — |
| / | 1567 | 19 | 1.21% | 9.1 | 1.09% | 1.12 | the mound | — |
| /guides | 1392 | 22 | 1.58% | 8.0 | 1.09% | 1.46 | the mound wiki | — |
| /guides/characters-classes | 1186 | 34 | 2.87% | 5.3 | 1.09% | 2.64 | the mound characters | — |
| /guides/contracts-guide | 1174 | 15 | 1.28% | 6.1 | 1.09% | 1.18 | the mound portal mission | — |
| /guides/progression-system-guide | 1132 | 14 | 1.24% | 5.4 | 1.09% | 1.14 | the mound roadmap | — |
| /guides/combat-survival-guide | 947 | 8 | 0.84% | 6.5 | 1.09% | 0.78 | carry mound online | — |
| /guides/sanity-guide | 799 | 7 | 0.88% | 7.7 | 1.09% | 0.81 | how to unite sanity | — |
| /guides/controls-settings-guide | 743 | 9 | 1.21% | 5.0 | 1.09% | 1.12 | how to shut mound | — |
| /guides/patron-saints-guide | 640 | 14 | 2.19% | 4.9 | 1.09% | 2.02 | the mound patron saint | — |
| /faq | 586 | 0 | 0.00% | 9.2 | 1.09% | 0.00 | the mound | 改 title/description |
| /guides/motion-sickness-camera-fix-guide | 549 | 5 | 0.91% | 6.8 | 1.09% | 0.84 | what is nauseating mound | — |
| /guides/stealth-guide | 546 | 6 | 1.10% | 6.1 | 1.09% | 1.01 | evil mound | — |
| /guides/extraction-guide | 482 | 4 | 0.83% | 6.0 | 1.09% | 0.76 | how to wake mound | — |
| /guides/trophy-achievement-guide | 452 | 18 | 3.98% | 5.9 | 1.09% | 3.67 | the mound trophy guide | — |
| /guides/nightmare-mode | 378 | 1 | 0.26% | 7.0 | 1.09% | 0.24 | how to guarantee mound | 改 title/description |
| /guides/boss-weakness-drops-chart | 308 | 3 | 0.97% | 8.9 | 1.09% | 0.90 | obtainable mound | — |
| /tier-list | 284 | 3 | 1.06% | 7.3 | 1.09% | 0.97 | the mound wiki | — |

