# The Mound Wiki（themoundwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-11 → 2026-12-08（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/beginner-guide | 3682 | 23 | 0.62% | 6.1 | 1.53% | 0.41 | the mound tips and tricks | 改 title/description |
| /guides/enemy-bestiary | 3366 | 164 | 4.87% | 5.7 | 1.53% | 3.19 | the mound omen of cthulhu creatures | — |
| /guides/maps-locations-guide | 2633 | 65 | 2.47% | 6.7 | 1.53% | 1.62 | the mound omen of cthulhu map | — |
| /guides/ending-guide | 2002 | 23 | 1.15% | 4.5 | 1.53% | 0.75 | the mound ending | — |
| /guides/coop-strategy-guide | 1855 | 6 | 0.32% | 6.3 | 1.53% | 0.21 | is the mound split screen | 改 title/description |
| /guides/solo-guide | 1824 | 13 | 0.71% | 5.7 | 1.53% | 0.47 | can you play the mound omen of cthulhu solo | 改 title/description |
| /guides/weapons-guide | 1592 | 27 | 1.70% | 5.8 | 1.53% | 1.11 | the mound weapons | — |
| / | 1525 | 22 | 1.44% | 9.3 | 1.53% | 0.94 | the mound | — |
| /guides | 1391 | 26 | 1.87% | 7.6 | 1.53% | 1.22 | the mound wiki | — |
| /guides/money-guide | 1318 | 8 | 0.61% | 6.1 | 1.53% | 0.40 | basic tier | 改 title/description |
| /guides/contracts-guide | 1053 | 19 | 1.80% | 5.9 | 1.53% | 1.18 | the mound portal mission | — |
| /guides/progression-system-guide | 1032 | 17 | 1.65% | 5.0 | 1.53% | 1.08 | the mound roadmap | — |
| /guides/characters-classes | 925 | 29 | 3.14% | 5.2 | 1.53% | 2.05 | the mound characters | — |
| /guides/controls-settings-guide | 740 | 11 | 1.49% | 4.6 | 1.53% | 0.97 | pc | — |
| /guides/combat-survival-guide | 593 | 8 | 1.35% | 6.2 | 1.53% | 0.88 | backstabbing | — |
| /guides/sanity-guide | 542 | 4 | 0.74% | 8.4 | 1.53% | 0.48 | ammonia salts the mound game | 改 title/description |
| /guides/patron-saints-guide | 538 | 12 | 2.23% | 4.8 | 1.53% | 1.46 | the mound patron saint | — |
| /guides/motion-sickness-camera-fix-guide | 523 | 3 | 0.57% | 6.3 | 1.53% | 0.38 | camera bob meaning | 改 title/description |
| /guides/trophy-achievement-guide | 357 | 26 | 7.28% | 6.0 | 1.53% | 4.77 | the mound omen of cthulhu trophy guide | — |
| /guides/extraction-guide | 357 | 2 | 0.56% | 6.0 | 1.53% | 0.37 | mehr tipps bitte | 改 title/description |
| /guides/boss-weakness-drops-chart | 255 | 4 | 1.57% | 6.9 | 1.53% | 1.03 | are there bosses | — |
| /guides/stealth-guide | 214 | 6 | 2.80% | 5.9 | 1.53% | 1.84 | backstabbing | — |
| /tier-list | 205 | 4 | 1.95% | 7.5 | 1.53% | 1.28 | the mound wiki | — |
| /guides/nightmare-mode | 143 | 1 | 0.70% | 7.5 | 1.53% | 0.46 | mound prairie | 改 title/description |

