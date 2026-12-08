# Phantom Tower Wiki（phantomtowerwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-10 → 2026-12-07（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| / | 222 | 2 | 0.90% | 8.0 | 3.11% | 0.29 | phantom tower | 改 title/description |
| /guides/advanced-strategies | 169 | 11 | 6.51% | 6.7 | 3.11% | 2.09 | melhor biuld | — |
| /tier-list | 153 | 8 | 5.23% | 7.7 | 3.11% | 1.68 | the s.i.n. phantom tier list | — |
| /guides/beginner-guide | 101 | 1 | 0.99% | 9.9 | 3.11% | 0.32 | phantom tower guide | 改 title/description |

