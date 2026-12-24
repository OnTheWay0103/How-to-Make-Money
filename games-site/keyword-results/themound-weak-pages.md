# The Mound Wiki（themoundwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-26 → 2026-12-23（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/beginner-guide | 6168 | 16 | 0.26% | 6.1 | 1.04% | 0.25 | how to play mound | 改 title/description |
| /guides/enemy-bestiary | 3513 | 121 | 3.44% | 5.6 | 1.04% | 3.30 | the mound creatures | — |
| /guides/coop-strategy-guide | 2446 | 8 | 0.33% | 6.3 | 1.04% | 0.31 | the mound omen of cthulhu local co op | 改 title/description |
| /guides/maps-locations-guide | 2416 | 54 | 2.24% | 7.1 | 1.04% | 2.14 | the mound omen of cthulhu map | — |
| /guides/ending-guide | 2126 | 21 | 0.99% | 4.6 | 1.04% | 0.95 | the mound ending | — |
| /guides/money-guide | 2109 | 9 | 0.43% | 6.3 | 1.04% | 0.41 | how to bid mound | 改 title/description |
| /guides/weapons-guide | 2015 | 23 | 1.14% | 6.0 | 1.04% | 1.09 | the mound weapons | — |
| /guides/solo-guide | 1703 | 11 | 0.65% | 5.6 | 1.04% | 0.62 | can you play the mound omen of cthulhu solo | — |
| / | 1574 | 21 | 1.33% | 9.0 | 1.04% | 1.28 | the mound | — |
| /guides | 1430 | 20 | 1.40% | 8.0 | 1.04% | 1.34 | the mound trophy guide | — |
| /guides/contracts-guide | 1279 | 16 | 1.25% | 6.1 | 1.04% | 1.20 | the mound portal mission | — |
| /guides/characters-classes | 1259 | 33 | 2.62% | 5.4 | 1.04% | 2.51 | the mound characters | — |
| /guides/progression-system-guide | 1249 | 15 | 1.20% | 5.4 | 1.04% | 1.15 | how to upgrade mound | — |
| /guides/combat-survival-guide | 1035 | 8 | 0.77% | 6.5 | 1.04% | 0.74 | conduct mound online | — |
| /guides/sanity-guide | 822 | 6 | 0.73% | 7.6 | 1.04% | 0.70 | how to unite sanity | — |
| /guides/controls-settings-guide | 766 | 8 | 1.04% | 5.1 | 1.04% | 1.00 | how to preset mound | — |
| /guides/patron-saints-guide | 670 | 15 | 2.24% | 4.9 | 1.04% | 2.14 | the mound patron saint | — |
| /guides/stealth-guide | 626 | 6 | 0.96% | 6.2 | 1.04% | 0.92 | how to sneak mound | — |
| /faq | 583 | 0 | 0.00% | 9.3 | 1.04% | 0.00 | the mound | 改 title/description |
| /guides/motion-sickness-camera-fix-guide | 553 | 5 | 0.90% | 6.7 | 1.04% | 0.87 | what is nauseating mound | — |
| /guides/extraction-guide | 534 | 4 | 0.75% | 6.0 | 1.04% | 0.72 | how to wake mound | — |
| /guides/trophy-achievement-guide | 454 | 17 | 3.74% | 6.1 | 1.04% | 3.59 | the mound trophy guide | — |
| /guides/nightmare-mode | 406 | 1 | 0.25% | 7.1 | 1.04% | 0.24 | what is difficult mound | 改 title/description |
| /guides/boss-weakness-drops-chart | 331 | 4 | 1.21% | 8.8 | 1.04% | 1.16 | difficult mound | — |
| /guides/walkthrough-guide | 325 | 6 | 1.85% | 5.6 | 1.04% | 1.77 | how to attain mound | — |
| /tier-list | 312 | 4 | 1.28% | 7.1 | 1.04% | 1.23 | the mound wiki | — |
| /about | 195 | 0 | 0.00% | 9.7 | 1.04% | 0.00 | mound | 改 title/description |

