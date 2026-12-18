# The Mound Wiki（themoundwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-20 → 2026-12-17（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/beginner-guide | 5000 | 20 | 0.40% | 6.1 | 1.15% | 0.35 | the mound tips and tricks | 改 title/description |
| /guides/enemy-bestiary | 3493 | 128 | 3.66% | 5.6 | 1.15% | 3.19 | the mound creatures | — |
| /guides/maps-locations-guide | 2498 | 68 | 2.72% | 6.9 | 1.15% | 2.37 | the mound map | — |
| /guides/coop-strategy-guide | 2057 | 8 | 0.39% | 6.4 | 1.15% | 0.34 | is the mound split screen | 改 title/description |
| /guides/ending-guide | 2019 | 21 | 1.04% | 4.6 | 1.15% | 0.91 | the mound ending | — |
| /guides/money-guide | 1733 | 6 | 0.35% | 6.3 | 1.15% | 0.30 | obtainable mound | 改 title/description |
| /guides/solo-guide | 1725 | 11 | 0.64% | 5.6 | 1.15% | 0.56 | can you play the mound omen of cthulhu solo | — |
| /guides/weapons-guide | 1714 | 24 | 1.40% | 5.9 | 1.15% | 1.22 | the mound weapons | — |
| / | 1580 | 18 | 1.14% | 9.3 | 1.15% | 0.99 | the mound | — |
| /guides | 1453 | 26 | 1.79% | 7.9 | 1.15% | 1.56 | the mound wiki | — |
| /guides/contracts-guide | 1164 | 16 | 1.37% | 6.2 | 1.15% | 1.20 | the mound portal mission | — |
| /guides/progression-system-guide | 1097 | 12 | 1.09% | 5.3 | 1.15% | 0.95 | the mound roadmap | — |
| /guides/characters-classes | 1064 | 31 | 2.91% | 5.3 | 1.15% | 2.54 | the mound characters | — |
| /guides/combat-survival-guide | 784 | 9 | 1.15% | 6.4 | 1.15% | 1.00 | backstabbing | — |
| /guides/sanity-guide | 758 | 7 | 0.92% | 7.7 | 1.15% | 0.80 | sanity time | — |
| /guides/controls-settings-guide | 741 | 9 | 1.21% | 4.9 | 1.15% | 1.06 | 1080p 300hz | — |
| /guides/patron-saints-guide | 664 | 17 | 2.56% | 4.7 | 1.15% | 2.23 | the mound patron saint | — |
| /faq | 583 | 0 | 0.00% | 9.5 | 1.15% | 0.00 | the mound | 改 title/description |
| /guides/motion-sickness-camera-fix-guide | 537 | 4 | 0.74% | 6.9 | 1.15% | 0.65 | what is nauseating mound | — |
| /guides/trophy-achievement-guide | 453 | 27 | 5.96% | 5.4 | 1.15% | 5.19 | the mound trophy guide | — |
| /guides/stealth-guide | 393 | 6 | 1.53% | 6.1 | 1.15% | 1.33 | what is numberless mound | — |
| /guides/extraction-guide | 391 | 4 | 1.02% | 6.0 | 1.15% | 0.89 | how much time do i have | — |
| /guides/nightmare-mode | 319 | 1 | 0.31% | 7.2 | 1.15% | 0.27 | how to guarantee mound | 改 title/description |
| /guides/boss-weakness-drops-chart | 281 | 4 | 1.42% | 9.1 | 1.15% | 1.24 | obtainable mound | — |
| /tier-list | 241 | 3 | 1.24% | 7.6 | 1.15% | 1.08 | the mound wiki | — |

