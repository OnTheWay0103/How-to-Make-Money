# Big Walk Wiki（bigwalkwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-18 → 2026-12-15（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/hidden-secrets-guide | 2236 | 28 | 1.25% | 9.5 | 0.84% | 1.49 | big walk gourds | — |
| /guides/controls-guide | 2138 | 18 | 0.84% | 7.5 | 0.84% | 1.00 | big walk controls | — |
| /guides/inventory-carrying-guide | 1228 | 4 | 0.33% | 11.7 | 0.34% | 0.97 | is there an inventory in big walk | — |
| /guides/puzzles-guide | 967 | 8 | 0.83% | 24.0 | 0.70% | 1.17 | big walk puzzles | — |
| / | 449 | 4 | 0.89% | 13.0 | 0.34% | 2.65 | big walk wiki | — |
| /guides/island-exploration-guide | 288 | 1 | 0.35% | 15.8 | 0.34% | 1.03 | big walk island | — |
| /guides/tools-guide | 258 | 0 | 0.00% | 14.6 | 0.34% | 0.00 | walkie talkie vs laser pointer | 改 title/description |
| /guides/how-long-to-beat | 194 | 0 | 0.00% | 8.3 | 0.84% | 0.00 | give an estimation | 改 title/description |
| /faq | 163 | 0 | 0.00% | 35.1 | 0.70% | 0.00 | big walk faq | 改 title/description |
| /guides/walkthrough-guide | 142 | 1 | 0.70% | 24.1 | 0.70% | 1.00 | — | — |

