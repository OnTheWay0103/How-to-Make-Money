# Sephiria Wiki（sephiriawiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-13 → 2026-12-10（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/builds-guide | 5920 | 106 | 1.79% | 10.0 | 0.97% | 1.84 | sephiria builds | — |
| / | 1681 | 13 | 0.77% | 23.3 | 0.74% | 1.05 | sephiria | — |
| /guides | 1538 | 7 | 0.46% | 27.6 | 0.74% | 0.62 | sephiria trainer | — |
| /guides/chapter-guide | 1258 | 19 | 1.51% | 12.9 | 1.60% | 0.94 | sephiria chapters | — |
| /guides/hard-mode-guide | 1183 | 39 | 3.30% | 7.0 | 0.97% | 3.40 | sephiria hard mode | — |
| /guides/costume-stats-and-character-unlocks-guide | 897 | 12 | 1.34% | 11.7 | 1.60% | 0.83 | sephiria costumes | — |
| /guides/staff-build-guide | 852 | 13 | 1.53% | 13.3 | 1.60% | 0.95 | sephiria staff | — |
| /guides/inscriptions-guide | 827 | 3 | 0.36% | 9.1 | 0.97% | 0.37 | inscription wiki | 改 title/description |
| /guides/patch-1-0-31-build-changes-guide | 814 | 6 | 0.74% | 22.7 | 0.74% | 1.00 | sephiria chaos damage | — |
| /guides/crossbow-build-guide | 772 | 13 | 1.68% | 11.3 | 1.60% | 1.05 | sephiria crossbow builds | — |
| /tier-list | 745 | 19 | 2.55% | 24.8 | 0.74% | 3.46 | sephiria weapon tier list | — |
| /guides/boss-guide | 637 | 13 | 2.04% | 9.4 | 0.97% | 2.10 | sephiria fight | — |
| /guides/farming-guide | 599 | 11 | 1.84% | 14.2 | 1.60% | 1.14 | sephiria sapphire | — |
| /guides/weapons-guide | 586 | 8 | 1.37% | 30.7 | 0.74% | 1.85 | sephiria sapphire | — |
| /guides/controls-settings-guide | 484 | 2 | 0.41% | 7.3 | 0.97% | 0.43 | i’m playing on controller | 改 title/description |
| /guides/endgame-guide | 479 | 16 | 3.34% | 16.6 | 1.60% | 2.08 | 세피리아 무한모드 | — |
| /guides/faq-content | 474 | 0 | 0.00% | 11.1 | 1.60% | 0.00 | sephiria how long to beat | 改 title/description |
| /guides/greatsword-build-guide | 461 | 9 | 1.95% | 11.8 | 1.60% | 1.22 | sephiria greatsword build | — |
| /guides/chapter-6-final-boss-guide | 408 | 7 | 1.72% | 12.5 | 1.60% | 1.07 | sephiria final boss | — |
| /guides/talents-guide | 378 | 8 | 2.12% | 12.4 | 1.60% | 1.32 | sephiria talent points | — |
| /guides/artifacts-guide | 370 | 1 | 0.27% | 15.6 | 1.60% | 0.17 | sephiria bond artifacts | 改 title/description |
| /guides/multiplayer-connection-fix-guide | 310 | 3 | 0.97% | 9.2 | 0.97% | 1.00 | sephiria online fix | — |
| /guides/sword-shield-build-guide | 309 | 9 | 2.91% | 11.7 | 1.60% | 1.81 | sephiria dash build | — |
| /guides/full-release-guide | 298 | 0 | 0.00% | 22.2 | 0.74% | 0.00 | sephiria release date | 改 title/description |
| /guides/inventory-side-bag-guide | 275 | 1 | 0.36% | 11.2 | 1.60% | 0.23 | 세피리아 가방 정리 모드 | 改 title/description |
| /guides/mystic-pot-guide | 244 | 8 | 3.28% | 12.1 | 1.60% | 2.04 | sephiria mystic | — |
| /guides/katana-build-guide | 241 | 3 | 1.24% | 12.8 | 1.60% | 0.78 | sephiria katana build | — |
| /guides/coop-guide | 234 | 2 | 0.85% | 16.8 | 1.60% | 0.53 | sephiria coop | — |
| /guides/beginner-guide | 139 | 1 | 0.72% | 35.2 | 0.74% | 0.98 | sephiria wiki | — |
| /faq | 117 | 0 | 0.00% | 28.8 | 0.74% | 0.00 | sephiria | 改 title/description |
| /guides/artifact-evolution-guide | 116 | 5 | 4.31% | 7.5 | 0.97% | 4.44 | resonance stone sephiria | — |
| /guides/solo-guide | 114 | 3 | 2.63% | 29.2 | 0.74% | 3.57 | climbing the tower alone | — |
| /guides/mods-workshop-guide | 108 | 1 | 0.93% | 4.5 | 0.97% | 0.95 | compass of breakthrough sephiria | — |
| /guides/save-file-guide | 103 | 1 | 0.97% | 5.3 | 0.97% | 1.00 | sepheria | — |

