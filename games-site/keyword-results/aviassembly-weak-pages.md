# Aviassembly Wiki（aviassemblywiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-10 → 2026-12-07（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/aviassembly-beginner-guide | 241 | 4 | 1.66% | 8.0 | 1.66% | 1.00 | aviassembly tips | — |
| /guides/aviassembly-release-faq | 237 | 1 | 0.42% | 5.8 | 1.66% | 0.25 | aviassembly ps5 | 改 title/description |
| /guides/aviassembly-aircraft-design | 142 | 1 | 0.70% | 7.6 | 1.66% | 0.42 | aviassembly plane designs | 改 title/description |
| / | 106 | 5 | 4.72% | 8.2 | 1.66% | 2.84 | aviassembly wiki | — |
| /guides/aviassembly-helicopter-vtol | 105 | 2 | 1.90% | 5.7 | 1.66% | 1.15 | aviassembly helicopter build | — |

