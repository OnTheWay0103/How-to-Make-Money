# Sovereign Tower Wiki（sovereigntowerwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-23 → 2026-12-20（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides | 779 | 1 | 0.13% | 33.3 | 0.00% | — | sovereign tower trainer | — |
| / | 611 | 4 | 0.65% | 15.3 | 1.92% | 0.34 | sovereign tower wiki | 改 title/description |
| /guides/romance-guide | 562 | 12 | 2.14% | 15.6 | 1.92% | 1.11 | sovereign tower romance options | — |
| /tier-list | 336 | 13 | 3.87% | 9.6 | — | — | sovereign tower tier list | 样本不足 |
| /guides/dragon-knight-guide | 293 | 5 | 1.71% | 12.7 | 1.92% | 0.89 | sovereign tower how to beat dragon knight | — |
| /guides/tier-list | 284 | 12 | 4.23% | 9.4 | — | — | sovereign tower knights tier list | 样本不足 |
| /guides/recruit-brunhilda | 265 | 8 | 3.02% | 13.3 | 1.92% | 1.57 | how to recruit brunhilda | — |
| /guides/beginner-guide | 180 | 0 | 0.00% | 32.6 | 0.00% | — | sovereign tower trainer | — |
| /guides/tower-upgrades | 132 | 0 | 0.00% | 21.5 | 0.00% | — | sovereign tower mods | — |
| /guides/core-mechanics | 103 | 0 | 0.00% | 24.6 | 0.00% | — | how many cycles in sovereign tower | — |

