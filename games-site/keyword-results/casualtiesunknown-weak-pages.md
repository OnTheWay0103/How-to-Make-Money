# Casualties: Unknown Wiki（casualtiesunknownwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-02 → 2026-12-29（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/multiplayer-and-coop-guide | 5882 | 17 | 0.29% | 8.0 | 0.34% | 0.84 | casualties unknown multiplayer | — |
| /guides/characters-and-unlock-guide | 2029 | 7 | 0.34% | 7.7 | 0.34% | 1.00 | casualties unknown characters | — |
| /guides/console-commands-and-cheats | 1988 | 9 | 0.45% | 8.6 | 0.34% | 1.31 | casualties unknown commands | — |
| /guides/medical-and-injury-guide | 975 | 4 | 0.41% | 8.7 | 0.34% | 1.19 | casualties unknown medicine | — |
| / | 601 | 1 | 0.17% | 9.0 | 0.34% | 0.48 | casualties unknown wiki | 改 title/description |
| /tier-list | 294 | 11 | 3.74% | 5.7 | 0.34% | 10.84 | casualties unknown tier list | — |
| /guides/layers-and-endings-guide | 292 | 1 | 0.34% | 7.9 | 0.34% | 0.99 | layer 11 casualties unknown | — |

