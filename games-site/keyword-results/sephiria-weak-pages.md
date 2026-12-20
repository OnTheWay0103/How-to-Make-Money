# Sephiria Wiki（sephiriawiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-22 → 2026-12-19（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides | 1759 | 7 | 0.40% | 26.0 | 0.63% | 0.63 | sephiria trainer | — |
| / | 1683 | 13 | 0.77% | 24.4 | 0.63% | 1.23 | sephiria | — |
| /guides/chapter-guide | 1267 | 17 | 1.34% | 13.3 | 1.76% | 0.76 | sephiria enjoy the peace | — |
| /guides/hard-mode-guide | 1133 | 42 | 3.71% | 7.2 | 1.85% | 2.00 | sephiria hard mode | — |
| /guides/costume-stats-and-character-unlocks-guide | 1005 | 12 | 1.19% | 11.2 | 1.76% | 0.68 | sephiria costumes | — |
| /guides/inscriptions-guide | 890 | 3 | 0.34% | 9.0 | 1.85% | 0.18 | inscription wiki | 改 title/description |
| /guides/staff-build-guide | 877 | 13 | 1.48% | 13.9 | 1.76% | 0.84 | sephiria staff | — |
| /guides/patch-1-0-31-build-changes-guide | 863 | 3 | 0.35% | 22.3 | 0.63% | 0.55 | sephiria chaos damage | — |
| /tier-list | 805 | 10 | 1.24% | 24.4 | 0.63% | 1.98 | sephiria weapon tier list | — |
| /guides/crossbow-build-guide | 745 | 14 | 1.88% | 11.8 | 1.76% | 1.07 | sephiria crossbow builds | — |
| /guides/weapons-guide | 744 | 10 | 1.34% | 26.8 | 0.63% | 2.14 | sephiria wiki weapons | — |
| /guides/boss-guide | 647 | 13 | 2.01% | 9.5 | 1.85% | 1.09 | sephiria fight | — |
| /guides/farming-guide | 605 | 16 | 2.64% | 14.5 | 1.76% | 1.51 | sephiria sapphire | — |
| /guides/faq-content | 486 | 0 | 0.00% | 11.4 | 1.76% | 0.00 | sephiria demo vs full game | 改 title/description |
| /guides/endgame-guide | 472 | 18 | 3.81% | 17.4 | 1.76% | 2.17 | 세피리아 무한모드 | — |
| /guides/controls-settings-guide | 447 | 3 | 0.67% | 7.7 | 1.85% | 0.36 | i’m playing on controller | 改 title/description |
| /guides/greatsword-build-guide | 435 | 10 | 2.30% | 12.6 | 1.76% | 1.31 | sephiria greatsword | — |
| /guides/talents-guide | 409 | 11 | 2.69% | 12.0 | 1.76% | 1.53 | sephiria talent points | — |
| /guides/chapter-6-final-boss-guide | 402 | 9 | 2.24% | 12.8 | 1.76% | 1.27 | sephiria final boss | — |
| /guides/multiplayer-connection-fix-guide | 382 | 7 | 1.83% | 8.5 | 1.85% | 0.99 | sephiria online fix | — |
| /guides/artifacts-guide | 367 | 0 | 0.00% | 15.5 | 1.76% | 0.00 | sephiria bond artifacts | 改 title/description |
| /guides/full-release-guide | 332 | 2 | 0.60% | 21.1 | 0.63% | 0.96 | sephiria release date | — |
| /guides/sword-shield-build-guide | 307 | 6 | 1.95% | 12.3 | 1.76% | 1.11 | sephiria dash build | — |
| /guides/inventory-side-bag-guide | 272 | 3 | 1.10% | 11.5 | 1.76% | 0.63 | sephiria 1.0.33 | — |
| /guides/coop-guide | 261 | 2 | 0.77% | 16.0 | 1.76% | 0.44 | sephiria coop | 改 title/description |
| /guides/mystic-pot-guide | 235 | 4 | 1.70% | 13.7 | 1.76% | 0.97 | mystic pot | — |
| /guides/katana-build-guide | 221 | 4 | 1.81% | 14.1 | 1.76% | 1.03 | sephiria katana build | — |
| /guides/beginner-guide | 159 | 1 | 0.63% | 33.7 | 0.63% | 1.00 | sephiria wiki | — |
| /faq | 135 | 0 | 0.00% | 26.9 | 0.63% | 0.00 | sephiria | 改 title/description |
| /guides/artifact-evolution-guide | 130 | 6 | 4.62% | 7.4 | 1.85% | 2.49 | resonance stone sephiria | — |
| /guides/solo-guide | 121 | 4 | 3.31% | 28.0 | 0.63% | 5.26 | climbing the tower alone | — |
| /guides/save-file-guide | 108 | 2 | 1.85% | 5.2 | 1.85% | 1.00 | sephiria save file location | — |

