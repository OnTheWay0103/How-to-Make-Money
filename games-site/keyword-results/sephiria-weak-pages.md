# Sephiria Wiki（sephiriawiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-26 → 2026-12-23（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides | 1819 | 8 | 0.44% | 25.3 | 0.71% | 0.62 | sephiria trainer | — |
| / | 1677 | 13 | 0.78% | 24.9 | 0.71% | 1.10 | sephiria | — |
| /guides/hard-mode-guide | 1214 | 44 | 3.62% | 6.9 | 1.82% | 1.99 | sephiria hard mode | — |
| /guides/chapter-guide | 1060 | 15 | 1.42% | 14.8 | 1.62% | 0.87 | sephiria enjoy the peace | — |
| /guides/weapons-guide | 910 | 10 | 1.10% | 23.0 | 0.71% | 1.56 | sephiria wiki weapons | — |
| /tier-list | 872 | 8 | 0.92% | 22.9 | 0.71% | 1.30 | sephiria best builds | — |
| /guides/patch-1-0-31-build-changes-guide | 852 | 4 | 0.47% | 22.4 | 0.71% | 0.66 | sephiria true damage | — |
| /guides/staff-build-guide | 842 | 12 | 1.43% | 14.0 | 1.62% | 0.88 | sephiria lifesteal | — |
| /guides/crossbow-build-guide | 767 | 14 | 1.83% | 11.8 | 1.62% | 1.12 | sephiria crossbow builds | — |
| /guides/boss-guide | 724 | 13 | 1.80% | 9.2 | 1.82% | 0.99 | sephiria fight | — |
| /guides/farming-guide | 614 | 14 | 2.28% | 14.4 | 1.62% | 1.40 | sephiria sapphire | — |
| /guides/inscriptions-guide | 611 | 2 | 0.33% | 9.7 | 1.82% | 0.18 | inscription wiki | 改 title/description |
| /guides/faq-content | 535 | 1 | 0.19% | 11.1 | 1.62% | 0.12 | sephiria demo vs full game | 改 title/description |
| /guides/controls-settings-guide | 500 | 6 | 1.20% | 7.3 | 1.82% | 0.66 | keyboard and mouse | — |
| /guides/endgame-guide | 486 | 15 | 3.09% | 16.9 | 1.62% | 1.90 | sephiria how long to beat | — |
| /guides/greatsword-build-guide | 447 | 8 | 1.79% | 12.3 | 1.62% | 1.10 | sephiria greatsword | — |
| /guides/talents-guide | 441 | 9 | 2.04% | 11.9 | 1.62% | 1.26 | sephiria talent tree | — |
| /guides/multiplayer-connection-fix-guide | 420 | 8 | 1.90% | 8.1 | 1.82% | 1.05 | sephiria online fix | — |
| /guides/chapter-6-final-boss-guide | 419 | 8 | 1.91% | 12.8 | 1.62% | 1.18 | sephiria final boss | — |
| /guides/artifacts-guide | 401 | 0 | 0.00% | 14.7 | 1.62% | 0.00 | sephiria bond artifacts | 改 title/description |
| /guides/coop-guide | 355 | 1 | 0.28% | 14.0 | 1.62% | 0.17 | sephiria coop | 改 title/description |
| /guides/full-release-guide | 341 | 2 | 0.59% | 19.9 | 1.62% | 0.36 | sephiria release date | 改 title/description |
| /guides/sword-shield-build-guide | 327 | 6 | 1.83% | 11.9 | 1.62% | 1.13 | sephiria sword and shield build | — |
| /guides/inventory-side-bag-guide | 276 | 4 | 1.45% | 11.5 | 1.62% | 0.89 | sephiria 1.0.33 | — |
| /guides/mystic-pot-guide | 258 | 5 | 1.94% | 13.2 | 1.62% | 1.19 | sephiria mystic | — |
| /guides/artifact-evolution-guide | 230 | 6 | 2.61% | 7.3 | 1.82% | 1.43 | resonance stone sephiria | — |
| /guides/katana-build-guide | 206 | 3 | 1.46% | 14.8 | 1.62% | 0.90 | sephiria katana build | — |
| /guides/save-file-guide | 201 | 4 | 1.99% | 5.1 | 1.82% | 1.09 | sephiria save file location | — |
| /guides/beginner-guide | 157 | 1 | 0.64% | 34.1 | 0.71% | 0.90 | sephiria wiki | — |
| /faq | 139 | 0 | 0.00% | 26.2 | 0.71% | 0.00 | sephiria wiki | 改 title/description |
| /guides/solo-guide | 129 | 4 | 3.10% | 26.4 | 0.71% | 4.39 | tactical manual sephiria | — |
| /guides/secret-rooms-guide | 110 | 2 | 1.82% | 7.9 | 1.82% | 1.00 | — | — |
| /guides/game-length-guide | 104 | 0 | 0.00% | 9.8 | 1.82% | 0.00 | — | 改 title/description |

