# Sephiria Wiki（sephiriawiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-14 → 2026-12-11（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| / | 1693 | 14 | 0.83% | 23.4 | 0.73% | 1.14 | sephiria | — |
| /guides | 1571 | 7 | 0.45% | 27.3 | 0.73% | 0.61 | sephiria trainer | — |
| /guides/chapter-guide | 1288 | 19 | 1.48% | 12.8 | 1.59% | 0.93 | sephiria enjoy the peace | — |
| /guides/hard-mode-guide | 1179 | 38 | 3.22% | 7.0 | 0.99% | 3.26 | sephiria hard mode | — |
| /guides/costume-stats-and-character-unlocks-guide | 916 | 12 | 1.31% | 11.6 | 1.59% | 0.82 | sephiria costumes | — |
| /guides/staff-build-guide | 853 | 11 | 1.29% | 13.5 | 1.59% | 0.81 | sephiria staff | — |
| /guides/inscriptions-guide | 852 | 3 | 0.35% | 9.1 | 0.99% | 0.36 | inscription wiki | 改 title/description |
| /guides/patch-1-0-31-build-changes-guide | 824 | 6 | 0.73% | 22.6 | 0.73% | 1.00 | sephiria chaos damage | — |
| /guides/crossbow-build-guide | 760 | 13 | 1.71% | 11.3 | 1.59% | 1.07 | sephiria crossbow builds | — |
| /tier-list | 748 | 21 | 2.81% | 24.9 | 0.73% | 3.86 | sephiria weapon tier list | — |
| /guides/boss-guide | 644 | 14 | 2.17% | 9.4 | 0.99% | 2.20 | sephiria fight | — |
| /guides/weapons-guide | 600 | 8 | 1.33% | 30.5 | 0.73% | 1.83 | sephiria sapphire | — |
| /guides/farming-guide | 598 | 11 | 1.84% | 14.3 | 1.59% | 1.15 | sephiria sapphire | — |
| /guides/controls-settings-guide | 492 | 2 | 0.41% | 7.4 | 0.99% | 0.41 | i’m playing on controller | 改 title/description |
| /guides/endgame-guide | 477 | 16 | 3.35% | 16.7 | 1.59% | 2.11 | 세피리아 무한모드 | — |
| /guides/faq-content | 471 | 0 | 0.00% | 11.1 | 1.59% | 0.00 | sephiria how long to beat | 改 title/description |
| /guides/greatsword-build-guide | 454 | 8 | 1.76% | 12.0 | 1.59% | 1.11 | sephiria greatsword build | — |
| /guides/chapter-6-final-boss-guide | 414 | 9 | 2.17% | 12.4 | 1.59% | 1.36 | sephiria final boss | — |
| /guides/talents-guide | 393 | 8 | 2.04% | 12.2 | 1.59% | 1.28 | sephiria talent points | — |
| /guides/artifacts-guide | 386 | 1 | 0.26% | 15.7 | 1.59% | 0.16 | sephiria bond artifacts | 改 title/description |
| /guides/multiplayer-connection-fix-guide | 322 | 3 | 0.93% | 9.1 | 0.99% | 0.94 | sephiria online fix | — |
| /guides/sword-shield-build-guide | 310 | 9 | 2.90% | 11.9 | 1.59% | 1.82 | sephiria dash build | — |
| /guides/full-release-guide | 299 | 0 | 0.00% | 22.1 | 0.73% | 0.00 | sephiria release date | 改 title/description |
| /guides/inventory-side-bag-guide | 282 | 2 | 0.71% | 11.0 | 1.59% | 0.45 | 세피리아 가방 정리 모드 | 改 title/description |
| /guides/mystic-pot-guide | 247 | 7 | 2.83% | 12.2 | 1.59% | 1.78 | sephiria mystic | — |
| /guides/katana-build-guide | 241 | 3 | 1.24% | 13.3 | 1.59% | 0.78 | sephiria katana build | — |
| /guides/coop-guide | 237 | 2 | 0.84% | 16.7 | 1.59% | 0.53 | sephiria coop | — |
| /guides/beginner-guide | 141 | 1 | 0.71% | 35.2 | 0.73% | 0.97 | sephiria wiki | — |
| /faq | 121 | 0 | 0.00% | 28.0 | 0.73% | 0.00 | sephiria | 改 title/description |
| /guides/artifact-evolution-guide | 120 | 5 | 4.17% | 7.3 | 0.99% | 4.21 | resonance stone sephiria | — |
| /guides/solo-guide | 117 | 4 | 3.42% | 29.1 | 0.73% | 4.70 | climbing the tower alone | — |
| /guides/save-file-guide | 101 | 1 | 0.99% | 5.3 | 0.99% | 1.00 | sepheria | — |

