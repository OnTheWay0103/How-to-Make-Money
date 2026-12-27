# Sephiria Wiki（sephiriawiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-29 → 2026-12-26（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides | 1782 | 9 | 0.51% | 25.5 | 0.70% | 0.72 | sephiria trainer | — |
| / | 1626 | 13 | 0.80% | 25.0 | 0.70% | 1.14 | sephiria | — |
| /guides/hard-mode-guide | 1257 | 43 | 3.42% | 6.9 | 1.70% | 2.01 | sephiria hard mode | — |
| /guides/chapter-guide | 976 | 15 | 1.54% | 15.4 | 1.76% | 0.87 | sephiria enjoy the peace | — |
| /guides/weapons-guide | 949 | 10 | 1.05% | 21.7 | 0.70% | 1.51 | sephiria wiki weapons | — |
| /tier-list | 878 | 7 | 0.80% | 22.5 | 0.70% | 1.14 | sephiria best builds | — |
| /guides/staff-build-guide | 874 | 12 | 1.37% | 13.5 | 1.76% | 0.78 | sephiria staff | — |
| /guides/patch-1-0-31-build-changes-guide | 818 | 4 | 0.49% | 22.3 | 0.70% | 0.70 | sephiria true damage | — |
| /guides/crossbow-build-guide | 796 | 14 | 1.76% | 11.6 | 1.76% | 1.00 | sephiria crossbow builds | — |
| /guides/boss-guide | 743 | 15 | 2.02% | 8.7 | 1.70% | 1.19 | sephiria fight | — |
| /guides/farming-guide | 627 | 12 | 1.91% | 14.1 | 1.76% | 1.09 | sephiria sapphire | — |
| /guides/inscriptions-guide | 545 | 2 | 0.37% | 9.9 | 1.70% | 0.22 | inscription wiki | 改 title/description |
| /guides/controls-settings-guide | 523 | 6 | 1.15% | 6.9 | 1.70% | 0.67 | how to zoom ephyra | — |
| /guides/endgame-guide | 489 | 15 | 3.07% | 16.3 | 1.76% | 1.74 | sephiria how long to beat | — |
| /guides/talents-guide | 482 | 10 | 2.07% | 11.3 | 1.76% | 1.18 | sephiria talent tree | — |
| /guides/greatsword-build-guide | 443 | 9 | 2.03% | 12.3 | 1.76% | 1.16 | sephiria greatsword | — |
| /guides/artifacts-guide | 424 | 0 | 0.00% | 14.1 | 1.76% | 0.00 | sephiria bond artifacts | 改 title/description |
| /guides/multiplayer-connection-fix-guide | 421 | 9 | 2.14% | 7.9 | 1.70% | 1.26 | sephiria online fix | — |
| /guides/chapter-6-final-boss-guide | 418 | 9 | 2.15% | 12.5 | 1.76% | 1.22 | sephiria final boss | — |
| /guides/coop-guide | 385 | 2 | 0.52% | 13.6 | 1.76% | 0.30 | sephiria coop | 改 title/description |
| /guides/full-release-guide | 335 | 2 | 0.60% | 19.6 | 1.76% | 0.34 | sephiria release date | 改 title/description |
| /guides/sword-shield-build-guide | 322 | 5 | 1.55% | 11.8 | 1.76% | 0.88 | sephiria sword and shield build | — |
| /guides/artifact-evolution-guide | 294 | 6 | 2.04% | 7.2 | 1.70% | 1.20 | resonance stone sephiria | — |
| /guides/inventory-side-bag-guide | 268 | 4 | 1.49% | 11.6 | 1.76% | 0.85 | sephiria 1.0.33 | — |
| /guides/mystic-pot-guide | 266 | 5 | 1.88% | 12.9 | 1.76% | 1.07 | sephiria mystic | — |
| /guides/save-file-guide | 235 | 4 | 1.70% | 4.9 | 1.70% | 1.00 | sephiria save file location | — |
| /guides/katana-build-guide | 201 | 4 | 1.99% | 14.7 | 1.76% | 1.13 | sephiria katana build | — |
| /guides/beginner-guide | 166 | 1 | 0.60% | 32.5 | 0.70% | 0.86 | sephiria wiki | — |
| /faq | 137 | 0 | 0.00% | 26.7 | 0.70% | 0.00 | sephiria wiki | 改 title/description |
| /guides/secret-rooms-guide | 127 | 2 | 1.57% | 7.6 | 1.70% | 0.93 | — | — |
| /guides/solo-guide | 117 | 4 | 3.42% | 25.7 | 0.70% | 4.89 | tactical manual sephiria | — |
| /guides/game-length-guide | 108 | 0 | 0.00% | 9.6 | 1.70% | 0.00 | — | 改 title/description |

