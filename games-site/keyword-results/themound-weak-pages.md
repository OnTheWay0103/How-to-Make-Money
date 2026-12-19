# The Mound Wiki（themoundwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-21 → 2026-12-18（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/beginner-guide | 5193 | 18 | 0.35% | 6.1 | 1.08% | 0.32 | how to play mound | 改 title/description |
| /guides/enemy-bestiary | 3504 | 124 | 3.54% | 5.6 | 1.08% | 3.27 | the mound creatures | — |
| /guides/maps-locations-guide | 2483 | 64 | 2.58% | 7.0 | 1.08% | 2.38 | the mound omen of cthulhu map | — |
| /guides/coop-strategy-guide | 2080 | 8 | 0.38% | 6.4 | 1.08% | 0.36 | is the mound split screen | 改 title/description |
| /guides/ending-guide | 2029 | 20 | 0.99% | 4.6 | 1.08% | 0.91 | the mound ending | — |
| /guides/money-guide | 1804 | 7 | 0.39% | 6.2 | 1.08% | 0.36 | obtainable mound | 改 title/description |
| /guides/weapons-guide | 1778 | 24 | 1.35% | 5.9 | 1.08% | 1.25 | the mound weapons | — |
| /guides/solo-guide | 1737 | 11 | 0.63% | 5.6 | 1.08% | 0.58 | can you play the mound omen of cthulhu solo | — |
| / | 1579 | 19 | 1.20% | 9.3 | 1.08% | 1.11 | the mound | — |
| /guides | 1461 | 26 | 1.78% | 7.9 | 1.08% | 1.64 | the mound wiki | — |
| /guides/contracts-guide | 1157 | 16 | 1.38% | 6.3 | 1.08% | 1.28 | the mound portal mission | — |
| /guides/progression-system-guide | 1109 | 13 | 1.17% | 5.3 | 1.08% | 1.08 | the mound roadmap | — |
| /guides/characters-classes | 1098 | 31 | 2.82% | 5.3 | 1.08% | 2.61 | the mound characters | — |
| /guides/combat-survival-guide | 831 | 9 | 1.08% | 6.4 | 1.08% | 1.00 | backstabbing | — |
| /guides/sanity-guide | 778 | 7 | 0.90% | 7.7 | 1.08% | 0.83 | sanity time | — |
| /guides/controls-settings-guide | 739 | 8 | 1.08% | 4.9 | 1.08% | 1.00 | how to shut mound | — |
| /guides/patron-saints-guide | 655 | 17 | 2.60% | 4.7 | 1.08% | 2.40 | the mound patron saint | — |
| /faq | 583 | 0 | 0.00% | 9.4 | 1.08% | 0.00 | the mound | 改 title/description |
| /guides/motion-sickness-camera-fix-guide | 535 | 5 | 0.93% | 6.9 | 1.08% | 0.86 | what is nauseating mound | — |
| /guides/trophy-achievement-guide | 447 | 25 | 5.59% | 5.5 | 1.08% | 5.16 | the mound trophy guide | — |
| /guides/stealth-guide | 430 | 6 | 1.40% | 6.1 | 1.08% | 1.29 | what is numberless mound | — |
| /guides/extraction-guide | 408 | 4 | 0.98% | 6.0 | 1.08% | 0.91 | how to wake mound | — |
| /guides/nightmare-mode | 342 | 1 | 0.29% | 7.1 | 1.08% | 0.27 | how to guarantee mound | 改 title/description |
| /guides/boss-weakness-drops-chart | 281 | 3 | 1.07% | 9.3 | 1.08% | 0.99 | obtainable mound | — |
| /tier-list | 253 | 3 | 1.19% | 7.5 | 1.08% | 1.09 | the mound wiki | — |

