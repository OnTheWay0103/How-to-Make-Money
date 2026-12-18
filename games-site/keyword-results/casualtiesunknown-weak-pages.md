# Casualties: Unknown Wiki（casualtiesunknownwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-20 → 2026-12-17（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/multiplayer-and-coop-guide | 10869 | 49 | 0.45% | 7.8 | 0.38% | 1.20 | casualties unknown multiplayer | — |
| /guides/console-commands-and-cheats | 4645 | 18 | 0.39% | 8.4 | 0.38% | 1.03 | casualties unknown commands | — |
| /guides/characters-and-unlock-guide | 4549 | 25 | 0.55% | 7.5 | 0.38% | 1.46 | casualties unknown characters | — |
| /guides/medical-and-injury-guide | 1967 | 6 | 0.31% | 7.8 | 0.38% | 0.81 | casualties unknown medicine | — |
| / | 1797 | 5 | 0.28% | 8.7 | 0.38% | 0.74 | casualties unknown wiki | — |
| /guides/beginner-guide | 1367 | 5 | 0.37% | 9.6 | 0.38% | 0.97 | casualties unknown guide | — |
| /guides/layers-and-endings-guide | 630 | 2 | 0.32% | 7.4 | 0.38% | 0.84 | layer 11 casualties unknown | — |
| /tier-list | 573 | 35 | 6.11% | 5.9 | 0.38% | 16.22 | casualties unknown tier list | — |

