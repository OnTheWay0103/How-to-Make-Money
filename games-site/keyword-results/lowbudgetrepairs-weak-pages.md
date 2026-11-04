# Low-Budget Repairs Wiki（lowbudgetrepairswiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-10-06 → 2026-11-02（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/hidden-secrets-guide | 832 | 14 | 1.68% | 6.5 | 1.24% | 1.36 | low-budget repairs cheat | — |
| /guides/beginner-guide | 588 | 2 | 0.34% | 7.1 | 1.24% | 0.27 | fix cheap | 改 title/description |
| / | 484 | 6 | 1.24% | 8.8 | 1.24% | 1.00 | low budget repairs | — |
| /guides/cost-cutting-tips | 243 | 1 | 0.41% | 5.9 | 1.24% | 0.33 | cheap fix tutorial | 改 title/description |
| /guides/tool-guide | 155 | 4 | 2.58% | 6.0 | 1.24% | 2.08 | low budget repairs all tools | — |

