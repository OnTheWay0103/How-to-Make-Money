# Sephiria Wiki（sephiriawiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-02 → 2026-12-29（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides | 1721 | 10 | 0.58% | 25.5 | 0.56% | 1.03 | sephiria wiki | — |
| / | 1553 | 12 | 0.77% | 25.0 | 0.56% | 1.37 | sephiria | — |
| /guides/hard-mode-guide | 1319 | 43 | 3.26% | 6.4 | 1.49% | 2.19 | sephiria hard mode | — |
| /guides/weapons-guide | 1092 | 9 | 0.82% | 18.8 | 1.44% | 0.57 | sephiria wiki weapons | — |
| /guides/staff-build-guide | 976 | 16 | 1.64% | 12.5 | 1.44% | 1.14 | sephiria staff | — |
| /guides/boss-guide | 796 | 14 | 1.76% | 8.6 | 1.49% | 1.18 | sephiria fight | — |
| /guides/patch-1-0-31-build-changes-guide | 786 | 2 | 0.25% | 22.3 | 0.56% | 0.45 | sephiria true damage | 改 title/description |
| /guides/chapter-guide | 781 | 10 | 1.28% | 17.3 | 1.44% | 0.89 | sephiria enjoy the peace | — |
| /guides/farming-guide | 639 | 19 | 2.97% | 13.5 | 1.44% | 2.06 | sephiria sapphire | — |
| /guides/controls-settings-guide | 585 | 7 | 1.20% | 6.4 | 1.49% | 0.80 | how to zoom ephyra | — |
| /guides/endgame-guide | 530 | 13 | 2.45% | 15.4 | 1.44% | 1.70 | how long to beat sephiria | — |
| /guides/coop-guide | 497 | 3 | 0.60% | 12.5 | 1.44% | 0.42 | sephiria coop | 改 title/description |
| /guides/artifacts-guide | 477 | 1 | 0.21% | 12.8 | 1.44% | 0.15 | sephiria artifacts | 改 title/description |
| /guides/multiplayer-connection-fix-guide | 438 | 11 | 2.51% | 7.5 | 1.49% | 1.69 | sephiria local coop | — |
| /guides/chapter-6-final-boss-guide | 437 | 7 | 1.60% | 12.1 | 1.44% | 1.11 | sephiria final boss | — |
| /guides/artifact-evolution-guide | 424 | 9 | 2.12% | 7.7 | 1.49% | 1.43 | resonance stone sephiria | — |
| /guides/full-release-guide | 325 | 2 | 0.62% | 19.6 | 1.44% | 0.43 | sephiria release date | 改 title/description |
| /guides/save-file-guide | 313 | 4 | 1.28% | 4.8 | 1.49% | 0.86 | sephiria save file location | — |
| /guides/mystic-pot-guide | 290 | 6 | 2.07% | 11.2 | 1.44% | 1.44 | sephiria mystic | — |
| /guides/inventory-side-bag-guide | 286 | 5 | 1.75% | 11.1 | 1.44% | 1.21 | sephiria 1.0.33 | — |
| /guides/mods-workshop-guide | 269 | 4 | 1.49% | 5.9 | 1.49% | 1.00 | sephiria mods | — |
| /guides/katana-build-guide | 184 | 2 | 1.09% | 15.3 | 1.44% | 0.75 | sephiria katana build | — |
| /guides/beginner-guide | 184 | 1 | 0.54% | 30.2 | 0.56% | 0.97 | sephiria wiki | — |
| /guides/secret-rooms-guide | 139 | 2 | 1.44% | 7.8 | 1.49% | 0.97 | — | — |
| /guides/game-length-guide | 136 | 0 | 0.00% | 8.5 | 1.49% | 0.00 | — | 改 title/description |
| /faq | 127 | 0 | 0.00% | 27.3 | 0.56% | 0.00 | sephiria wiki | 改 title/description |
| /guides/solo-guide | 113 | 4 | 3.54% | 25.9 | 0.56% | 6.30 | tactical manual sephiria | — |

