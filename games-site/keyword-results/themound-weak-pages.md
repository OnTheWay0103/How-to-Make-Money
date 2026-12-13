# The Mound Wiki（themoundwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-15 → 2026-12-12（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/beginner-guide | 4294 | 21 | 0.49% | 6.1 | 1.33% | 0.37 | the mound tips and tricks | 改 title/description |
| /guides/enemy-bestiary | 3506 | 142 | 4.05% | 5.8 | 1.33% | 3.04 | the mound omen of cthulhu creatures | — |
| /guides/maps-locations-guide | 2524 | 69 | 2.73% | 6.9 | 1.33% | 2.05 | the mound omen of cthulhu map | — |
| /guides/ending-guide | 2011 | 21 | 1.04% | 4.6 | 1.33% | 0.78 | the mound ending | — |
| /guides/coop-strategy-guide | 1961 | 7 | 0.36% | 6.3 | 1.33% | 0.27 | is the mound split screen | 改 title/description |
| /guides/solo-guide | 1727 | 14 | 0.81% | 5.6 | 1.33% | 0.61 | can you play the mound omen of cthulhu solo | — |
| /guides/weapons-guide | 1660 | 30 | 1.81% | 5.7 | 1.33% | 1.35 | the mound weapons | — |
| / | 1536 | 18 | 1.17% | 9.5 | 1.33% | 0.88 | the mound | — |
| /guides/money-guide | 1494 | 6 | 0.40% | 6.2 | 1.33% | 0.30 | basic tier | 改 title/description |
| /guides | 1421 | 23 | 1.62% | 7.8 | 1.33% | 1.21 | the mound wiki | — |
| /guides/contracts-guide | 1051 | 16 | 1.52% | 6.2 | 1.33% | 1.14 | the mound portal mission | — |
| /guides/progression-system-guide | 1018 | 14 | 1.38% | 5.3 | 1.33% | 1.03 | the mound roadmap | — |
| /guides/characters-classes | 997 | 30 | 3.01% | 5.4 | 1.33% | 2.26 | the mound characters | — |
| /guides/controls-settings-guide | 732 | 11 | 1.50% | 4.8 | 1.33% | 1.13 | pc | — |
| /guides/combat-survival-guide | 666 | 10 | 1.50% | 6.5 | 1.33% | 1.13 | backstabbing | — |
| /guides/sanity-guide | 646 | 5 | 0.77% | 8.0 | 1.33% | 0.58 | ammonia salts the mound game | — |
| /guides/patron-saints-guide | 635 | 14 | 2.20% | 4.8 | 1.33% | 1.65 | the mound patron saint | — |
| /guides/motion-sickness-camera-fix-guide | 535 | 3 | 0.56% | 6.6 | 1.33% | 0.42 | camera bob meaning | 改 title/description |
| /faq | 421 | 0 | 0.00% | 10.0 | 1.33% | 0.00 | the mound | 改 title/description |
| /guides/trophy-achievement-guide | 389 | 26 | 6.68% | 5.8 | 1.33% | 5.01 | the mound trophy guide | — |
| /guides/extraction-guide | 356 | 2 | 0.56% | 6.1 | 1.33% | 0.42 | mehr tipps bitte | 改 title/description |
| /guides/boss-weakness-drops-chart | 275 | 4 | 1.45% | 9.1 | 1.33% | 1.09 | are there bosses | — |
| /guides/stealth-guide | 258 | 6 | 2.33% | 6.0 | 1.33% | 1.74 | backstabbing | — |
| /tier-list | 232 | 3 | 1.29% | 7.6 | 1.33% | 0.97 | the mound wiki | — |
| /guides/nightmare-mode | 224 | 1 | 0.45% | 7.3 | 1.33% | 0.33 | mound prairie | 改 title/description |
| /about | 102 | 1 | 0.98% | 9.6 | 1.33% | 0.73 | mound | — |

