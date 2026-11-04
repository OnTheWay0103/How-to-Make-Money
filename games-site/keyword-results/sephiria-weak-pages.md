# Sephiria Wiki（sephiriawiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-10-06 → 2026-11-02（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/builds-guide | 4048 | 63 | 1.56% | 8.5 | 2.01% | 0.78 | sephiria builds | — |
| / | 1844 | 23 | 1.25% | 9.9 | 2.01% | 0.62 | sephiria | — |
| /guides/hard-mode-guide | 1450 | 50 | 3.45% | 4.4 | 2.01% | 1.72 | sephiria hard mode | — |
| /guides/chapter-guide | 1277 | 18 | 1.41% | 6.9 | 2.01% | 0.70 | sephiria chapters | — |
| /guides/staff-build-guide | 1057 | 33 | 3.12% | 6.5 | 2.01% | 1.56 | sephiria staff build | — |
| /guides/crossbow-build-guide | 846 | 22 | 2.60% | 6.7 | 2.01% | 1.30 | sephiria crossbow builds | — |
| /tier-list | 599 | 18 | 3.01% | 8.9 | 2.01% | 1.50 | sephiria tier list | — |
| /guides/faq-content | 580 | 2 | 0.34% | 6.3 | 2.01% | 0.17 | sephiria can you save mid run | 改 title/description |
| /guides/farming-guide | 571 | 18 | 3.15% | 6.7 | 2.01% | 1.57 | sephiria sapphire | — |
| /guides/endgame-guide | 513 | 31 | 6.04% | 5.2 | 2.01% | 3.01 | sephiria end game | — |
| /guides/boss-guide | 434 | 9 | 2.07% | 5.9 | 2.01% | 1.03 | sephiria boss | — |
| /guides/chapter-6-final-boss-guide | 376 | 10 | 2.66% | 5.4 | 2.01% | 1.32 | sephiria final boss | — |
| /guides/talents-guide | 368 | 12 | 3.26% | 7.1 | 2.01% | 1.62 | sephiria skill tree | — |
| /guides/full-release-guide | 329 | 0 | 0.00% | 7.4 | 2.01% | 0.00 | will sephiria get more updates | 改 title/description |
| /guides/sword-shield-build-guide | 321 | 6 | 1.87% | 6.7 | 2.01% | 0.93 | sephiria sword and shield build | — |
| /guides/greatsword-build-guide | 309 | 9 | 2.91% | 7.2 | 2.01% | 1.45 | sephiria greatsword build | — |
| /guides/patch-1-0-31-build-changes-guide | 224 | 0 | 0.00% | 7.8 | 2.01% | 0.00 | rusty tsuba sephiria | 改 title/description |
| /guides/weapons-guide | 214 | 4 | 1.87% | 14.9 | — | — | sephiria weapon upgrades | 样本不足 |
| /guides/coop-guide | 212 | 0 | 0.00% | 8.3 | 2.01% | 0.00 | sephira coop | 改 title/description |
| /guides/mystic-pot-guide | 198 | 18 | 9.09% | 4.3 | 2.01% | 4.53 | sephiria mystic pot | — |
| /guides/save-file-guide | 120 | 0 | 0.00% | 6.1 | 2.01% | 0.00 | — | 改 title/description |
| /guides/artifacts-guide | 120 | 1 | 0.83% | 11.1 | — | — | adaptive artifact drop bonus | 样本不足 |
| /guides/game-length-guide | 117 | 2 | 1.71% | 5.9 | 2.01% | 0.85 | sephiria game length | — |
| /guides/costume-stats-and-character-unlocks-guide | 103 | 2 | 1.94% | 6.7 | 2.01% | 0.97 | sephiria rataka | — |

