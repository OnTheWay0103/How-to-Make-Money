# Casualties: Unknown Wiki（casualtiesunknownwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-24 → 2026-12-21（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/multiplayer-and-coop-guide | 10735 | 47 | 0.44% | 7.8 | 0.40% | 1.10 | casualties unknown multiplayer | — |
| /guides/console-commands-and-cheats | 3940 | 17 | 0.43% | 8.6 | 0.40% | 1.09 | casualties unknown commands | — |
| /guides/characters-and-unlock-guide | 3598 | 11 | 0.31% | 7.7 | 0.40% | 0.77 | casualties unknown characters | — |
| /guides/medical-and-injury-guide | 1718 | 4 | 0.23% | 8.1 | 0.40% | 0.59 | casualties unknown medicine | — |
| / | 1614 | 4 | 0.25% | 8.7 | 0.40% | 0.62 | casualties unknown wiki | — |
| /guides/beginner-guide | 1150 | 3 | 0.26% | 9.8 | 0.40% | 0.66 | casualties unknown guide | — |
| /guides/layers-and-endings-guide | 503 | 2 | 0.40% | 7.5 | 0.40% | 1.00 | layer 11 casualties unknown | — |
| /tier-list | 494 | 25 | 5.06% | 5.9 | 0.40% | 12.73 | casualties unknown tier list | — |
| /guides/moodles-and-health-panel-guide | 123 | 1 | 0.81% | 4.1 | 0.40% | 2.04 | casualties unknown all status effects | — |

