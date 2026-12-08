# Casualties: Unknown Wiki（casualtiesunknownwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-09 → 2026-12-06（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/multiplayer-and-coop-guide | 11573 | 67 | 0.58% | 7.8 | 0.58% | 1.00 | casualties unknown multiplayer | — |
| /guides/console-commands-and-cheats | 7193 | 44 | 0.61% | 7.9 | 0.58% | 1.06 | casualties unknown commands | — |
| /guides/characters-and-unlock-guide | 6777 | 163 | 2.41% | 6.6 | 0.58% | 4.15 | casualties unknown characters | — |
| /guides/medical-and-injury-guide | 2198 | 6 | 0.27% | 7.7 | 0.58% | 0.47 | casualties unknown medicine | 改 title/description |
| /guides/layers-and-endings-guide | 1937 | 33 | 1.70% | 7.2 | 0.58% | 2.94 | casualties unknown endings | — |
| /guides/beginner-guide | 1913 | 8 | 0.42% | 8.9 | 0.58% | 0.72 | casualties unknown guide | — |
| / | 1794 | 4 | 0.22% | 8.7 | 0.58% | 0.39 | casualties unknown wiki | 改 title/description |
| /tier-list | 582 | 42 | 7.22% | 5.8 | 0.58% | 12.47 | casualties unknown tier list | — |
| /guides/moodles-and-health-panel-guide | 415 | 2 | 0.48% | 5.4 | 0.58% | 0.83 | casualties unknown health panel | — |

