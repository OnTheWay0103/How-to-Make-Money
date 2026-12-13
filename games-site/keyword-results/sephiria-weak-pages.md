# Sephiria Wiki（sephiriawiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-15 → 2026-12-12（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| / | 1694 | 16 | 0.94% | 23.5 | 0.68% | 1.39 | sephiria | — |
| /guides | 1630 | 7 | 0.43% | 26.9 | 0.68% | 0.63 | sephiria luck | — |
| /guides/chapter-guide | 1273 | 17 | 1.34% | 12.9 | 1.60% | 0.84 | sephiria enjoy the peace | — |
| /guides/hard-mode-guide | 1139 | 37 | 3.25% | 7.1 | 1.63% | 1.99 | sephiria hard mode | — |
| /guides/costume-stats-and-character-unlocks-guide | 938 | 11 | 1.17% | 11.5 | 1.60% | 0.73 | sephiria costumes | — |
| /guides/inscriptions-guide | 892 | 3 | 0.34% | 9.2 | 1.63% | 0.21 | inscription wiki | 改 title/description |
| /guides/staff-build-guide | 871 | 12 | 1.38% | 13.6 | 1.60% | 0.86 | sephiria staff | — |
| /guides/patch-1-0-31-build-changes-guide | 843 | 4 | 0.47% | 22.4 | 0.68% | 0.70 | sephiria chaos damage | — |
| /guides/crossbow-build-guide | 757 | 15 | 1.98% | 11.6 | 1.60% | 1.24 | sephiria crossbow builds | — |
| /tier-list | 750 | 14 | 1.87% | 25.2 | 0.68% | 2.74 | sephiria weapon tier list | — |
| /guides/boss-guide | 635 | 15 | 2.36% | 9.4 | 1.63% | 1.45 | sephiria fight | — |
| /guides/weapons-guide | 634 | 10 | 1.58% | 30.2 | 0.68% | 2.32 | sephiria sapphire | — |
| /guides/farming-guide | 598 | 12 | 2.01% | 14.8 | 1.60% | 1.26 | sephiria sapphire | — |
| /guides/faq-content | 474 | 0 | 0.00% | 11.2 | 1.60% | 0.00 | sephiria how long to beat | 改 title/description |
| /guides/controls-settings-guide | 470 | 2 | 0.43% | 7.5 | 1.63% | 0.26 | i’m playing on controller | 改 title/description |
| /guides/endgame-guide | 466 | 18 | 3.86% | 17.3 | 1.60% | 2.42 | 세피리아 무한모드 | — |
| /guides/greatsword-build-guide | 440 | 8 | 1.82% | 12.5 | 1.60% | 1.14 | sephiria greatsword build | — |
| /guides/chapter-6-final-boss-guide | 411 | 10 | 2.43% | 12.6 | 1.60% | 1.52 | sephiria final boss | — |
| /guides/talents-guide | 398 | 8 | 2.01% | 12.1 | 1.60% | 1.26 | sephiria talent points | — |
| /guides/artifacts-guide | 393 | 1 | 0.25% | 15.9 | 1.60% | 0.16 | sephiria bond artifacts | 改 title/description |
| /guides/multiplayer-connection-fix-guide | 332 | 3 | 0.90% | 8.9 | 1.63% | 0.55 | sephiria online fix | — |
| /guides/full-release-guide | 316 | 1 | 0.32% | 22.3 | 0.68% | 0.47 | sephiria release date | 改 title/description |
| /guides/sword-shield-build-guide | 292 | 8 | 2.74% | 12.3 | 1.60% | 1.71 | sephiria dash build | — |
| /guides/inventory-side-bag-guide | 275 | 3 | 1.09% | 11.2 | 1.60% | 0.68 | 세피리아 가방 정리 모드 | — |
| /guides/mystic-pot-guide | 245 | 6 | 2.45% | 12.3 | 1.60% | 1.53 | sephiria mystic | — |
| /guides/katana-build-guide | 245 | 3 | 1.22% | 13.9 | 1.60% | 0.77 | sephiria katana build | — |
| /guides/coop-guide | 240 | 2 | 0.83% | 16.6 | 1.60% | 0.52 | sephiria coop | — |
| /guides/beginner-guide | 147 | 1 | 0.68% | 34.8 | 0.68% | 1.00 | sephiria wiki | — |
| /faq | 128 | 0 | 0.00% | 28.2 | 0.68% | 0.00 | sephiria | 改 title/description |
| /guides/artifact-evolution-guide | 123 | 5 | 4.07% | 7.3 | 1.63% | 2.49 | resonance stone sephiria | — |
| /guides/solo-guide | 121 | 4 | 3.31% | 28.5 | 0.68% | 4.86 | climbing the tower alone | — |

