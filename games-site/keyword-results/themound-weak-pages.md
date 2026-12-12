# The Mound Wiki（themoundwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-14 → 2026-12-11（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/beginner-guide | 4120 | 22 | 0.53% | 6.1 | 1.41% | 0.38 | the mound tips and tricks | 改 title/description |
| /guides/enemy-bestiary | 3462 | 147 | 4.25% | 5.7 | 1.41% | 3.01 | the mound omen of cthulhu creatures | — |
| /guides/maps-locations-guide | 2571 | 70 | 2.72% | 6.9 | 1.41% | 1.93 | the mound map | — |
| /guides/ending-guide | 1976 | 20 | 1.01% | 4.6 | 1.41% | 0.72 | the mound ending | — |
| /guides/coop-strategy-guide | 1937 | 7 | 0.36% | 6.3 | 1.41% | 0.26 | is the mound split screen | 改 title/description |
| /guides/solo-guide | 1719 | 14 | 0.81% | 5.7 | 1.41% | 0.58 | can you play the mound omen of cthulhu solo | — |
| /guides/weapons-guide | 1641 | 29 | 1.77% | 5.8 | 1.41% | 1.25 | the mound weapons | — |
| / | 1540 | 19 | 1.23% | 9.5 | 1.41% | 0.87 | the mound | — |
| /guides/money-guide | 1446 | 6 | 0.41% | 6.1 | 1.41% | 0.29 | basic tier | 改 title/description |
| /guides | 1414 | 22 | 1.56% | 7.7 | 1.41% | 1.10 | the mound wiki | — |
| /guides/contracts-guide | 1032 | 16 | 1.55% | 6.1 | 1.41% | 1.10 | the mound portal mission | — |
| /guides/progression-system-guide | 1032 | 15 | 1.45% | 5.3 | 1.41% | 1.03 | the mound roadmap | — |
| /guides/characters-classes | 993 | 30 | 3.02% | 5.3 | 1.41% | 2.14 | the mound characters | — |
| /guides/controls-settings-guide | 731 | 10 | 1.37% | 4.8 | 1.41% | 0.97 | pc | — |
| /guides/combat-survival-guide | 650 | 10 | 1.54% | 6.5 | 1.41% | 1.09 | backstabbing | — |
| /guides/patron-saints-guide | 630 | 13 | 2.06% | 4.9 | 1.41% | 1.46 | the mound patron saint | — |
| /guides/sanity-guide | 617 | 5 | 0.81% | 8.3 | 1.41% | 0.57 | ammonia salts the mound game | — |
| /guides/motion-sickness-camera-fix-guide | 544 | 3 | 0.55% | 6.5 | 1.41% | 0.39 | camera bob meaning | 改 title/description |
| /guides/trophy-achievement-guide | 398 | 26 | 6.53% | 5.8 | 1.41% | 4.63 | the mound trophy guide | — |
| /guides/extraction-guide | 357 | 2 | 0.56% | 6.1 | 1.41% | 0.40 | mehr tipps bitte | 改 title/description |
| /guides/boss-weakness-drops-chart | 273 | 5 | 1.83% | 8.7 | 1.41% | 1.30 | are there bosses | — |
| /guides/stealth-guide | 240 | 6 | 2.50% | 5.9 | 1.41% | 1.77 | backstabbing | — |
| /tier-list | 235 | 3 | 1.28% | 7.6 | 1.41% | 0.90 | the mound wiki | — |
| /guides/nightmare-mode | 198 | 1 | 0.51% | 7.4 | 1.41% | 0.36 | mound prairie | 改 title/description |

