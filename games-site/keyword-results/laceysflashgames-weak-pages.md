# Lacey（laceysflashgameswiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-03 → 2026-12-30（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/beginner-guide | 6941 | 108 | 1.56% | 7.0 | 1.56% | 1.00 | maisies magic potions guide | — |
| /guides/codes-and-arg-secrets | 1552 | 30 | 1.93% | 6.2 | 1.56% | 1.24 | lacey love meter codes | — |
| / | 1306 | 23 | 1.76% | 7.5 | 1.56% | 1.13 | lacey games wiki | — |
| /guides/faq | 779 | 0 | 0.00% | 7.6 | 1.56% | 0.00 | how long is laceys flash games | 改 title/description |
| /about | 280 | 1 | 0.36% | 8.5 | 1.56% | 0.23 | lacey flash games wiki | 改 title/description |

