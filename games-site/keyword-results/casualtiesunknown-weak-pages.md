# Casualties: Unknown Wiki（casualtiesunknownwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-12 → 2026-12-09（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/multiplayer-and-coop-guide | 9675 | 51 | 0.53% | 7.8 | 0.53% | 1.00 | casualties unknown multiplayer | — |
| /guides/console-commands-and-cheats | 6361 | 34 | 0.53% | 8.1 | 0.53% | 1.01 | casualties unknown commands | — |
| /guides/characters-and-unlock-guide | 6027 | 85 | 1.41% | 6.9 | 0.53% | 2.68 | casualties unknown characters | — |
| /guides/medical-and-injury-guide | 2174 | 6 | 0.28% | 7.8 | 0.53% | 0.52 | casualties unknown medicine | — |
| / | 1799 | 4 | 0.22% | 8.8 | 0.53% | 0.42 | casualties unknown wiki | 改 title/description |
| /guides/beginner-guide | 1777 | 7 | 0.39% | 9.1 | 0.53% | 0.75 | casualties unknown guide | — |
| /guides/layers-and-endings-guide | 918 | 2 | 0.22% | 7.8 | 0.53% | 0.41 | casualties unknown endings | 改 title/description |
| /tier-list | 592 | 42 | 7.09% | 5.8 | 0.53% | 13.46 | casualties unknown tier list | — |
| /guides/moodles-and-health-panel-guide | 271 | 2 | 0.74% | 5.1 | 0.53% | 1.40 | casualties unknown health panel | — |

