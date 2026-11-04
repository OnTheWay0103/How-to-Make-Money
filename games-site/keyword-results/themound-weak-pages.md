# The Mound Wiki（themoundwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-10-06 → 2026-11-02（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/maps-locations-guide | 2076 | 46 | 2.22% | 6.6 | 1.25% | 1.77 | the mound interactive map | — |
| /guides/solo-guide | 1716 | 18 | 1.05% | 5.3 | 1.25% | 0.84 | the mound omen of cthulhu single player | — |
| /guides/enemy-bestiary | 1688 | 121 | 7.17% | 5.5 | 1.25% | 5.74 | the mound omen of cthulhu monsters | — |
| / | 1682 | 16 | 0.95% | 8.1 | 1.25% | 0.76 | the mound | — |
| /guides/coop-strategy-guide | 1277 | 6 | 0.47% | 6.0 | 1.25% | 0.38 | the mound omen of cthulhu couch co op | 改 title/description |
| /guides/weapons-guide | 1180 | 15 | 1.27% | 6.0 | 1.25% | 1.02 | the mound omen of cthulhu stick gun | — |
| /guides/progression-system-guide | 896 | 11 | 1.23% | 5.0 | 1.25% | 0.98 | the mound roadmap | — |
| /guides/beginner-guide | 811 | 4 | 0.49% | 6.5 | 1.25% | 0.39 | basedmoondog tips | 改 title/description |
| /guides/controls-settings-guide | 591 | 18 | 3.05% | 4.5 | 1.25% | 2.44 | controller | — |
| /guides | 490 | 5 | 1.02% | 7.4 | 1.25% | 0.82 | the mound wiki | — |
| /guides/contracts-guide | 444 | 9 | 2.03% | 6.2 | 1.25% | 1.62 | rewards | — |
| /guides/money-guide | 423 | 9 | 2.13% | 6.5 | 1.25% | 1.70 | the mound tokens | — |
| /guides/boss-weakness-drops-chart | 281 | 16 | 5.69% | 5.2 | 1.25% | 4.56 | the mound omen of cthulhu bosses | — |
| /guides/motion-sickness-camera-fix-guide | 270 | 6 | 2.22% | 5.2 | 1.25% | 1.78 | estou a jogar na ps5 | — |
| /guides/extraction-guide | 258 | 1 | 0.39% | 5.4 | 1.25% | 0.31 | ja bitte | 改 title/description |
| /guides/characters-classes | 184 | 7 | 3.80% | 4.6 | 1.25% | 3.04 | bio | — |
| /guides/sanity-guide | 160 | 1 | 0.63% | 8.7 | 1.25% | 0.50 | — | — |
| /guides/patron-saints-guide | 100 | 1 | 1.00% | 4.9 | 1.25% | 0.80 | the mound woodworker | — |

