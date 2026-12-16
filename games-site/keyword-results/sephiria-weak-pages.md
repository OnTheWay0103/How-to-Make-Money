# Sephiria Wiki（sephiriawiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-18 → 2026-12-15（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides | 1716 | 7 | 0.41% | 26.3 | 0.64% | 0.64 | sephiria trainer | — |
| / | 1715 | 13 | 0.76% | 23.8 | 0.64% | 1.18 | sephiria | — |
| /guides/chapter-guide | 1287 | 17 | 1.32% | 13.1 | 1.75% | 0.75 | sephiria enjoy the peace | — |
| /guides/hard-mode-guide | 1161 | 40 | 3.45% | 7.1 | 1.66% | 2.07 | sephiria hard mode | — |
| /guides/costume-stats-and-character-unlocks-guide | 952 | 10 | 1.05% | 11.4 | 1.75% | 0.60 | sephiria costumes | — |
| /guides/inscriptions-guide | 936 | 3 | 0.32% | 9.1 | 1.66% | 0.19 | inscription wiki | 改 title/description |
| /guides/staff-build-guide | 870 | 12 | 1.38% | 13.7 | 1.75% | 0.79 | sephiria staff | — |
| /guides/patch-1-0-31-build-changes-guide | 861 | 3 | 0.35% | 22.2 | 0.64% | 0.54 | sephiria chaos damage | — |
| /tier-list | 751 | 12 | 1.60% | 25.4 | 0.64% | 2.49 | sephiria weapon tier list | — |
| /guides/crossbow-build-guide | 723 | 13 | 1.80% | 12.0 | 1.75% | 1.03 | sephiria highest dps build | — |
| /guides/weapons-guide | 666 | 10 | 1.50% | 29.1 | 0.64% | 2.34 | sephiria sapphire | — |
| /guides/boss-guide | 645 | 14 | 2.17% | 9.3 | 1.66% | 1.31 | sephiria fight | — |
| /guides/farming-guide | 596 | 14 | 2.35% | 14.8 | 1.75% | 1.34 | sephiria sapphire | — |
| /guides/faq-content | 482 | 0 | 0.00% | 11.2 | 1.75% | 0.00 | sephiria demo vs full game | 改 title/description |
| /guides/endgame-guide | 470 | 17 | 3.62% | 17.7 | 1.75% | 2.06 | 세피리아 무한모드 | — |
| /guides/controls-settings-guide | 467 | 2 | 0.43% | 7.5 | 1.66% | 0.26 | i’m playing on controller | 改 title/description |
| /guides/greatsword-build-guide | 425 | 9 | 2.12% | 12.6 | 1.75% | 1.21 | sephiria greatsword | — |
| /guides/chapter-6-final-boss-guide | 407 | 9 | 2.21% | 12.7 | 1.75% | 1.26 | sephiria final boss | — |
| /guides/talents-guide | 401 | 8 | 2.00% | 12.1 | 1.75% | 1.14 | sephiria talent points | — |
| /guides/artifacts-guide | 382 | 1 | 0.26% | 15.4 | 1.75% | 0.15 | sephiria bond artifacts | 改 title/description |
| /guides/multiplayer-connection-fix-guide | 372 | 5 | 1.34% | 8.5 | 1.66% | 0.81 | sephiria online fix | — |
| /guides/full-release-guide | 322 | 2 | 0.62% | 21.8 | 0.64% | 0.97 | sephiria release date | — |
| /guides/sword-shield-build-guide | 301 | 7 | 2.33% | 12.1 | 1.75% | 1.33 | sephiria dash build | — |
| /guides/inventory-side-bag-guide | 278 | 3 | 1.08% | 11.2 | 1.75% | 0.62 | sephiria 1.0.33 | — |
| /guides/coop-guide | 251 | 2 | 0.80% | 16.3 | 1.75% | 0.45 | sephiria coop | 改 title/description |
| /guides/mystic-pot-guide | 241 | 5 | 2.07% | 13.5 | 1.75% | 1.18 | mystic pot | — |
| /guides/katana-build-guide | 234 | 4 | 1.71% | 13.6 | 1.75% | 0.97 | sephiria katana build | — |
| /guides/beginner-guide | 156 | 1 | 0.64% | 34.1 | 0.64% | 1.00 | sephiria wiki | — |
| /faq | 131 | 0 | 0.00% | 27.4 | 0.64% | 0.00 | sephiria | 改 title/description |
| /guides/artifact-evolution-guide | 126 | 5 | 3.97% | 7.4 | 1.66% | 2.39 | resonance stone sephiria | — |
| /guides/solo-guide | 121 | 4 | 3.31% | 28.1 | 0.64% | 5.16 | climbing the tower alone | — |
| /guides/save-file-guide | 102 | 1 | 0.98% | 5.4 | 1.66% | 0.59 | sepheria | — |
| /guides/game-length-guide | 101 | 2 | 1.98% | 9.7 | 1.66% | 1.19 | — | — |

