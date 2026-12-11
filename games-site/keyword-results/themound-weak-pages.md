# The Mound Wiki（themoundwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-13 → 2026-12-10（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/beginner-guide | 3937 | 22 | 0.56% | 6.1 | 1.48% | 0.38 | the mound tips and tricks | 改 title/description |
| /guides/enemy-bestiary | 3459 | 154 | 4.45% | 5.8 | 1.48% | 3.01 | the mound omen of cthulhu creatures | — |
| /guides/maps-locations-guide | 2623 | 68 | 2.59% | 6.9 | 1.48% | 1.75 | the mound map | — |
| /guides/ending-guide | 2030 | 23 | 1.13% | 4.5 | 1.48% | 0.77 | the mound ending | — |
| /guides/coop-strategy-guide | 1927 | 6 | 0.31% | 6.3 | 1.48% | 0.21 | is the mound split screen | 改 title/description |
| /guides/solo-guide | 1742 | 14 | 0.80% | 5.7 | 1.48% | 0.54 | can you play the mound omen of cthulhu solo | — |
| /guides/weapons-guide | 1636 | 28 | 1.71% | 5.8 | 1.48% | 1.16 | the mound weapons | — |
| / | 1517 | 20 | 1.32% | 9.5 | 1.48% | 0.89 | the mound | — |
| /guides | 1431 | 25 | 1.75% | 7.7 | 1.48% | 1.18 | the mound wiki | — |
| /guides/money-guide | 1400 | 7 | 0.50% | 6.1 | 1.48% | 0.34 | basic tier | 改 title/description |
| /guides/contracts-guide | 1054 | 18 | 1.71% | 5.9 | 1.48% | 1.16 | co-op | — |
| /guides/progression-system-guide | 1042 | 17 | 1.63% | 5.2 | 1.48% | 1.10 | the mound roadmap | — |
| /guides/characters-classes | 964 | 30 | 3.11% | 5.2 | 1.48% | 2.11 | the mound characters | — |
| /guides/controls-settings-guide | 728 | 10 | 1.37% | 4.8 | 1.48% | 0.93 | pc | — |
| /guides/combat-survival-guide | 632 | 10 | 1.58% | 6.5 | 1.48% | 1.07 | backstabbing | — |
| /guides/patron-saints-guide | 605 | 12 | 1.98% | 4.7 | 1.48% | 1.34 | the mound patron saint | — |
| /guides/sanity-guide | 587 | 4 | 0.68% | 8.3 | 1.48% | 0.46 | ammonia salts the mound game | 改 title/description |
| /guides/motion-sickness-camera-fix-guide | 536 | 3 | 0.56% | 6.4 | 1.48% | 0.38 | camera bob meaning | 改 title/description |
| /guides/trophy-achievement-guide | 390 | 24 | 6.15% | 5.7 | 1.48% | 4.16 | the mound trophy guide | — |
| /guides/extraction-guide | 358 | 2 | 0.56% | 6.1 | 1.48% | 0.38 | mehr tipps bitte | 改 title/description |
| /guides/boss-weakness-drops-chart | 274 | 5 | 1.82% | 8.6 | 1.48% | 1.23 | are there bosses | — |
| /guides/stealth-guide | 229 | 6 | 2.62% | 5.9 | 1.48% | 1.77 | backstabbing | — |
| /tier-list | 227 | 3 | 1.32% | 7.5 | 1.48% | 0.89 | the mound wiki | — |
| /guides/nightmare-mode | 174 | 1 | 0.57% | 7.5 | 1.48% | 0.39 | mound prairie | 改 title/description |

