# Sovereign Tower Wiki（sovereigntowerwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-23 → 2026-12-20（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides | 784 | 1 | 0.13% | 33.2 | 0.00% | — | sovereign tower trainer | — |
| / | 596 | 4 | 0.67% | 15.5 | 1.89% | 0.35 | sovereign tower wiki | 改 title/description |
| /guides/romance-guide | 569 | 12 | 2.11% | 15.4 | 1.89% | 1.11 | sovereign tower romance options | — |
| /tier-list | 325 | 12 | 3.69% | 9.7 | — | — | sovereign tower tier list | 样本不足 |
| /guides/dragon-knight-guide | 298 | 5 | 1.68% | 12.7 | 1.89% | 0.89 | sovereign tower how to beat dragon knight | — |
| /guides/tier-list | 288 | 11 | 3.82% | 9.6 | — | — | sovereign tower knights tier list | 样本不足 |
| /guides/recruit-brunhilda | 260 | 7 | 2.69% | 13.5 | 1.89% | 1.42 | how to recruit brunhilda | — |
| /guides/beginner-guide | 180 | 0 | 0.00% | 32.4 | 0.00% | — | sovereign tower trainer | — |
| /guides/tower-upgrades | 130 | 0 | 0.00% | 21.7 | 0.00% | — | sovereign tower mods | — |
| /guides/core-mechanics | 102 | 0 | 0.00% | 24.9 | 0.00% | — | how many cycles in sovereign tower | — |

