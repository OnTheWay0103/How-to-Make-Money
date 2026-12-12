# Sephiria Wiki（sephiriawiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-14 → 2026-12-11（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/builds-guide | 6025 | 106 | 1.76% | 10.0 | 1.76% | 1.00 | sephiria builds | — |
| / | 1694 | 15 | 0.89% | 23.4 | 0.69% | 1.28 | sephiria | — |
| /guides | 1602 | 7 | 0.44% | 27.1 | 0.69% | 0.63 | sephiria luck | — |
| /guides/chapter-guide | 1296 | 19 | 1.47% | 12.8 | 1.58% | 0.93 | sephiria enjoy the peace | — |
| /guides/hard-mode-guide | 1159 | 39 | 3.36% | 7.0 | 1.76% | 1.91 | sephiria hard mode | — |
| /guides/costume-stats-and-character-unlocks-guide | 928 | 11 | 1.19% | 11.6 | 1.58% | 0.75 | sephiria costumes | — |
| /guides/inscriptions-guide | 872 | 3 | 0.34% | 9.1 | 1.76% | 0.20 | inscription wiki | 改 title/description |
| /guides/staff-build-guide | 868 | 11 | 1.27% | 13.6 | 1.58% | 0.80 | sephiria staff | — |
| /guides/patch-1-0-31-build-changes-guide | 826 | 5 | 0.61% | 22.6 | 0.69% | 0.87 | sephiria chaos damage | — |
| /guides/crossbow-build-guide | 765 | 13 | 1.70% | 11.5 | 1.58% | 1.07 | sephiria crossbow builds | — |
| /tier-list | 752 | 17 | 2.26% | 25.0 | 0.69% | 3.26 | sephiria weapon tier list | — |
| /guides/boss-guide | 656 | 14 | 2.13% | 9.3 | 1.76% | 1.21 | sephiria fight | — |
| /guides/weapons-guide | 622 | 9 | 1.45% | 30.5 | 0.69% | 2.08 | sephiria sapphire | — |
| /guides/farming-guide | 604 | 12 | 1.99% | 14.5 | 1.58% | 1.26 | sephiria sapphire | — |
| /guides/controls-settings-guide | 486 | 2 | 0.41% | 7.5 | 1.76% | 0.23 | i’m playing on controller | 改 title/description |
| /guides/endgame-guide | 472 | 18 | 3.81% | 17.1 | 1.58% | 2.41 | 세피리아 무한모드 | — |
| /guides/faq-content | 467 | 0 | 0.00% | 11.2 | 1.58% | 0.00 | sephiria how long to beat | 改 title/description |
| /guides/greatsword-build-guide | 445 | 8 | 1.80% | 12.3 | 1.58% | 1.14 | sephiria greatsword build | — |
| /guides/chapter-6-final-boss-guide | 409 | 10 | 2.44% | 12.6 | 1.58% | 1.54 | sephiria final boss | — |
| /guides/talents-guide | 397 | 8 | 2.02% | 12.1 | 1.58% | 1.27 | sephiria talent points | — |
| /guides/artifacts-guide | 390 | 1 | 0.26% | 15.7 | 1.58% | 0.16 | sephiria bond artifacts | 改 title/description |
| /guides/multiplayer-connection-fix-guide | 327 | 3 | 0.92% | 8.9 | 1.76% | 0.52 | sephiria online fix | — |
| /guides/sword-shield-build-guide | 314 | 9 | 2.87% | 11.9 | 1.58% | 1.81 | sephiria dash build | — |
| /guides/full-release-guide | 304 | 1 | 0.33% | 22.7 | 0.69% | 0.47 | sephiria release date | 改 title/description |
| /guides/inventory-side-bag-guide | 279 | 2 | 0.72% | 11.1 | 1.58% | 0.45 | 세피리아 가방 정리 모드 | 改 title/description |
| /guides/mystic-pot-guide | 251 | 6 | 2.39% | 12.1 | 1.58% | 1.51 | sephiria mystic | — |
| /guides/katana-build-guide | 243 | 3 | 1.23% | 13.3 | 1.58% | 0.78 | sephiria katana build | — |
| /guides/coop-guide | 239 | 2 | 0.84% | 16.6 | 1.58% | 0.53 | sephiria coop | — |
| /guides/beginner-guide | 144 | 1 | 0.69% | 34.9 | 0.69% | 1.00 | sephiria wiki | — |
| /faq | 124 | 0 | 0.00% | 28.0 | 0.69% | 0.00 | sephiria | 改 title/description |
| /guides/artifact-evolution-guide | 120 | 5 | 4.17% | 7.3 | 1.76% | 2.37 | resonance stone sephiria | — |
| /guides/solo-guide | 117 | 4 | 3.42% | 29.0 | 0.69% | 4.92 | climbing the tower alone | — |

