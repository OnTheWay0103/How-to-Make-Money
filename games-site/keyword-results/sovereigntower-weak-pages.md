# Sovereign Tower Wiki（sovereigntowerwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-17 → 2026-12-14（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides | 766 | 0 | 0.00% | 33.8 | 0.00% | — | sovereign tower trainer | — |
| / | 617 | 4 | 0.65% | 15.4 | 1.16% | 0.56 | sovereign tower wiki | — |
| /guides/romance-guide | 524 | 12 | 2.29% | 15.8 | 1.16% | 1.98 | sovereign tower romance options | — |
| /tier-list | 396 | 14 | 3.54% | 9.2 | — | — | sovereign tower tier list | 样本不足 |
| /guides/dragon-knight-guide | 269 | 2 | 0.74% | 13.3 | 1.16% | 0.64 | sovereign tower how to beat dragon knight | — |
| /guides/recruit-brunhilda | 254 | 4 | 1.57% | 13.6 | 1.16% | 1.36 | how to recruit brunhilda | — |
| /guides/tier-list | 188 | 9 | 4.79% | 9.7 | — | — | sovereign tower knights tier list | 样本不足 |
| /guides/beginner-guide | 188 | 0 | 0.00% | 31.7 | 0.00% | — | sovereign tower trainer | — |
| /guides/tower-upgrades | 141 | 0 | 0.00% | 21.9 | 0.00% | — | sovereign tower cheat | — |
| /guides/core-mechanics | 102 | 0 | 0.00% | 25.2 | 0.00% | — | how many cycles in sovereign tower | — |

