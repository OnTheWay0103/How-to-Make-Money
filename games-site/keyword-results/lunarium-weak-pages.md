# Lunarium Wiki（lunariumwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-22 → 2026-12-19（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| / | 1328 | 10 | 0.75% | 9.6 | 1.75% | 0.43 | lunarium | 改 title/description |
| /guides/archipelago-walkthrough | 544 | 18 | 3.31% | 6.0 | 1.75% | 1.89 | lunarium walkthrough | — |
| /guides/skill-tree-guide | 400 | 9 | 2.25% | 8.7 | 1.75% | 1.29 | lunarium map | — |
| /guides/faq | 261 | 0 | 0.00% | 14.6 | — | — | lunarium | 样本不足 |
| /guides/equipment-guide | 250 | 5 | 2.00% | 8.8 | 1.75% | 1.15 | any outfits | — |
| /guides/tier-list | 201 | 3 | 1.49% | 8.5 | 1.75% | 0.85 | lunarium mods | — |
| /guides/lune-guide | 126 | 0 | 0.00% | 9.3 | 1.75% | 0.00 | lunarium | 改 title/description |

