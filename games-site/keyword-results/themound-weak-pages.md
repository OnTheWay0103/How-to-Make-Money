# The Mound Wiki（themoundwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-13 → 2026-12-10（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/beginner-guide | 3779 | 22 | 0.58% | 6.1 | 1.48% | 0.39 | the mound tips and tricks | 改 title/description |
| /guides/enemy-bestiary | 3490 | 159 | 4.56% | 5.8 | 1.48% | 3.07 | the mound omen of cthulhu creatures | — |
| /guides/maps-locations-guide | 2613 | 64 | 2.45% | 6.9 | 1.48% | 1.65 | the mound map | — |
| /guides/ending-guide | 2023 | 23 | 1.14% | 4.5 | 1.48% | 0.77 | the mound ending | — |
| /guides/coop-strategy-guide | 1890 | 6 | 0.32% | 6.4 | 1.48% | 0.21 | is the mound split screen | 改 title/description |
| /guides/solo-guide | 1756 | 12 | 0.68% | 5.7 | 1.48% | 0.46 | can you play the mound omen of cthulhu solo | 改 title/description |
| /guides/weapons-guide | 1601 | 27 | 1.69% | 5.7 | 1.48% | 1.14 | the mound weapons | — |
| / | 1520 | 22 | 1.45% | 9.5 | 1.48% | 0.98 | the mound | — |
| /guides | 1405 | 25 | 1.78% | 7.7 | 1.48% | 1.20 | the mound wiki | — |
| /guides/money-guide | 1348 | 7 | 0.52% | 6.1 | 1.48% | 0.35 | basic tier | 改 title/description |
| /guides/contracts-guide | 1050 | 18 | 1.71% | 5.9 | 1.48% | 1.16 | the mound portal mission | — |
| /guides/progression-system-guide | 1041 | 16 | 1.54% | 5.1 | 1.48% | 1.04 | the mound roadmap | — |
| /guides/characters-classes | 937 | 30 | 3.20% | 5.2 | 1.48% | 2.16 | the mound characters | — |
| /guides/controls-settings-guide | 731 | 10 | 1.37% | 4.7 | 1.48% | 0.92 | pc | — |
| /guides/combat-survival-guide | 609 | 10 | 1.64% | 6.4 | 1.48% | 1.11 | backstabbing | — |
| /guides/patron-saints-guide | 563 | 12 | 2.13% | 4.9 | 1.48% | 1.44 | the mound patron saint | — |
| /guides/sanity-guide | 562 | 4 | 0.71% | 8.3 | 1.48% | 0.48 | ammonia salts the mound game | 改 title/description |
| /guides/motion-sickness-camera-fix-guide | 536 | 3 | 0.56% | 6.4 | 1.48% | 0.38 | camera bob meaning | 改 title/description |
| /guides/trophy-achievement-guide | 380 | 25 | 6.58% | 5.8 | 1.48% | 4.43 | the mound trophy guide | — |
| /guides/extraction-guide | 358 | 2 | 0.56% | 6.0 | 1.48% | 0.38 | mehr tipps bitte | 改 title/description |
| /guides/boss-weakness-drops-chart | 263 | 4 | 1.52% | 8.5 | 1.48% | 1.02 | are there bosses | — |
| /guides/stealth-guide | 215 | 6 | 2.79% | 5.9 | 1.48% | 1.88 | backstabbing | — |
| /tier-list | 212 | 3 | 1.42% | 7.6 | 1.48% | 0.95 | the mound wiki | — |
| /guides/nightmare-mode | 157 | 1 | 0.64% | 7.5 | 1.48% | 0.43 | mound prairie | 改 title/description |

