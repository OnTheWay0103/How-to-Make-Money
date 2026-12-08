# Casualties: Unknown Wiki（casualtiesunknownwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-10 → 2026-12-07（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/multiplayer-and-coop-guide | 10098 | 52 | 0.51% | 7.8 | 0.51% | 1.00 | casualties unknown multiplayer | — |
| /guides/console-commands-and-cheats | 6739 | 36 | 0.53% | 8.0 | 0.51% | 1.04 | casualties unknown commands | — |
| /guides/characters-and-unlock-guide | 6197 | 102 | 1.65% | 6.7 | 0.51% | 3.20 | casualties unknown characters | — |
| /guides/medical-and-injury-guide | 2133 | 6 | 0.28% | 7.6 | 0.51% | 0.55 | casualties unknown medicine | — |
| /guides/beginner-guide | 1810 | 8 | 0.44% | 9.0 | 0.51% | 0.86 | casualties unknown guide | — |
| / | 1766 | 4 | 0.23% | 8.7 | 0.51% | 0.44 | casualties unknown wiki | 改 title/description |
| /guides/layers-and-endings-guide | 1348 | 3 | 0.22% | 7.9 | 0.51% | 0.43 | casualties unknown endings | 改 title/description |
| /tier-list | 578 | 42 | 7.27% | 5.8 | 0.51% | 14.11 | casualties unknown tier list | — |
| /guides/moodles-and-health-panel-guide | 351 | 2 | 0.57% | 5.3 | 0.51% | 1.11 | casualties unknown health panel | — |

