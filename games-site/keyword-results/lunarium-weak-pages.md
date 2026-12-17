# Lunarium Wiki（lunariumwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-19 → 2026-12-16（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| / | 1370 | 12 | 0.88% | 9.6 | 1.77% | 0.50 | lunarium | 改 title/description |
| /guides/archipelago-walkthrough | 523 | 23 | 4.40% | 5.9 | 1.77% | 2.49 | lunarium walkthrough | — |
| /guides/skill-tree-guide | 407 | 10 | 2.46% | 8.7 | 1.77% | 1.39 | lunarium map | — |
| /guides/faq | 253 | 0 | 0.00% | 14.8 | — | — | lunarium | 样本不足 |
| /guides/equipment-guide | 248 | 5 | 2.02% | 8.6 | 1.77% | 1.14 | cái này để làm gì | — |
| /guides/tier-list | 197 | 3 | 1.52% | 8.6 | 1.77% | 0.86 | lunarium mods | — |
| /guides/lune-guide | 122 | 1 | 0.82% | 9.1 | 1.77% | 0.46 | lunarium walkthrough | 改 title/description |

