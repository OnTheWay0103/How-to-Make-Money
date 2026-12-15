# Sephiria Wiki（sephiriawiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-17 → 2026-12-14（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| / | 1696 | 14 | 0.83% | 23.5 | 0.66% | 1.25 | sephiria | — |
| /guides | 1652 | 7 | 0.42% | 26.7 | 0.66% | 0.64 | sephiria luck | — |
| /guides/chapter-guide | 1252 | 16 | 1.28% | 13.0 | 1.60% | 0.80 | sephiria enjoy the peace | — |
| /guides/hard-mode-guide | 1137 | 36 | 3.17% | 7.1 | 1.15% | 2.75 | sephiria hard mode | — |
| /guides/costume-stats-and-character-unlocks-guide | 939 | 11 | 1.17% | 11.4 | 1.60% | 0.73 | sephiria costumes | — |
| /guides/inscriptions-guide | 910 | 3 | 0.33% | 9.2 | 1.15% | 0.29 | inscription wiki | 改 title/description |
| /guides/staff-build-guide | 875 | 12 | 1.37% | 13.6 | 1.60% | 0.86 | sephiria staff | — |
| /guides/patch-1-0-31-build-changes-guide | 849 | 3 | 0.35% | 22.3 | 0.66% | 0.54 | sephiria chaos damage | — |
| /tier-list | 750 | 14 | 1.87% | 25.3 | 0.66% | 2.84 | sephiria weapon tier list | — |
| /guides/crossbow-build-guide | 710 | 13 | 1.83% | 12.1 | 1.60% | 1.14 | sephiria crossbow builds | — |
| /guides/weapons-guide | 639 | 10 | 1.56% | 30.0 | 0.66% | 2.38 | sephiria sapphire | — |
| /guides/boss-guide | 627 | 14 | 2.23% | 9.5 | 1.15% | 1.94 | sephiria fight | — |
| /guides/farming-guide | 595 | 12 | 2.02% | 14.9 | 1.60% | 1.26 | sephiria sapphire | — |
| /guides/faq-content | 481 | 0 | 0.00% | 11.2 | 1.60% | 0.00 | sephiria demo vs full game | 改 title/description |
| /guides/endgame-guide | 472 | 17 | 3.60% | 17.2 | 1.60% | 2.25 | 세피리아 무한모드 | — |
| /guides/controls-settings-guide | 468 | 2 | 0.43% | 7.4 | 1.15% | 0.37 | i’m playing on controller | 改 title/description |
| /guides/greatsword-build-guide | 420 | 8 | 1.90% | 12.6 | 1.60% | 1.19 | sephiria greatsword build | — |
| /guides/chapter-6-final-boss-guide | 410 | 10 | 2.44% | 12.5 | 1.60% | 1.52 | sephiria final boss | — |
| /guides/talents-guide | 397 | 8 | 2.02% | 12.1 | 1.60% | 1.26 | sephiria talent points | — |
| /guides/artifacts-guide | 383 | 1 | 0.26% | 15.8 | 1.60% | 0.16 | sephiria bond artifacts | 改 title/description |
| /guides/multiplayer-connection-fix-guide | 347 | 4 | 1.15% | 8.7 | 1.15% | 1.00 | sephiria online fix | — |
| /guides/full-release-guide | 323 | 1 | 0.31% | 21.9 | 0.66% | 0.47 | sephiria release date | 改 title/description |
| /guides/sword-shield-build-guide | 295 | 8 | 2.71% | 12.2 | 1.60% | 1.69 | sephiria dash build | — |
| /guides/inventory-side-bag-guide | 272 | 3 | 1.10% | 11.3 | 1.60% | 0.69 | 세피리아 가방 정리 모드 | — |
| /guides/katana-build-guide | 245 | 3 | 1.22% | 13.9 | 1.60% | 0.76 | sephiria katana build | — |
| /guides/coop-guide | 245 | 2 | 0.82% | 16.3 | 1.60% | 0.51 | sephiria coop | — |
| /guides/mystic-pot-guide | 231 | 5 | 2.16% | 12.9 | 1.60% | 1.35 | mystic pot | — |
| /guides/beginner-guide | 152 | 1 | 0.66% | 34.0 | 0.66% | 1.00 | sephiria wiki | — |
| /faq | 128 | 0 | 0.00% | 27.8 | 0.66% | 0.00 | sephiria | 改 title/description |
| /guides/artifact-evolution-guide | 124 | 5 | 4.03% | 7.4 | 1.15% | 3.50 | resonance stone sephiria | — |
| /guides/solo-guide | 121 | 4 | 3.31% | 28.7 | 0.66% | 5.02 | climbing the tower alone | — |
| /guides/save-file-guide | 106 | 1 | 0.94% | 5.3 | 1.15% | 0.82 | sepheria | — |

