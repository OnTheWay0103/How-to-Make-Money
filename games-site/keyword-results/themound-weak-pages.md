# The Mound Wiki（themoundwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-11 → 2026-12-08（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/beginner-guide | 3454 | 22 | 0.64% | 5.9 | 1.53% | 0.42 | the mound tips and tricks | 改 title/description |
| /guides/enemy-bestiary | 3237 | 169 | 5.22% | 5.6 | 1.53% | 3.42 | the mound omen of cthulhu creatures | — |
| /guides/maps-locations-guide | 2644 | 67 | 2.53% | 6.5 | 1.53% | 1.66 | the mound omen of cthulhu map | — |
| /guides/ending-guide | 2008 | 22 | 1.10% | 4.4 | 1.53% | 0.72 | the mound ending | — |
| /guides/solo-guide | 1868 | 13 | 0.70% | 5.6 | 1.53% | 0.46 | can you play the mound omen of cthulhu solo | 改 title/description |
| /guides/coop-strategy-guide | 1815 | 6 | 0.33% | 6.2 | 1.53% | 0.22 | is the mound split screen | 改 title/description |
| /guides/weapons-guide | 1537 | 27 | 1.76% | 5.7 | 1.53% | 1.15 | the mound weapons | — |
| / | 1522 | 23 | 1.51% | 9.0 | 1.53% | 0.99 | the mound | — |
| /guides | 1359 | 26 | 1.91% | 7.1 | 1.53% | 1.25 | the mound wiki | — |
| /guides/money-guide | 1254 | 8 | 0.64% | 5.9 | 1.53% | 0.42 | basic tier | 改 title/description |
| /guides/progression-system-guide | 1029 | 18 | 1.75% | 4.9 | 1.53% | 1.14 | the mound roadmap | — |
| /guides/contracts-guide | 1026 | 18 | 1.75% | 5.8 | 1.53% | 1.15 | the mound portal mission | — |
| /guides/characters-classes | 898 | 28 | 3.12% | 5.0 | 1.53% | 2.04 | the mound characters | — |
| /guides/controls-settings-guide | 720 | 11 | 1.53% | 4.5 | 1.53% | 1.00 | pc | — |
| /guides/combat-survival-guide | 562 | 8 | 1.42% | 6.1 | 1.53% | 0.93 | backstabbing | — |
| /guides/sanity-guide | 504 | 4 | 0.79% | 8.5 | 1.53% | 0.52 | ammonia salts the mound game | — |
| /guides/motion-sickness-camera-fix-guide | 500 | 3 | 0.60% | 6.3 | 1.53% | 0.39 | camera bob meaning | 改 title/description |
| /guides/patron-saints-guide | 499 | 13 | 2.61% | 4.5 | 1.53% | 1.71 | the mound patron saint | — |
| /guides/extraction-guide | 350 | 2 | 0.57% | 5.8 | 1.53% | 0.37 | mehr tipps bitte | 改 title/description |
| /guides/trophy-achievement-guide | 337 | 27 | 8.01% | 5.9 | 1.53% | 5.24 | the mound omen of cthulhu trophy guide | — |
| /faq | 307 | 0 | 0.00% | 9.4 | 1.53% | 0.00 | the mound | 改 title/description |
| /guides/boss-weakness-drops-chart | 242 | 4 | 1.65% | 6.3 | 1.53% | 1.08 | are there bosses | — |
| /guides/stealth-guide | 197 | 6 | 3.05% | 5.7 | 1.53% | 1.99 | backstabbing | — |
| /tier-list | 194 | 4 | 2.06% | 7.4 | 1.53% | 1.35 | the mound wiki | — |
| /guides/nightmare-mode | 115 | 1 | 0.87% | 7.0 | 1.53% | 0.57 | mound prairie | — |

