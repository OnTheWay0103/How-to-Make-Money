# Sephiria Wiki（sephiriawiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-20 → 2026-12-17（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides | 1730 | 7 | 0.40% | 26.3 | 0.64% | 0.63 | sephiria trainer | — |
| / | 1718 | 14 | 0.81% | 24.1 | 0.64% | 1.27 | sephiria | — |
| /guides/chapter-guide | 1291 | 16 | 1.24% | 13.1 | 1.71% | 0.73 | sephiria enjoy the peace | — |
| /guides/hard-mode-guide | 1140 | 39 | 3.42% | 7.2 | 1.65% | 2.08 | sephiria hard mode | — |
| /guides/costume-stats-and-character-unlocks-guide | 955 | 10 | 1.05% | 11.4 | 1.71% | 0.61 | sephiria costumes | — |
| /guides/inscriptions-guide | 928 | 3 | 0.32% | 9.1 | 1.65% | 0.20 | inscription wiki | 改 title/description |
| /guides/staff-build-guide | 881 | 14 | 1.59% | 13.8 | 1.71% | 0.93 | sephiria staff | — |
| /guides/patch-1-0-31-build-changes-guide | 864 | 3 | 0.35% | 22.3 | 0.64% | 0.54 | sephiria chaos damage | — |
| /tier-list | 760 | 11 | 1.45% | 25.5 | 0.64% | 2.26 | sephiria weapon tier list | — |
| /guides/crossbow-build-guide | 732 | 13 | 1.78% | 12.0 | 1.71% | 1.04 | sephiria crossbow builds | — |
| /guides/weapons-guide | 703 | 10 | 1.42% | 28.5 | 0.64% | 2.22 | sephiria sapphire | — |
| /guides/boss-guide | 639 | 13 | 2.03% | 9.5 | 1.65% | 1.23 | sephiria fight | — |
| /guides/farming-guide | 607 | 14 | 2.31% | 14.6 | 1.71% | 1.35 | sephiria sapphire | — |
| /guides/faq-content | 492 | 0 | 0.00% | 11.3 | 1.71% | 0.00 | sephiria demo vs full game | 改 title/description |
| /guides/endgame-guide | 472 | 17 | 3.60% | 17.5 | 1.71% | 2.11 | 세피리아 무한모드 | — |
| /guides/controls-settings-guide | 459 | 2 | 0.44% | 7.6 | 1.65% | 0.26 | i’m playing on controller | 改 title/description |
| /guides/greatsword-build-guide | 435 | 9 | 2.07% | 12.6 | 1.71% | 1.21 | sephiria greatsword | — |
| /guides/chapter-6-final-boss-guide | 408 | 9 | 2.21% | 12.6 | 1.71% | 1.29 | sephiria final boss | — |
| /guides/talents-guide | 407 | 8 | 1.97% | 12.0 | 1.71% | 1.15 | sephiria talent points | — |
| /guides/multiplayer-connection-fix-guide | 380 | 5 | 1.32% | 8.4 | 1.65% | 0.80 | sephiria online fix | — |
| /guides/artifacts-guide | 372 | 1 | 0.27% | 15.4 | 1.71% | 0.16 | sephiria bond artifacts | 改 title/description |
| /guides/full-release-guide | 328 | 2 | 0.61% | 21.2 | 0.64% | 0.95 | sephiria release date | — |
| /guides/sword-shield-build-guide | 303 | 7 | 2.31% | 12.4 | 1.71% | 1.35 | sephiria dash build | — |
| /guides/inventory-side-bag-guide | 280 | 3 | 1.07% | 11.3 | 1.71% | 0.63 | sephiria 1.0.33 | — |
| /guides/coop-guide | 257 | 2 | 0.78% | 16.2 | 1.71% | 0.46 | sephiria coop | 改 title/description |
| /guides/mystic-pot-guide | 237 | 4 | 1.69% | 13.7 | 1.71% | 0.99 | mystic pot | — |
| /guides/katana-build-guide | 232 | 4 | 1.72% | 13.7 | 1.71% | 1.01 | sephiria katana build | — |
| /guides/beginner-guide | 156 | 1 | 0.64% | 34.2 | 0.64% | 1.00 | sephiria wiki | — |
| /faq | 131 | 0 | 0.00% | 27.4 | 0.64% | 0.00 | sephiria | 改 title/description |
| /guides/artifact-evolution-guide | 127 | 5 | 3.94% | 7.4 | 1.65% | 2.39 | resonance stone sephiria | — |
| /guides/solo-guide | 120 | 4 | 3.33% | 28.2 | 0.64% | 5.20 | climbing the tower alone | — |
| /guides/game-length-guide | 101 | 2 | 1.98% | 9.8 | 1.65% | 1.20 | — | — |
| /guides/save-file-guide | 100 | 1 | 1.00% | 5.5 | 1.65% | 0.61 | sepheria | — |

