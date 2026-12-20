# Sephiria Wiki（sephiriawiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-22 → 2026-12-19（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides | 1777 | 8 | 0.45% | 25.8 | 0.71% | 0.63 | sephiria trainer | — |
| / | 1678 | 13 | 0.77% | 24.7 | 0.71% | 1.09 | sephiria | — |
| /guides/chapter-guide | 1231 | 17 | 1.38% | 13.5 | 1.67% | 0.83 | sephiria enjoy the peace | — |
| /guides/hard-mode-guide | 1097 | 40 | 3.65% | 7.3 | 1.87% | 1.95 | sephiria hard mode | — |
| /guides/costume-stats-and-character-unlocks-guide | 998 | 11 | 1.10% | 11.2 | 1.67% | 0.66 | sephiria costumes | — |
| /guides/patch-1-0-31-build-changes-guide | 859 | 3 | 0.35% | 22.2 | 0.71% | 0.49 | sephiria true damage | 改 title/description |
| /guides/staff-build-guide | 854 | 13 | 1.52% | 14.1 | 1.67% | 0.91 | sephiria staff | — |
| /guides/inscriptions-guide | 825 | 2 | 0.24% | 9.2 | 1.87% | 0.13 | inscription wiki | 改 title/description |
| /tier-list | 823 | 10 | 1.22% | 24.0 | 0.71% | 1.71 | sephiria best builds | — |
| /guides/weapons-guide | 769 | 10 | 1.30% | 26.1 | 0.71% | 1.83 | sephiria wiki weapons | — |
| /guides/crossbow-build-guide | 727 | 12 | 1.65% | 12.0 | 1.67% | 0.99 | sephiria crossbow builds | — |
| /guides/boss-guide | 677 | 13 | 1.92% | 9.4 | 1.87% | 1.03 | sephiria fight | — |
| /guides/farming-guide | 605 | 15 | 2.48% | 14.6 | 1.67% | 1.49 | sephiria sapphire | — |
| /guides/faq-content | 492 | 0 | 0.00% | 11.3 | 1.67% | 0.00 | sephiria demo vs full game | 改 title/description |
| /guides/endgame-guide | 467 | 18 | 3.85% | 17.5 | 1.67% | 2.31 | sephiria how long to beat | — |
| /guides/controls-settings-guide | 446 | 3 | 0.67% | 7.6 | 1.87% | 0.36 | keyboard and mouse | 改 title/description |
| /guides/greatsword-build-guide | 433 | 10 | 2.31% | 12.7 | 1.67% | 1.38 | sephiria greatsword | — |
| /guides/talents-guide | 411 | 11 | 2.68% | 12.1 | 1.67% | 1.60 | sephiria talent points | — |
| /guides/chapter-6-final-boss-guide | 410 | 8 | 1.95% | 12.7 | 1.67% | 1.17 | sephiria final boss | — |
| /guides/multiplayer-connection-fix-guide | 384 | 7 | 1.82% | 8.5 | 1.87% | 0.97 | sephiria online fix | — |
| /guides/artifacts-guide | 368 | 0 | 0.00% | 15.5 | 1.67% | 0.00 | sephiria bond artifacts | 改 title/description |
| /guides/sword-shield-build-guide | 305 | 6 | 1.97% | 12.3 | 1.67% | 1.18 | sephiria sword and shield build | — |
| /guides/coop-guide | 279 | 2 | 0.72% | 15.6 | 1.67% | 0.43 | sephiria coop | 改 title/description |
| /guides/inventory-side-bag-guide | 270 | 4 | 1.48% | 11.6 | 1.67% | 0.89 | sephiria 1.0.33 | — |
| /guides/mystic-pot-guide | 237 | 4 | 1.69% | 13.7 | 1.67% | 1.01 | mystic pot | — |
| /guides/katana-build-guide | 205 | 4 | 1.95% | 14.8 | 1.67% | 1.17 | sephiria katana build | — |
| /guides/beginner-guide | 155 | 1 | 0.65% | 34.1 | 0.71% | 0.91 | sephiria wiki | — |
| /faq | 136 | 0 | 0.00% | 26.8 | 0.71% | 0.00 | sephiria | 改 title/description |
| /guides/artifact-evolution-guide | 129 | 6 | 4.65% | 7.4 | 1.87% | 2.49 | resonance stone sephiria | — |
| /guides/solo-guide | 125 | 5 | 4.00% | 27.2 | 0.71% | 5.63 | climbing the tower alone | — |
| /guides/save-file-guide | 121 | 2 | 1.65% | 5.1 | 1.87% | 0.88 | sephiria save file location | — |
| /guides/game-length-guide | 102 | 2 | 1.96% | 9.7 | 1.87% | 1.05 | — | — |

