# Sephiria Wiki（sephiriawiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-27 → 2026-12-24（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides | 1806 | 9 | 0.50% | 25.3 | 0.71% | 0.71 | sephiria trainer | — |
| / | 1652 | 13 | 0.79% | 24.9 | 0.71% | 1.11 | sephiria | — |
| /guides/hard-mode-guide | 1237 | 43 | 3.48% | 6.9 | 1.83% | 1.89 | sephiria hard mode | — |
| /guides/chapter-guide | 1022 | 15 | 1.47% | 15.0 | 1.51% | 0.97 | sephiria enjoy the peace | — |
| /guides/weapons-guide | 927 | 10 | 1.08% | 22.5 | 0.71% | 1.53 | sephiria wiki weapons | — |
| /tier-list | 865 | 7 | 0.81% | 22.9 | 0.71% | 1.15 | sephiria best builds | — |
| /guides/staff-build-guide | 857 | 12 | 1.40% | 13.6 | 1.51% | 0.93 | sephiria staff | — |
| /guides/patch-1-0-31-build-changes-guide | 836 | 4 | 0.48% | 22.3 | 0.71% | 0.68 | sephiria true damage | — |
| /guides/crossbow-build-guide | 792 | 15 | 1.89% | 11.6 | 1.51% | 1.26 | sephiria crossbow builds | — |
| /guides/boss-guide | 737 | 14 | 1.90% | 8.9 | 1.83% | 1.04 | sephiria fight | — |
| /guides/farming-guide | 626 | 13 | 2.08% | 14.0 | 1.51% | 1.38 | sephiria sapphire | — |
| /guides/inscriptions-guide | 572 | 2 | 0.35% | 9.9 | 1.83% | 0.19 | inscription wiki | 改 title/description |
| /guides/controls-settings-guide | 518 | 6 | 1.16% | 6.9 | 1.83% | 0.63 | keyboard and mouse | — |
| /guides/endgame-guide | 490 | 14 | 2.86% | 16.4 | 1.51% | 1.90 | sephiria how long to beat | — |
| /guides/talents-guide | 462 | 10 | 2.16% | 11.5 | 1.51% | 1.44 | sephiria talent tree | — |
| /guides/greatsword-build-guide | 436 | 9 | 2.06% | 12.4 | 1.51% | 1.37 | sephiria greatsword | — |
| /guides/multiplayer-connection-fix-guide | 430 | 8 | 1.86% | 8.0 | 1.83% | 1.01 | sephiria online fix | — |
| /guides/chapter-6-final-boss-guide | 418 | 9 | 2.15% | 12.5 | 1.51% | 1.43 | sephiria final boss | — |
| /guides/artifacts-guide | 412 | 0 | 0.00% | 14.3 | 1.51% | 0.00 | sephiria bond artifacts | 改 title/description |
| /guides/coop-guide | 368 | 2 | 0.54% | 13.9 | 1.51% | 0.36 | sephiria coop | 改 title/description |
| /guides/full-release-guide | 333 | 2 | 0.60% | 19.9 | 1.51% | 0.40 | sephiria release date | 改 title/description |
| /guides/sword-shield-build-guide | 332 | 5 | 1.51% | 11.7 | 1.51% | 1.00 | sephiria sword and shield build | — |
| /guides/inventory-side-bag-guide | 273 | 4 | 1.47% | 11.5 | 1.51% | 0.97 | sephiria 1.0.33 | — |
| /guides/artifact-evolution-guide | 261 | 6 | 2.30% | 7.2 | 1.83% | 1.25 | resonance stone sephiria | — |
| /guides/mystic-pot-guide | 258 | 5 | 1.94% | 13.2 | 1.51% | 1.29 | sephiria mystic | — |
| /guides/save-file-guide | 218 | 4 | 1.83% | 5.0 | 1.83% | 1.00 | sephiria save file location | — |
| /guides/katana-build-guide | 202 | 3 | 1.49% | 14.7 | 1.51% | 0.99 | sephiria katana build | — |
| /guides/beginner-guide | 160 | 1 | 0.63% | 33.5 | 0.71% | 0.89 | sephiria wiki | — |
| /faq | 139 | 0 | 0.00% | 26.3 | 0.71% | 0.00 | sephiria wiki | 改 title/description |
| /guides/solo-guide | 122 | 4 | 3.28% | 25.6 | 0.71% | 4.64 | tactical manual sephiria | — |
| /guides/secret-rooms-guide | 117 | 2 | 1.71% | 7.7 | 1.83% | 0.93 | — | — |
| /guides/game-length-guide | 113 | 0 | 0.00% | 9.5 | 1.83% | 0.00 | — | 改 title/description |

