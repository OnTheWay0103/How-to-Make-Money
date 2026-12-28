# Sephiria Wiki（sephiriawiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-30 → 2026-12-27（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides | 1813 | 9 | 0.50% | 25.0 | 0.56% | 0.88 | sephiria luck | — |
| / | 1625 | 13 | 0.80% | 24.9 | 0.56% | 1.42 | sephiria | — |
| /guides/hard-mode-guide | 1323 | 42 | 3.17% | 6.7 | 1.44% | 2.21 | sephiria hard mode | — |
| /guides/staff-build-guide | 962 | 15 | 1.56% | 12.7 | 1.68% | 0.93 | sephiria staff | — |
| /tier-list | 952 | 7 | 0.74% | 21.3 | 0.56% | 1.30 | sephiria tier list | — |
| /guides/chapter-guide | 947 | 14 | 1.48% | 15.6 | 1.68% | 0.88 | sephiria enjoy the peace | — |
| /guides/crossbow-build-guide | 862 | 15 | 1.74% | 11.0 | 1.68% | 1.04 | sephiria crossbow builds | — |
| /guides/patch-1-0-31-build-changes-guide | 829 | 3 | 0.36% | 22.0 | 0.56% | 0.64 | sephiria true damage | — |
| /guides/boss-guide | 772 | 16 | 2.07% | 8.5 | 1.44% | 1.44 | sephiria fight | — |
| /guides/farming-guide | 656 | 11 | 1.68% | 13.7 | 1.68% | 1.00 | sephiria sapphire | — |
| /guides/controls-settings-guide | 573 | 7 | 1.22% | 6.7 | 1.44% | 0.85 | how to zoom ephyra | — |
| /guides/inscriptions-guide | 541 | 3 | 0.55% | 10.0 | 1.44% | 0.39 | inscription wiki | 改 title/description |
| /guides/endgame-guide | 527 | 14 | 2.66% | 15.3 | 1.68% | 1.58 | how long to beat sephiria | — |
| /guides/greatsword-build-guide | 495 | 11 | 2.22% | 11.6 | 1.68% | 1.33 | sephiria greatsword | — |
| /guides/artifacts-guide | 459 | 1 | 0.22% | 13.3 | 1.68% | 0.13 | bond artifact sephiria | 改 title/description |
| /guides/coop-guide | 455 | 2 | 0.44% | 12.9 | 1.68% | 0.26 | sephiria coop | 改 title/description |
| /guides/chapter-6-final-boss-guide | 439 | 9 | 2.05% | 12.2 | 1.68% | 1.22 | sephiria final boss | — |
| /guides/multiplayer-connection-fix-guide | 436 | 10 | 2.29% | 7.9 | 1.44% | 1.59 | sephiria online fix | — |
| /guides/artifact-evolution-guide | 359 | 10 | 2.79% | 6.9 | 1.44% | 1.94 | resonance stone sephiria | — |
| /guides/full-release-guide | 337 | 2 | 0.59% | 19.5 | 1.68% | 0.35 | sephiria release date | 改 title/description |
| /guides/inventory-side-bag-guide | 289 | 4 | 1.38% | 11.1 | 1.68% | 0.83 | sephiria 1.0.33 | — |
| /guides/save-file-guide | 284 | 4 | 1.41% | 4.9 | 1.44% | 0.98 | sephiria save file location | — |
| /guides/mystic-pot-guide | 275 | 5 | 1.82% | 12.6 | 1.68% | 1.08 | sephiria mystic | — |
| /guides/katana-build-guide | 205 | 4 | 1.95% | 14.5 | 1.68% | 1.16 | sephiria katana build | — |
| /guides/beginner-guide | 177 | 1 | 0.56% | 30.9 | 0.56% | 1.00 | sephiria wiki | — |
| /guides/mods-workshop-guide | 167 | 1 | 0.60% | 5.6 | 1.44% | 0.42 | compass of breakthrough sephiria | 改 title/description |
| /guides/secret-rooms-guide | 136 | 2 | 1.47% | 7.6 | 1.44% | 1.02 | — | — |
| /faq | 134 | 0 | 0.00% | 26.7 | 0.56% | 0.00 | sephiria wiki | 改 title/description |
| /guides/game-length-guide | 125 | 0 | 0.00% | 8.8 | 1.44% | 0.00 | — | 改 title/description |
| /guides/solo-guide | 120 | 5 | 4.17% | 25.2 | 0.56% | 7.38 | tactical manual sephiria | — |

