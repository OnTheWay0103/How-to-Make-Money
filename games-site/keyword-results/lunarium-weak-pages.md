# Lunarium Wiki（lunariumwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-09 → 2026-12-06（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| / | 1530 | 17 | 1.11% | 8.5 | 2.41% | 0.46 | lunarium | 改 title/description |
| /guides/archipelago-walkthrough | 596 | 28 | 4.70% | 4.9 | 2.41% | 1.95 | lunarium walkthrough | — |
| /guides/skill-tree-guide | 415 | 10 | 2.41% | 6.5 | 2.41% | 1.00 | lunarium map | — |
| /guides/beginner-guide | 402 | 3 | 0.75% | 7.5 | 2.41% | 0.31 | lunarium | 改 title/description |
| /guides/equipment-guide | 275 | 16 | 5.82% | 4.7 | 2.41% | 2.41 | cái này để làm gì | — |
| /guides/faq | 275 | 2 | 0.73% | 9.9 | 2.41% | 0.30 | lunarium | 改 title/description |
| /guides/tier-list | 205 | 7 | 3.41% | 5.4 | 2.41% | 1.42 | — | — |
| /about | 177 | 1 | 0.56% | 7.8 | 2.41% | 0.23 | lunarium | 改 title/description |
| /guides/lune-guide | 161 | 5 | 3.11% | 6.2 | 2.41% | 1.29 | lunarium walkthrough | — |

