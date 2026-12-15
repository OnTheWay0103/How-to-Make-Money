# Lunarium Wiki（lunariumwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-17 → 2026-12-14（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| / | 1373 | 13 | 0.95% | 9.4 | 2.25% | 0.42 | lunarium | 改 title/description |
| /guides/archipelago-walkthrough | 514 | 25 | 4.86% | 5.9 | 2.25% | 2.16 | lunarium walkthrough | — |
| /guides/skill-tree-guide | 409 | 11 | 2.69% | 8.3 | 2.25% | 1.19 | lunarium map | — |
| /guides/equipment-guide | 254 | 6 | 2.36% | 8.4 | 2.25% | 1.05 | cái này để làm gì | — |
| /guides/faq | 251 | 0 | 0.00% | 14.8 | — | — | lunarium | 样本不足 |
| /guides/tier-list | 202 | 3 | 1.49% | 7.6 | 2.25% | 0.66 | lunarium mods | — |
| /guides/lune-guide | 140 | 3 | 2.14% | 8.6 | 2.25% | 0.95 | lunarium walkthrough | — |

