# Casualties: Unknown Wiki（casualtiesunknownwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-17 → 2026-12-14（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/multiplayer-and-coop-guide | 10895 | 49 | 0.45% | 7.8 | 0.40% | 1.11 | casualties unknown multiplayer | — |
| /guides/characters-and-unlock-guide | 4967 | 31 | 0.62% | 7.4 | 0.40% | 1.55 | casualties unknown characters | — |
| /guides/console-commands-and-cheats | 4953 | 20 | 0.40% | 8.4 | 0.40% | 1.00 | casualties unknown commands | — |
| /guides/medical-and-injury-guide | 2153 | 6 | 0.28% | 7.7 | 0.40% | 0.69 | casualties unknown medicine | — |
| / | 1855 | 5 | 0.27% | 8.7 | 0.40% | 0.67 | casualties unknown wiki | — |
| /guides/beginner-guide | 1442 | 5 | 0.35% | 9.5 | 0.40% | 0.86 | casualties unknown guide | — |
| /guides/layers-and-endings-guide | 677 | 2 | 0.30% | 7.4 | 0.40% | 0.73 | layer 11 casualties unknown | — |
| /tier-list | 596 | 38 | 6.38% | 5.8 | 0.40% | 15.79 | casualties unknown tier list | — |
| /guides/moodles-and-health-panel-guide | 159 | 1 | 0.63% | 4.0 | 0.40% | 1.56 | casualties unknown all status effects | — |

