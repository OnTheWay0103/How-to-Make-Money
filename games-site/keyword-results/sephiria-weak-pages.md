# Sephiria Wiki（sephiriawiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-11 → 2026-12-08（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/builds-guide | 5806 | 106 | 1.83% | 9.6 | 1.31% | 1.40 | sephiria builds | — |
| / | 1615 | 12 | 0.74% | 21.5 | 0.79% | 0.94 | sephiria | — |
| /guides | 1377 | 7 | 0.51% | 26.5 | 0.79% | 0.65 | sephiria trainer | — |
| /guides/chapter-guide | 1248 | 19 | 1.52% | 11.9 | 1.71% | 0.89 | sephiria chapters | — |
| /guides/hard-mode-guide | 1159 | 39 | 3.36% | 6.3 | 1.31% | 2.57 | sephiria hard mode | — |
| /guides/staff-build-guide | 802 | 13 | 1.62% | 12.4 | 1.71% | 0.95 | sephiria staff | — |
| /guides/inscriptions-guide | 777 | 4 | 0.51% | 8.9 | 1.31% | 0.39 | inscription wiki | 改 title/description |
| /tier-list | 683 | 20 | 2.93% | 22.7 | 0.79% | 3.72 | sephiria weapon tier list | — |
| /guides/boss-guide | 611 | 13 | 2.13% | 9.2 | 1.31% | 1.63 | sephiria fight | — |
| /guides/farming-guide | 592 | 12 | 2.03% | 13.7 | 1.71% | 1.19 | sephiria sapphire | — |
| /guides/weapons-guide | 510 | 7 | 1.37% | 29.6 | 0.79% | 1.74 | sephiria sapphire | — |
| /guides/controls-settings-guide | 468 | 2 | 0.43% | 7.0 | 1.31% | 0.33 | i’m playing on controller | 改 title/description |
| /guides/endgame-guide | 458 | 16 | 3.49% | 15.0 | 1.71% | 2.05 | 세피리아 무한모드 | — |
| /guides/greatsword-build-guide | 421 | 8 | 1.90% | 11.8 | 1.71% | 1.11 | sephiria greatsword build | — |
| /guides/chapter-6-final-boss-guide | 410 | 7 | 1.71% | 11.8 | 1.71% | 1.00 | sephiria chapter 6 | — |
| /guides/talents-guide | 366 | 8 | 2.19% | 11.4 | 1.71% | 1.28 | sephiria talent points | — |
| /guides/artifacts-guide | 346 | 1 | 0.29% | 14.8 | 1.71% | 0.17 | sephiria bond artifacts | 改 title/description |
| /guides/sword-shield-build-guide | 292 | 8 | 2.74% | 11.4 | 1.71% | 1.60 | sephiria dash build | — |
| /guides/multiplayer-connection-fix-guide | 291 | 3 | 1.03% | 8.9 | 1.31% | 0.79 | sephiria online fix | — |
| /guides/inventory-side-bag-guide | 271 | 1 | 0.37% | 9.9 | 1.31% | 0.28 | 세피리아 가방 정리 모드 | 改 title/description |
| /guides/katana-build-guide | 228 | 3 | 1.32% | 11.6 | 1.71% | 0.77 | sephiria katana build | — |
| /guides/coop-guide | 210 | 2 | 0.95% | 15.4 | 1.71% | 0.56 | sephiria coop | — |
| /guides/mods-workshop-guide | 153 | 2 | 1.31% | 4.2 | 1.31% | 1.00 | compass of breakthrough sephiria | — |
| /guides/beginner-guide | 127 | 1 | 0.79% | 32.6 | 0.79% | 1.00 | sephiria wiki | — |
| /guides/solo-guide | 108 | 3 | 2.78% | 27.3 | 0.79% | 3.53 | climbing the tower alone | — |
| /guides/artifact-evolution-guide | 107 | 4 | 3.74% | 6.3 | 1.31% | 2.86 | resonance stone sephiria | — |
| /faq | 104 | 0 | 0.00% | 25.9 | 0.79% | 0.00 | sephiria | 改 title/description |

