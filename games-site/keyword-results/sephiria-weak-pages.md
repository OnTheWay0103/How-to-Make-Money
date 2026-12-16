# Sephiria Wiki（sephiriawiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-18 → 2026-12-15（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| / | 1712 | 14 | 0.82% | 23.7 | 0.65% | 1.27 | sephiria | — |
| /guides | 1689 | 7 | 0.41% | 26.4 | 0.65% | 0.64 | sephiria luck | — |
| /guides/chapter-guide | 1274 | 16 | 1.26% | 13.1 | 1.60% | 0.79 | sephiria enjoy the peace | — |
| /guides/hard-mode-guide | 1158 | 38 | 3.28% | 7.0 | 1.55% | 2.11 | sephiria hard mode | — |
| /guides/costume-stats-and-character-unlocks-guide | 947 | 10 | 1.06% | 11.4 | 1.60% | 0.66 | sephiria costumes | — |
| /guides/inscriptions-guide | 931 | 3 | 0.32% | 9.2 | 1.55% | 0.21 | inscription wiki | 改 title/description |
| /guides/staff-build-guide | 887 | 12 | 1.35% | 13.5 | 1.60% | 0.85 | sephiria staff | — |
| /guides/patch-1-0-31-build-changes-guide | 848 | 3 | 0.35% | 22.3 | 0.65% | 0.55 | sephiria chaos damage | — |
| /tier-list | 753 | 13 | 1.73% | 25.3 | 0.65% | 2.68 | sephiria weapon tier list | — |
| /guides/crossbow-build-guide | 704 | 13 | 1.85% | 12.1 | 1.60% | 1.15 | sephiria highest dps build | — |
| /guides/weapons-guide | 655 | 10 | 1.53% | 29.5 | 0.65% | 2.37 | sephiria sapphire | — |
| /guides/boss-guide | 647 | 14 | 2.16% | 9.3 | 1.55% | 1.39 | sephiria fight | — |
| /guides/farming-guide | 598 | 14 | 2.34% | 14.8 | 1.60% | 1.46 | sephiria sapphire | — |
| /guides/faq-content | 484 | 0 | 0.00% | 11.2 | 1.60% | 0.00 | sephiria demo vs full game | 改 title/description |
| /guides/endgame-guide | 479 | 18 | 3.76% | 17.2 | 1.60% | 2.35 | 세피리아 무한모드 | — |
| /guides/controls-settings-guide | 465 | 2 | 0.43% | 7.5 | 1.55% | 0.28 | i’m playing on controller | 改 title/description |
| /guides/greatsword-build-guide | 416 | 8 | 1.92% | 12.7 | 1.60% | 1.20 | sephiria greatsword | — |
| /guides/chapter-6-final-boss-guide | 410 | 10 | 2.44% | 12.6 | 1.60% | 1.52 | sephiria final boss | — |
| /guides/talents-guide | 399 | 8 | 2.01% | 12.1 | 1.60% | 1.25 | sephiria talent points | — |
| /guides/artifacts-guide | 383 | 1 | 0.26% | 15.5 | 1.60% | 0.16 | sephiria bond artifacts | 改 title/description |
| /guides/multiplayer-connection-fix-guide | 355 | 4 | 1.13% | 8.6 | 1.55% | 0.73 | sephiria online fix | — |
| /guides/full-release-guide | 321 | 1 | 0.31% | 21.8 | 0.65% | 0.48 | sephiria release date | 改 title/description |
| /guides/sword-shield-build-guide | 302 | 7 | 2.32% | 12.1 | 1.60% | 1.45 | sephiria dash build | — |
| /guides/inventory-side-bag-guide | 282 | 3 | 1.06% | 11.2 | 1.60% | 0.67 | 세피리아 가방 정리 모드 | — |
| /guides/coop-guide | 249 | 2 | 0.80% | 16.2 | 1.60% | 0.50 | sephiria coop | — |
| /guides/katana-build-guide | 239 | 3 | 1.26% | 14.1 | 1.60% | 0.78 | sephiria katana build | — |
| /guides/mystic-pot-guide | 234 | 5 | 2.14% | 13.6 | 1.60% | 1.34 | mystic pot | — |
| /guides/beginner-guide | 155 | 1 | 0.65% | 34.3 | 0.65% | 1.00 | sephiria wiki | — |
| /faq | 128 | 0 | 0.00% | 27.9 | 0.65% | 0.00 | sephiria | 改 title/description |
| /guides/artifact-evolution-guide | 127 | 5 | 3.94% | 7.4 | 1.55% | 2.53 | resonance stone sephiria | — |
| /guides/solo-guide | 121 | 4 | 3.31% | 28.1 | 0.65% | 5.12 | climbing the tower alone | — |
| /guides/save-file-guide | 106 | 1 | 0.94% | 5.3 | 1.55% | 0.61 | sepheria | — |
| /guides/game-length-guide | 101 | 2 | 1.98% | 9.8 | 1.55% | 1.27 | — | — |

