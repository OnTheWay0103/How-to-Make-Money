# Casualties: Unknown Wiki（casualtiesunknownwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-09 → 2026-12-06（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/multiplayer-and-coop-guide | 9630 | 60 | 0.62% | 7.7 | 0.62% | 1.00 | casualties unknown multiplayer | — |
| /guides/console-commands-and-cheats | 6003 | 38 | 0.63% | 7.8 | 0.62% | 1.02 | casualties unknown commands | — |
| /guides/characters-and-unlock-guide | 5895 | 161 | 2.73% | 6.4 | 0.62% | 4.38 | casualties unknown characters | — |
| /guides/layers-and-endings-guide | 1898 | 35 | 1.84% | 7.1 | 0.62% | 2.96 | casualties unknown endings | — |
| /guides/medical-and-injury-guide | 1783 | 2 | 0.11% | 7.3 | 0.62% | 0.18 | casualties unknown chest drain | 改 title/description |
| /guides/beginner-guide | 1634 | 6 | 0.37% | 8.5 | 0.62% | 0.59 | casualties unknown guide | — |
| / | 1528 | 4 | 0.26% | 8.7 | 0.62% | 0.42 | casualties unknown wiki | 改 title/description |
| /guides/moodles-and-health-panel-guide | 522 | 2 | 0.38% | 5.6 | 0.62% | 0.61 | casualties unknown health panel | — |
| /tier-list | 379 | 35 | 9.23% | 5.8 | 0.62% | 14.82 | casualties unknown best character | — |

