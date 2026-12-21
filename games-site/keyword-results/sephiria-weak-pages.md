# Sephiria Wiki（sephiriawiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-23 → 2026-12-20（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides | 1809 | 8 | 0.44% | 25.5 | 0.71% | 0.62 | sephiria trainer | — |
| / | 1685 | 13 | 0.77% | 24.6 | 0.71% | 1.09 | sephiria | — |
| /guides/chapter-guide | 1171 | 16 | 1.37% | 13.9 | 1.72% | 0.79 | sephiria enjoy the peace | — |
| /guides/hard-mode-guide | 1093 | 40 | 3.66% | 7.3 | 1.83% | 2.00 | sephiria hard mode | — |
| /guides/costume-stats-and-character-unlocks-guide | 1020 | 10 | 0.98% | 11.1 | 1.72% | 0.57 | sephiria costumes | — |
| /guides/patch-1-0-31-build-changes-guide | 848 | 4 | 0.47% | 22.4 | 0.71% | 0.66 | sephiria true damage | — |
| /guides/staff-build-guide | 846 | 14 | 1.65% | 14.0 | 1.72% | 0.96 | sephiria staff | — |
| /tier-list | 826 | 9 | 1.09% | 24.0 | 0.71% | 1.53 | sephiria best builds | — |
| /guides/weapons-guide | 794 | 10 | 1.26% | 25.5 | 0.71% | 1.77 | sephiria wiki weapons | — |
| /guides/inscriptions-guide | 762 | 2 | 0.26% | 9.2 | 1.83% | 0.14 | inscription wiki | 改 title/description |
| /guides/crossbow-build-guide | 741 | 13 | 1.75% | 11.9 | 1.72% | 1.02 | sephiria crossbow builds | — |
| /guides/boss-guide | 699 | 13 | 1.86% | 9.3 | 1.83% | 1.02 | sephiria fight | — |
| /guides/farming-guide | 608 | 14 | 2.30% | 14.6 | 1.72% | 1.34 | sephiria sapphire | — |
| /guides/faq-content | 501 | 0 | 0.00% | 11.3 | 1.72% | 0.00 | sephiria demo vs full game | 改 title/description |
| /guides/endgame-guide | 470 | 15 | 3.19% | 17.5 | 1.72% | 1.85 | sephiria how long to beat | — |
| /guides/controls-settings-guide | 464 | 3 | 0.65% | 7.5 | 1.83% | 0.35 | keyboard and mouse | 改 title/description |
| /guides/greatsword-build-guide | 427 | 10 | 2.34% | 12.8 | 1.72% | 1.36 | sephiria greatsword | — |
| /guides/talents-guide | 405 | 9 | 2.22% | 12.2 | 1.72% | 1.29 | sephiria talent points | — |
| /guides/chapter-6-final-boss-guide | 402 | 8 | 1.99% | 13.0 | 1.72% | 1.15 | sephiria final boss | — |
| /guides/multiplayer-connection-fix-guide | 390 | 7 | 1.79% | 8.3 | 1.83% | 0.98 | sephiria online fix | — |
| /guides/artifacts-guide | 378 | 0 | 0.00% | 15.2 | 1.72% | 0.00 | sephiria bond artifacts | 改 title/description |
| /guides/sword-shield-build-guide | 313 | 6 | 1.92% | 12.1 | 1.72% | 1.11 | sephiria sword and shield build | — |
| /guides/coop-guide | 306 | 2 | 0.65% | 14.7 | 1.72% | 0.38 | sephiria coop | 改 title/description |
| /guides/inventory-side-bag-guide | 267 | 4 | 1.50% | 11.7 | 1.72% | 0.87 | sephiria 1.0.33 | — |
| /guides/mystic-pot-guide | 236 | 4 | 1.69% | 13.7 | 1.72% | 0.98 | sephiria mystic | — |
| /guides/katana-build-guide | 210 | 4 | 1.90% | 14.5 | 1.72% | 1.10 | sephiria katana build | — |
| /guides/beginner-guide | 154 | 1 | 0.65% | 34.2 | 0.71% | 0.91 | sephiria wiki | — |
| /guides/artifact-evolution-guide | 143 | 6 | 4.20% | 7.4 | 1.83% | 2.30 | resonance stone sephiria | — |
| /faq | 140 | 0 | 0.00% | 26.3 | 0.71% | 0.00 | sephiria | 改 title/description |
| /guides/save-file-guide | 139 | 2 | 1.44% | 5.0 | 1.83% | 0.79 | sephiria save file location | — |
| /guides/solo-guide | 126 | 4 | 3.17% | 27.1 | 0.71% | 4.47 | tactical manual sephiria | — |
| /guides/game-length-guide | 103 | 2 | 1.94% | 9.8 | 1.83% | 1.06 | — | — |

