# Sephiria Wiki（sephiriawiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-20 → 2026-12-17（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides | 1741 | 7 | 0.40% | 26.2 | 0.70% | 0.57 | sephiria trainer | — |
| / | 1702 | 13 | 0.76% | 24.2 | 0.70% | 1.09 | sephiria | — |
| /guides/chapter-guide | 1284 | 17 | 1.32% | 13.2 | 1.73% | 0.76 | sephiria enjoy the peace | — |
| /guides/hard-mode-guide | 1142 | 41 | 3.59% | 7.2 | 1.94% | 1.85 | sephiria hard mode | — |
| /guides/costume-stats-and-character-unlocks-guide | 974 | 10 | 1.03% | 11.3 | 1.73% | 0.59 | sephiria costumes | — |
| /guides/inscriptions-guide | 910 | 3 | 0.33% | 9.0 | 1.94% | 0.17 | inscription wiki | 改 title/description |
| /guides/staff-build-guide | 879 | 13 | 1.48% | 13.9 | 1.73% | 0.85 | sephiria staff | — |
| /guides/patch-1-0-31-build-changes-guide | 860 | 3 | 0.35% | 22.3 | 0.70% | 0.50 | sephiria chaos damage | 改 title/description |
| /tier-list | 780 | 10 | 1.28% | 25.0 | 0.70% | 1.83 | sephiria weapon tier list | — |
| /guides/crossbow-build-guide | 729 | 14 | 1.92% | 12.0 | 1.73% | 1.11 | sephiria crossbow builds | — |
| /guides/weapons-guide | 717 | 10 | 1.39% | 27.5 | 0.70% | 1.99 | sephiria wiki weapons | — |
| /guides/boss-guide | 645 | 13 | 2.02% | 9.5 | 1.94% | 1.04 | sephiria fight | — |
| /guides/farming-guide | 609 | 15 | 2.46% | 14.5 | 1.73% | 1.42 | sephiria sapphire | — |
| /guides/faq-content | 482 | 0 | 0.00% | 11.4 | 1.73% | 0.00 | sephiria demo vs full game | 改 title/description |
| /guides/endgame-guide | 475 | 17 | 3.58% | 17.4 | 1.73% | 2.07 | 세피리아 무한모드 | — |
| /guides/controls-settings-guide | 446 | 2 | 0.45% | 7.7 | 1.94% | 0.23 | i’m playing on controller | 改 title/description |
| /guides/greatsword-build-guide | 430 | 9 | 2.09% | 12.7 | 1.73% | 1.21 | sephiria greatsword | — |
| /guides/talents-guide | 409 | 10 | 2.44% | 12.0 | 1.73% | 1.41 | sephiria talent points | — |
| /guides/chapter-6-final-boss-guide | 405 | 9 | 2.22% | 12.7 | 1.73% | 1.28 | sephiria final boss | — |
| /guides/multiplayer-connection-fix-guide | 379 | 5 | 1.32% | 8.6 | 1.94% | 0.68 | sephiria online fix | — |
| /guides/artifacts-guide | 371 | 1 | 0.27% | 15.5 | 1.73% | 0.16 | sephiria bond artifacts | 改 title/description |
| /guides/sword-shield-build-guide | 305 | 6 | 1.97% | 12.3 | 1.73% | 1.14 | sephiria dash build | — |
| /guides/inventory-side-bag-guide | 279 | 3 | 1.08% | 11.3 | 1.73% | 0.62 | sephiria 1.0.33 | — |
| /guides/coop-guide | 257 | 2 | 0.78% | 16.1 | 1.73% | 0.45 | sephiria coop | 改 title/description |
| /guides/mystic-pot-guide | 233 | 4 | 1.72% | 13.8 | 1.73% | 0.99 | mystic pot | — |
| /guides/katana-build-guide | 229 | 4 | 1.75% | 13.7 | 1.73% | 1.01 | sephiria katana build | — |
| /guides/beginner-guide | 157 | 1 | 0.64% | 34.0 | 0.70% | 0.91 | sephiria wiki | — |
| /faq | 133 | 0 | 0.00% | 27.2 | 0.70% | 0.00 | sephiria | 改 title/description |
| /guides/artifact-evolution-guide | 126 | 5 | 3.97% | 7.4 | 1.94% | 2.04 | resonance stone sephiria | — |
| /guides/solo-guide | 120 | 4 | 3.33% | 28.2 | 0.70% | 4.76 | climbing the tower alone | — |
| /guides/save-file-guide | 103 | 2 | 1.94% | 5.4 | 1.94% | 1.00 | sepheria | — |

