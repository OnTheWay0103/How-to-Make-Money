# Sovereign Tower Wiki（sovereigntowerwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-28 → 2026-12-25（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides | 757 | 2 | 0.26% | 33.4 | 0.00% | — | sovereign tower trainer | — |
| /guides/romance-guide | 515 | 11 | 2.14% | 16.0 | 1.84% | 1.16 | sovereign tower romance options | — |
| / | 477 | 3 | 0.63% | 16.8 | 1.84% | 0.34 | sovereign tower wiki | 改 title/description |
| /guides/tier-list | 348 | 10 | 2.87% | 9.8 | — | — | sovereign tower knights tier list | 样本不足 |
| /guides/dragon-knight-guide | 325 | 5 | 1.54% | 12.3 | 1.84% | 0.84 | sovereign tower how to beat dragon knight | — |
| /guides/recruit-brunhilda | 229 | 6 | 2.62% | 14.3 | 1.84% | 1.43 | how to recruit brunhilda | — |
| /guides/beginner-guide | 165 | 0 | 0.00% | 33.9 | 0.00% | — | sovereign tower wiki | — |
| /guides/tower-upgrades | 115 | 0 | 0.00% | 22.8 | 0.00% | — | sovereign tower mods | — |

