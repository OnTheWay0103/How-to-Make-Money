# Sephiria Wiki（sephiriawiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-10 → 2026-12-07（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/builds-guide | 5700 | 111 | 1.95% | 8.1 | 1.83% | 1.06 | sephiria builds | — |
| / | 1488 | 12 | 0.81% | 16.2 | 0.85% | 0.95 | sephiria | — |
| /guides/chapter-guide | 1174 | 19 | 1.62% | 9.0 | 1.83% | 0.88 | sephiria chapters | — |
| /guides/hard-mode-guide | 1133 | 38 | 3.35% | 4.9 | 1.83% | 1.83 | sephiria hard mode | — |
| /guides | 1004 | 5 | 0.50% | 19.5 | 0.85% | 0.59 | sephiria trainer | — |
| /guides/costume-stats-and-character-unlocks-guide | 768 | 13 | 1.69% | 8.9 | 1.83% | 0.92 | sephiria costumes | — |
| /guides/staff-build-guide | 767 | 14 | 1.83% | 9.8 | 1.83% | 0.99 | sephiria staff | — |
| /guides/inscriptions-guide | 749 | 4 | 0.53% | 8.3 | 1.83% | 0.29 | inscription wiki | 改 title/description |
| /guides/crossbow-build-guide | 707 | 14 | 1.98% | 8.3 | 1.83% | 1.08 | sephiria crossbow builds | — |
| /guides/patch-1-0-31-build-changes-guide | 670 | 6 | 0.90% | 15.3 | 0.85% | 1.05 | sephiria chaos damage | — |
| /guides/boss-guide | 590 | 12 | 2.03% | 7.7 | 1.83% | 1.11 | sephiria fight | — |
| /tier-list | 576 | 21 | 3.65% | 16.3 | 0.85% | 4.28 | sephiria weapon tier list | — |
| /guides/farming-guide | 536 | 12 | 2.24% | 9.4 | 1.83% | 1.22 | sephiria sapphire | — |
| /guides/controls-settings-guide | 455 | 4 | 0.88% | 5.7 | 1.83% | 0.48 | i’m playing on controller | 改 title/description |
| /guides/faq-content | 453 | 0 | 0.00% | 9.1 | 1.83% | 0.00 | sephiria how long to beat | 改 title/description |
| /guides/endgame-guide | 423 | 16 | 3.78% | 11.4 | 0.85% | 4.44 | 세피리아 무한모드 | — |
| /guides/chapter-6-final-boss-guide | 388 | 7 | 1.80% | 8.9 | 1.83% | 0.98 | sephiria chapter 6 | — |
| /guides/weapons-guide | 387 | 7 | 1.81% | 23.3 | — | — | sephiria sapphire | 样本不足 |
| /guides/talents-guide | 328 | 8 | 2.44% | 8.5 | 1.83% | 1.33 | sephiria talent points | — |
| /guides/artifacts-guide | 303 | 1 | 0.33% | 12.2 | 0.85% | 0.39 | bond artifacts sephiria | 改 title/description |
| /guides/sword-shield-build-guide | 283 | 8 | 2.83% | 8.5 | 1.83% | 1.54 | sephiria dash build | — |
| /guides/multiplayer-connection-fix-guide | 264 | 3 | 1.14% | 6.8 | 1.83% | 0.62 | sephiria online fix | — |
| /guides/inventory-side-bag-guide | 259 | 1 | 0.39% | 7.8 | 1.83% | 0.21 | 세피리아 가방 정리 모드 | 改 title/description |
| /guides/full-release-guide | 243 | 0 | 0.00% | 14.6 | 0.85% | 0.00 | sephiria updates | 改 title/description |
| /guides/katana-build-guide | 218 | 4 | 1.83% | 9.2 | 1.83% | 1.00 | sephiria katana build | — |
| /guides/mystic-pot-guide | 211 | 7 | 3.32% | 7.7 | 1.83% | 1.81 | mystic pot | — |
| /guides/coop-guide | 184 | 2 | 1.09% | 11.3 | 0.85% | 1.28 | sephiria coop | — |
| /guides/artifact-evolution-guide | 123 | 5 | 4.07% | 5.8 | 1.83% | 2.22 | resonance stone sephiria | — |

