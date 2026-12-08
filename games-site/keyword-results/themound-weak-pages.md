# The Mound Wiki（themoundwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-09 → 2026-12-06（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/beginner-guide | 3498 | 23 | 0.66% | 5.9 | 1.48% | 0.44 | the mound tips and tricks | 改 title/description |
| /guides/enemy-bestiary | 3324 | 175 | 5.26% | 5.6 | 1.48% | 3.56 | the mound omen of cthulhu creatures | — |
| /guides/maps-locations-guide | 2727 | 69 | 2.53% | 6.5 | 1.48% | 1.71 | the mound omen of cthulhu map | — |
| /guides/ending-guide | 2083 | 25 | 1.20% | 4.3 | 1.48% | 0.81 | the mound ending | — |
| /guides/solo-guide | 1980 | 13 | 0.66% | 5.6 | 1.48% | 0.44 | can you play the mound omen of cthulhu solo | 改 title/description |
| /guides/coop-strategy-guide | 1870 | 7 | 0.37% | 6.2 | 1.48% | 0.25 | is the mound split screen | 改 title/description |
| /guides/weapons-guide | 1598 | 28 | 1.75% | 5.7 | 1.48% | 1.18 | the mound weapons | — |
| / | 1593 | 23 | 1.44% | 8.9 | 1.48% | 0.98 | the mound | — |
| /guides | 1377 | 26 | 1.89% | 7.1 | 1.48% | 1.28 | the mound wiki | — |
| /guides/money-guide | 1279 | 8 | 0.63% | 6.0 | 1.48% | 0.42 | basic tier | 改 title/description |
| /guides/progression-system-guide | 1062 | 19 | 1.79% | 4.9 | 1.48% | 1.21 | the mound roadmap | — |
| /guides/contracts-guide | 1039 | 18 | 1.73% | 5.8 | 1.48% | 1.17 | the mound portal mission | — |
| /guides/characters-classes | 921 | 29 | 3.15% | 4.9 | 1.48% | 2.13 | the mound characters | — |
| /guides/controls-settings-guide | 743 | 11 | 1.48% | 4.4 | 1.48% | 1.00 | pc | — |
| /guides/combat-survival-guide | 573 | 8 | 1.40% | 6.1 | 1.48% | 0.94 | backstabbing | — |
| /guides/sanity-guide | 509 | 4 | 0.79% | 8.5 | 1.48% | 0.53 | ammonia salts the mound game | — |
| /guides/motion-sickness-camera-fix-guide | 509 | 3 | 0.59% | 6.3 | 1.48% | 0.40 | camera bob meaning | 改 title/description |
| /guides/patron-saints-guide | 501 | 13 | 2.59% | 4.5 | 1.48% | 1.75 | the mound patron saint | — |
| /guides/extraction-guide | 364 | 2 | 0.55% | 5.8 | 1.48% | 0.37 | mehr tipps bitte | 改 title/description |
| /guides/trophy-achievement-guide | 343 | 28 | 8.16% | 5.9 | 1.48% | 5.51 | the mound omen of cthulhu trophy guide | — |
| /faq | 308 | 0 | 0.00% | 9.4 | 1.48% | 0.00 | the mound | 改 title/description |
| /guides/boss-weakness-drops-chart | 245 | 4 | 1.63% | 6.6 | 1.48% | 1.10 | are there bosses | — |
| /guides/stealth-guide | 198 | 6 | 3.03% | 5.7 | 1.48% | 2.05 | backstabbing | — |
| /tier-list | 196 | 4 | 2.04% | 7.3 | 1.48% | 1.38 | the mound wiki | — |
| /guides/nightmare-mode | 116 | 1 | 0.86% | 6.9 | 1.48% | 0.58 | mound prairie | — |

