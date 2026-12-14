# Lunarium Wiki（lunariumwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-16 → 2026-12-13（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| / | 1375 | 15 | 1.09% | 9.4 | 2.46% | 0.44 | lunarium | 改 title/description |
| /guides/archipelago-walkthrough | 511 | 24 | 4.70% | 5.8 | 2.46% | 1.91 | lunarium walkthrough | — |
| /guides/skill-tree-guide | 411 | 12 | 2.92% | 8.0 | 2.46% | 1.19 | lunarium map | — |
| /guides/faq | 250 | 0 | 0.00% | 14.9 | — | — | lunarium | 样本不足 |
| /guides/equipment-guide | 244 | 7 | 2.87% | 8.6 | 2.46% | 1.17 | cái này để làm gì | — |
| /guides/tier-list | 194 | 3 | 1.55% | 7.6 | 2.46% | 0.63 | lunarium mods | — |
| /guides/lune-guide | 146 | 3 | 2.05% | 8.6 | 2.46% | 0.83 | lunarium walkthrough | — |
| /about | 105 | 1 | 0.95% | 13.8 | — | — | lunarium | 样本不足 |

