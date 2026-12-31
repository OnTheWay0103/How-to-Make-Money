# Sovereign Tower Wiki（sovereigntowerwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-03 → 2026-12-30（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides | 696 | 2 | 0.29% | 34.3 | 0.00% | — | sovereign tower trainer | — |
| /guides/romance-guide | 428 | 6 | 1.40% | 17.3 | 1.80% | 0.78 | sovereign tower romance options | — |
| / | 427 | 3 | 0.70% | 17.6 | 1.80% | 0.39 | sovereign tower wiki | 改 title/description |
| /guides/tier-list | 388 | 8 | 2.06% | 9.9 | — | — | sovereign tower knights tier list | 样本不足 |
| /guides/dragon-knight-guide | 334 | 6 | 1.80% | 12.1 | 1.80% | 1.00 | how to beat the dragon knight in sovereign tower | — |
| /guides/recruit-brunhilda | 203 | 5 | 2.46% | 15.3 | 1.80% | 1.37 | how to recruit brunhilda | — |
| /tier-list | 189 | 8 | 4.23% | 11.8 | 1.80% | 2.36 | sovereign tower knights tier list | — |
| /guides/beginner-guide | 149 | 0 | 0.00% | 35.9 | 0.00% | — | sovereign tower wiki | — |
| /guides/tower-upgrades | 110 | 0 | 0.00% | 23.4 | 0.00% | — | sovereign tower mods | — |

