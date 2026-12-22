# Sephiria Wiki（sephiriawiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-24 → 2026-12-21（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides | 1822 | 9 | 0.49% | 25.3 | 0.68% | 0.72 | sephiria trainer | — |
| / | 1677 | 12 | 0.72% | 24.7 | 0.68% | 1.05 | sephiria | — |
| /guides/hard-mode-guide | 1128 | 40 | 3.55% | 7.2 | 1.88% | 1.89 | sephiria hard mode | — |
| /guides/chapter-guide | 1123 | 15 | 1.34% | 14.3 | 1.76% | 0.76 | sephiria enjoy the peace | — |
| /guides/patch-1-0-31-build-changes-guide | 848 | 4 | 0.47% | 22.5 | 0.68% | 0.69 | sephiria true damage | — |
| /guides/staff-build-guide | 841 | 13 | 1.55% | 14.0 | 1.76% | 0.88 | sephiria staff | — |
| /guides/weapons-guide | 836 | 10 | 1.20% | 24.5 | 0.68% | 1.75 | sephiria wiki weapons | — |
| /tier-list | 832 | 8 | 0.96% | 23.7 | 0.68% | 1.41 | sephiria best builds | — |
| /guides/crossbow-build-guide | 737 | 13 | 1.76% | 12.0 | 1.76% | 1.00 | sephiria crossbow builds | — |
| /guides/inscriptions-guide | 706 | 2 | 0.28% | 9.3 | 1.88% | 0.15 | inscription wiki | 改 title/description |
| /guides/boss-guide | 693 | 13 | 1.88% | 9.3 | 1.88% | 1.00 | sephiria fight | — |
| /guides/farming-guide | 608 | 14 | 2.30% | 14.6 | 1.76% | 1.31 | sephiria sapphire | — |
| /guides/faq-content | 511 | 0 | 0.00% | 11.2 | 1.76% | 0.00 | sephiria demo vs full game | 改 title/description |
| /guides/endgame-guide | 487 | 15 | 3.08% | 17.0 | 1.76% | 1.75 | sephiria how long to beat | — |
| /guides/controls-settings-guide | 485 | 3 | 0.62% | 7.3 | 1.88% | 0.33 | keyboard and mouse | 改 title/description |
| /guides/greatsword-build-guide | 434 | 9 | 2.07% | 12.7 | 1.76% | 1.18 | sephiria greatsword | — |
| /guides/chapter-6-final-boss-guide | 415 | 8 | 1.93% | 12.8 | 1.76% | 1.09 | sephiria final boss | — |
| /guides/talents-guide | 413 | 9 | 2.18% | 12.2 | 1.76% | 1.24 | sephiria talent tree | — |
| /guides/multiplayer-connection-fix-guide | 399 | 7 | 1.75% | 8.3 | 1.88% | 0.94 | sephiria online fix | — |
| /guides/artifacts-guide | 378 | 0 | 0.00% | 15.2 | 1.76% | 0.00 | sephiria bond artifacts | 改 title/description |
| /guides/coop-guide | 333 | 1 | 0.30% | 14.2 | 1.76% | 0.17 | sephiria coop | 改 title/description |
| /guides/sword-shield-build-guide | 309 | 6 | 1.94% | 12.2 | 1.76% | 1.10 | sephiria sword and shield build | — |
| /guides/inventory-side-bag-guide | 266 | 3 | 1.13% | 11.7 | 1.76% | 0.64 | sephiria 1.0.33 | — |
| /guides/mystic-pot-guide | 240 | 3 | 1.25% | 13.6 | 1.76% | 0.71 | sephiria mystic | — |
| /guides/katana-build-guide | 211 | 4 | 1.90% | 14.5 | 1.76% | 1.07 | sephiria katana build | — |
| /guides/artifact-evolution-guide | 166 | 7 | 4.22% | 7.3 | 1.88% | 2.25 | resonance stone sephiria | — |
| /guides/beginner-guide | 154 | 1 | 0.65% | 34.2 | 0.68% | 0.95 | sephiria wiki | — |
| /guides/save-file-guide | 149 | 3 | 2.01% | 5.0 | 1.88% | 1.07 | sephiria save file location | — |
| /faq | 139 | 0 | 0.00% | 26.0 | 0.68% | 0.00 | sephiria | 改 title/description |
| /guides/solo-guide | 126 | 4 | 3.17% | 27.0 | 0.68% | 4.65 | tactical manual sephiria | — |

