# Lacey（laceysflashgameswiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-17 → 2026-12-14（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/beginner-guide | 4048 | 90 | 2.22% | 6.8 | 1.99% | 1.12 | lacey games wiki | — |
| / | 1727 | 50 | 2.90% | 6.8 | 1.99% | 1.45 | lacey games wiki | — |
| /guides/codes-and-arg-secrets | 804 | 16 | 1.99% | 5.5 | 1.99% | 1.00 | lacey love meter codes | — |
| /guides/faq | 717 | 2 | 0.28% | 7.9 | 1.99% | 0.14 | how long is lacey's flash games | 改 title/description |
| /about | 387 | 5 | 1.29% | 8.2 | 1.99% | 0.65 | lacey flash games wiki | — |

