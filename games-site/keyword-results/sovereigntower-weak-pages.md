# Sovereign Tower Wiki（sovereigntowerwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-30 → 2026-12-27（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides | 718 | 2 | 0.28% | 34.0 | 0.00% | — | sovereign tower trainer | — |
| /guides/romance-guide | 457 | 8 | 1.75% | 16.9 | 1.86% | 0.94 | sovereign tower romance options | — |
| / | 440 | 3 | 0.68% | 17.5 | 1.86% | 0.37 | sovereign tower wiki | 改 title/description |
| /guides/tier-list | 378 | 8 | 2.12% | 9.9 | — | — | sovereign tower knights tier list | 样本不足 |
| /guides/dragon-knight-guide | 323 | 6 | 1.86% | 12.2 | 1.86% | 1.00 | how to beat the dragon knight in sovereign tower | — |
| /tier-list | 218 | 10 | 4.59% | 11.1 | 1.86% | 2.47 | sovereign tower knights tier list | — |
| /guides/recruit-brunhilda | 209 | 6 | 2.87% | 15.0 | 1.86% | 1.55 | how to recruit brunhilda | — |
| /guides/beginner-guide | 153 | 0 | 0.00% | 35.7 | 0.00% | — | sovereign tower wiki | — |
| /guides/tower-upgrades | 112 | 0 | 0.00% | 23.2 | 0.00% | — | sovereign tower mods | — |

