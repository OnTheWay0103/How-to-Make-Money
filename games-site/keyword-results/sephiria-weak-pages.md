# Sephiria Wiki（sephiriawiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-11 → 2026-12-08（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/builds-guide | 5444 | 107 | 1.97% | 8.1 | 1.87% | 1.05 | sephiria builds | — |
| / | 1435 | 12 | 0.84% | 16.5 | 0.87% | 0.96 | sephiria | — |
| /guides/chapter-guide | 1153 | 19 | 1.65% | 9.1 | 1.87% | 0.88 | sephiria chapters | — |
| /guides/hard-mode-guide | 1102 | 38 | 3.45% | 4.9 | 1.87% | 1.85 | sephiria hard mode | — |
| /guides | 1004 | 5 | 0.50% | 19.5 | 0.87% | 0.57 | sephiria trainer | — |
| /guides/costume-stats-and-character-unlocks-guide | 756 | 12 | 1.59% | 8.9 | 1.87% | 0.85 | sephiria costumes | — |
| /guides/inscriptions-guide | 747 | 4 | 0.54% | 8.3 | 1.87% | 0.29 | inscription wiki | 改 title/description |
| /guides/staff-build-guide | 729 | 13 | 1.78% | 10.0 | 1.87% | 0.96 | staff sephiria | — |
| /guides/crossbow-build-guide | 673 | 14 | 2.08% | 8.4 | 1.87% | 1.11 | sephiria crossbow builds | — |
| /guides/patch-1-0-31-build-changes-guide | 657 | 6 | 0.91% | 15.5 | 0.87% | 1.04 | sephiria chaos damage | — |
| /guides/boss-guide | 578 | 12 | 2.08% | 7.7 | 1.87% | 1.11 | sephiria fight | — |
| /tier-list | 563 | 21 | 3.73% | 16.5 | 0.87% | 4.26 | sephiria weapon tier list | — |
| /guides/farming-guide | 524 | 12 | 2.29% | 9.4 | 1.87% | 1.23 | sephiria sapphire | — |
| /guides/controls-settings-guide | 443 | 3 | 0.68% | 5.8 | 1.87% | 0.36 | i’m playing on controller | 改 title/description |
| /guides/faq-content | 438 | 0 | 0.00% | 9.2 | 1.87% | 0.00 | sephiria how long to beat | 改 title/description |
| /guides/endgame-guide | 411 | 16 | 3.89% | 11.6 | 0.87% | 4.45 | 세피리아 무한모드 | — |
| /guides/weapons-guide | 381 | 7 | 1.84% | 23.4 | — | — | sephiria sapphire | 样本不足 |
| /guides/chapter-6-final-boss-guide | 375 | 7 | 1.87% | 9.1 | 1.87% | 1.00 | sephiria chapter 6 | — |
| /guides/talents-guide | 323 | 8 | 2.48% | 8.6 | 1.87% | 1.33 | sephiria talent points | — |
| /guides/artifacts-guide | 301 | 1 | 0.33% | 12.2 | 0.87% | 0.38 | bond artifacts sephiria | 改 title/description |
| /guides/sword-shield-build-guide | 269 | 8 | 2.97% | 8.6 | 1.87% | 1.59 | sephiria dash build | — |
| /guides/multiplayer-connection-fix-guide | 263 | 3 | 1.14% | 6.9 | 1.87% | 0.61 | sephiria online fix | — |
| /guides/inventory-side-bag-guide | 257 | 1 | 0.39% | 7.8 | 1.87% | 0.21 | 세피리아 가방 정리 모드 | 改 title/description |
| /guides/full-release-guide | 237 | 0 | 0.00% | 14.8 | 0.87% | 0.00 | sephiria updates | 改 title/description |
| /guides/katana-build-guide | 210 | 3 | 1.43% | 9.2 | 1.87% | 0.77 | sephiria katana build | — |
| /guides/mystic-pot-guide | 199 | 7 | 3.52% | 7.8 | 1.87% | 1.88 | mystic pot | — |
| /guides/coop-guide | 180 | 2 | 1.11% | 11.3 | 0.87% | 1.27 | sephiria coop | — |
| /guides/artifact-evolution-guide | 111 | 5 | 4.50% | 5.9 | 1.87% | 2.41 | resonance stone sephiria | — |

