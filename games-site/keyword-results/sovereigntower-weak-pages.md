# Sovereign Tower Wiki（sovereigntowerwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-19 → 2026-12-16（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides | 783 | 1 | 0.13% | 33.3 | 0.00% | — | sovereign tower trainer | — |
| / | 627 | 3 | 0.48% | 15.0 | 1.77% | 0.27 | sovereign tower wiki | 改 title/description |
| /guides/romance-guide | 562 | 12 | 2.14% | 15.5 | 1.77% | 1.20 | sovereign tower romance options | — |
| /tier-list | 363 | 13 | 3.58% | 9.4 | — | — | sovereign tower tier list | 样本不足 |
| /guides/dragon-knight-guide | 283 | 4 | 1.41% | 13.0 | 1.77% | 0.80 | sovereign tower how to beat dragon knight | — |
| /guides/recruit-brunhilda | 260 | 7 | 2.69% | 13.4 | 1.77% | 1.52 | how to recruit brunhilda | — |
| /guides/tier-list | 233 | 10 | 4.29% | 9.2 | — | — | sovereign tower knights tier list | 样本不足 |
| /guides/beginner-guide | 187 | 0 | 0.00% | 31.9 | 0.00% | — | sovereign tower trainer | — |
| /guides/tower-upgrades | 137 | 0 | 0.00% | 21.1 | 0.00% | — | sovereign tower mods | — |
| /guides/core-mechanics | 105 | 0 | 0.00% | 24.1 | 0.00% | — | how many cycles in sovereign tower | — |

