# Lunarium Wiki（lunariumwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-13 → 2026-12-10（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| / | 1354 | 15 | 1.11% | 9.1 | 2.19% | 0.51 | lunarium | — |
| /guides/archipelago-walkthrough | 522 | 24 | 4.60% | 5.4 | 2.19% | 2.10 | lunarium walkthrough | — |
| /guides/skill-tree-guide | 411 | 9 | 2.19% | 7.7 | 2.19% | 1.00 | lunarium map | — |
| /guides/beginner-guide | 321 | 4 | 1.25% | 9.7 | 2.19% | 0.57 | lunarium | — |
| /guides/equipment-guide | 251 | 10 | 3.98% | 8.1 | 2.19% | 1.82 | cái này để làm gì | — |
| /guides/faq | 249 | 0 | 0.00% | 12.2 | — | — | lunarium | 样本不足 |
| /guides/tier-list | 192 | 4 | 2.08% | 7.7 | 2.19% | 0.95 | lunarium mods | — |
| /guides/lune-guide | 150 | 4 | 2.67% | 7.9 | 2.19% | 1.22 | lunarium walkthrough | — |
| /about | 113 | 1 | 0.88% | 11.2 | — | — | lunarium | 样本不足 |

