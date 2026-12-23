# Sovereign Tower Wiki（sovereigntowerwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-25 → 2026-12-22（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides | 777 | 1 | 0.13% | 33.3 | 0.00% | — | sovereign tower trainer | — |
| / | 569 | 4 | 0.70% | 15.5 | 2.04% | 0.34 | sovereign tower wiki | 改 title/description |
| /guides/romance-guide | 564 | 14 | 2.48% | 15.5 | 2.04% | 1.22 | sovereign tower romance options | — |
| /guides/dragon-knight-guide | 313 | 5 | 1.60% | 12.5 | 2.04% | 0.78 | sovereign tower how to beat dragon knight | — |
| /tier-list | 309 | 12 | 3.88% | 9.9 | — | — | sovereign tower tier list | 样本不足 |
| /guides/tier-list | 291 | 11 | 3.78% | 9.7 | — | — | sovereign tower knights tier list | 样本不足 |
| /guides/recruit-brunhilda | 256 | 7 | 2.73% | 13.5 | 2.04% | 1.34 | how to recruit brunhilda | — |
| /guides/beginner-guide | 177 | 0 | 0.00% | 32.7 | 0.00% | — | sovereign tower trainer | — |
| /guides/tower-upgrades | 129 | 0 | 0.00% | 21.8 | 0.00% | — | sovereign tower mods | — |
| /guides/core-mechanics | 104 | 0 | 0.00% | 24.6 | 0.00% | — | how many cycles in sovereign tower | — |

