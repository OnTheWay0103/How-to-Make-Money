# Sephiria Wiki（sephiriawiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-02 → 2026-12-29（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides | 1730 | 10 | 0.58% | 25.5 | 0.57% | 1.02 | sephiria trainer | — |
| / | 1567 | 13 | 0.83% | 24.9 | 0.57% | 1.46 | sephiria | — |
| /guides/hard-mode-guide | 1292 | 43 | 3.33% | 6.5 | 1.45% | 2.30 | sephiria hard mode | — |
| /guides/weapons-guide | 1045 | 8 | 0.77% | 19.4 | 1.40% | 0.55 | sephiria chaos damage | — |
| /guides/staff-build-guide | 948 | 16 | 1.69% | 12.7 | 1.40% | 1.21 | sephiria staff | — |
| /guides/chapter-guide | 814 | 11 | 1.35% | 16.9 | 1.40% | 0.97 | sephiria enjoy the peace | — |
| /guides/patch-1-0-31-build-changes-guide | 782 | 2 | 0.26% | 22.4 | 0.57% | 0.45 | sephiria true damage | 改 title/description |
| /guides/boss-guide | 777 | 14 | 1.80% | 8.6 | 1.45% | 1.24 | sephiria fight | — |
| /guides/farming-guide | 633 | 17 | 2.69% | 13.8 | 1.40% | 1.92 | sephiria sapphire | — |
| /guides/controls-settings-guide | 576 | 7 | 1.22% | 6.5 | 1.45% | 0.84 | how to zoom ephyra | — |
| /guides/endgame-guide | 519 | 12 | 2.31% | 15.6 | 1.40% | 1.65 | how long to beat sephiria | — |
| /guides/coop-guide | 467 | 3 | 0.64% | 12.8 | 1.40% | 0.46 | sephiria coop | 改 title/description |
| /guides/artifacts-guide | 454 | 1 | 0.22% | 13.1 | 1.40% | 0.16 | bond artifact sephiria | 改 title/description |
| /guides/chapter-6-final-boss-guide | 427 | 8 | 1.87% | 12.1 | 1.40% | 1.34 | sephiria final boss | — |
| /guides/multiplayer-connection-fix-guide | 424 | 11 | 2.59% | 7.7 | 1.45% | 1.79 | sephiria local coop | — |
| /guides/artifact-evolution-guide | 397 | 10 | 2.52% | 7.0 | 1.45% | 1.74 | resonance stone sephiria | — |
| /guides/full-release-guide | 336 | 2 | 0.60% | 19.1 | 1.40% | 0.43 | sephiria release date | 改 title/description |
| /guides/save-file-guide | 298 | 4 | 1.34% | 4.8 | 1.45% | 0.93 | sephiria save file location | — |
| /guides/inventory-side-bag-guide | 277 | 4 | 1.44% | 11.3 | 1.40% | 1.03 | sephiria 1.0.33 | — |
| /guides/mystic-pot-guide | 267 | 5 | 1.87% | 12.3 | 1.40% | 1.34 | sephiria mystic | — |
| /guides/mods-workshop-guide | 223 | 3 | 1.35% | 5.8 | 1.45% | 0.93 | sephiria mods | — |
| /guides/katana-build-guide | 190 | 2 | 1.05% | 15.0 | 1.40% | 0.75 | sephiria katana build | — |
| /guides/beginner-guide | 180 | 1 | 0.56% | 30.4 | 0.57% | 0.98 | sephiria wiki | — |
| /guides/secret-rooms-guide | 138 | 2 | 1.45% | 7.7 | 1.45% | 1.00 | — | — |
| /faq | 130 | 0 | 0.00% | 26.9 | 0.57% | 0.00 | sephiria wiki | 改 title/description |
| /guides/game-length-guide | 129 | 0 | 0.00% | 8.6 | 1.45% | 0.00 | — | 改 title/description |
| /guides/solo-guide | 114 | 5 | 4.39% | 25.9 | 0.57% | 7.74 | tactical manual sephiria | — |

