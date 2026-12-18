# Big Walk Wiki（bigwalkwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-20 → 2026-12-17（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/hidden-secrets-guide | 2280 | 31 | 1.36% | 9.5 | 0.86% | 1.57 | big walk gourds | — |
| /guides/controls-guide | 2197 | 19 | 0.86% | 7.4 | 0.86% | 1.00 | big walk controls | — |
| /guides/inventory-carrying-guide | 1249 | 5 | 0.40% | 11.6 | 0.37% | 1.08 | is there an inventory in big walk | — |
| /guides/puzzles-guide | 977 | 8 | 0.82% | 24.0 | 0.70% | 1.16 | big walk puzzles | — |
| / | 441 | 4 | 0.91% | 12.9 | 0.37% | 2.45 | big walk wiki | — |
| /guides/island-exploration-guide | 294 | 1 | 0.34% | 15.6 | 0.37% | 0.92 | big walk island | — |
| /guides/tools-guide | 263 | 0 | 0.00% | 14.7 | 0.37% | 0.00 | walkie talkie vs laser pointer | 改 title/description |
| /guides/how-long-to-beat | 205 | 0 | 0.00% | 8.2 | 0.86% | 0.00 | give an estimation | 改 title/description |
| /faq | 164 | 0 | 0.00% | 34.4 | 0.70% | 0.00 | big walk faq | 改 title/description |
| /guides/walkthrough-guide | 142 | 1 | 0.70% | 24.1 | 0.70% | 1.00 | — | — |

