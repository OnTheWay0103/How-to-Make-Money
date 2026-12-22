# Casualties: Unknown Wiki（casualtiesunknownwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-24 → 2026-12-21（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/multiplayer-and-coop-guide | 10363 | 42 | 0.41% | 7.8 | 0.29% | 1.38 | casualties unknown multiplayer | — |
| /guides/console-commands-and-cheats | 3766 | 17 | 0.45% | 8.5 | 0.29% | 1.54 | casualties unknown commands | — |
| /guides/characters-and-unlock-guide | 3405 | 10 | 0.29% | 7.7 | 0.29% | 1.00 | casualties unknown characters | — |
| /guides/medical-and-injury-guide | 1681 | 4 | 0.24% | 8.0 | 0.29% | 0.81 | casualties unknown medicine | — |
| / | 1581 | 4 | 0.25% | 8.7 | 0.29% | 0.86 | casualties unknown wiki | — |
| /guides/beginner-guide | 1120 | 2 | 0.18% | 9.9 | 0.29% | 0.61 | casualties unknown guide | — |
| /guides/layers-and-endings-guide | 478 | 2 | 0.42% | 7.4 | 0.29% | 1.42 | layer 11 casualties unknown | — |
| /tier-list | 471 | 25 | 5.31% | 5.9 | 0.29% | 18.07 | casualties unknown tier list | — |
| /guides/moodles-and-health-panel-guide | 112 | 0 | 0.00% | 4.2 | 0.29% | 0.00 | all moodles in casualties unknown | 改 title/description |

