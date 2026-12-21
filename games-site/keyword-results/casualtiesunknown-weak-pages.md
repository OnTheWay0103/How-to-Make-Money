# Casualties: Unknown Wiki（casualtiesunknownwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-23 → 2026-12-20（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/multiplayer-and-coop-guide | 10839 | 49 | 0.45% | 7.8 | 0.36% | 1.27 | casualties unknown multiplayer | — |
| /guides/console-commands-and-cheats | 4134 | 17 | 0.41% | 8.5 | 0.36% | 1.15 | casualties unknown commands | — |
| /guides/characters-and-unlock-guide | 3784 | 13 | 0.34% | 7.6 | 0.36% | 0.96 | casualties unknown characters | — |
| /guides/medical-and-injury-guide | 1780 | 4 | 0.22% | 8.0 | 0.36% | 0.63 | casualties unknown medicine | — |
| / | 1680 | 4 | 0.24% | 8.7 | 0.36% | 0.67 | casualties unknown wiki | — |
| /guides/beginner-guide | 1214 | 4 | 0.33% | 9.7 | 0.36% | 0.92 | casualties unknown guide | — |
| /guides/layers-and-endings-guide | 540 | 2 | 0.37% | 7.4 | 0.36% | 1.04 | layer 11 casualties unknown | — |
| /tier-list | 521 | 27 | 5.18% | 5.9 | 0.36% | 14.52 | casualties unknown tier list | — |

