# Big Walk Wiki（bigwalkwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-10 → 2026-12-07（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/controls-guide | 1946 | 17 | 0.87% | 6.8 | 0.65% | 1.34 | big walk controls | — |
| /guides/hidden-secrets-guide | 1786 | 18 | 1.01% | 8.2 | 0.65% | 1.54 | big walk how many gourds | — |
| /guides/inventory-carrying-guide | 921 | 4 | 0.43% | 8.9 | 0.65% | 0.66 | is there an inventory in big walk | — |
| /guides/puzzles-guide | 714 | 6 | 0.84% | 17.4 | 0.62% | 1.37 | big walk puzzles | — |
| /guides/beginner-guide | 392 | 1 | 0.26% | 16.1 | 0.62% | 0.41 | big walk day night cycle | 改 title/description |
| / | 343 | 4 | 1.17% | 15.2 | 0.62% | 1.90 | big walk wiki | — |
| /faq | 275 | 1 | 0.36% | 19.2 | 0.62% | 0.59 | big walk faq | — |
| /guides/island-exploration-guide | 214 | 1 | 0.47% | 11.9 | 0.62% | 0.76 | big walk island | — |
| /guides/how-long-to-beat | 152 | 0 | 0.00% | 8.4 | 0.65% | 0.00 | give an estimation | 改 title/description |
| /guides/walkthrough-guide | 131 | 1 | 0.76% | 17.4 | 0.62% | 1.24 | — | — |

