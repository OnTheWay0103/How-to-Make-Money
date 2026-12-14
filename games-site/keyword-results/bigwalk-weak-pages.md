# Big Walk Wiki（bigwalkwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-16 → 2026-12-13（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/multiplayer-coop-guide | 3470 | 4 | 0.12% | 11.2 | 0.44% | 0.26 | can you play big walk with 2 players | 改 title/description |
| /guides/hidden-secrets-guide | 2043 | 25 | 1.22% | 9.9 | 0.89% | 1.38 | big walk how many gourds | — |
| /guides/controls-guide | 2030 | 18 | 0.89% | 7.4 | 0.89% | 1.00 | big walk controls | — |
| /guides/inventory-carrying-guide | 1147 | 5 | 0.44% | 12.0 | 0.44% | 1.00 | is there an inventory in big walk | — |
| /guides/puzzles-guide | 913 | 8 | 0.88% | 24.8 | 0.51% | 1.73 | big walk puzzles | — |
| /guides/beginner-guide | 655 | 2 | 0.31% | 21.3 | 0.51% | 0.60 | how to play big walk | — |
| / | 435 | 4 | 0.92% | 13.7 | 0.44% | 2.11 | big walk wiki | — |
| /guides/island-exploration-guide | 272 | 2 | 0.74% | 16.3 | 0.44% | 1.69 | big walk island | — |
| /guides/tools-guide | 258 | 0 | 0.00% | 14.7 | 0.44% | 0.00 | walkie talkie vs laser pointer | 改 title/description |
| /guides/how-long-to-beat | 180 | 0 | 0.00% | 8.3 | 0.89% | 0.00 | give an estimation | 改 title/description |
| /faq | 166 | 0 | 0.00% | 35.1 | 0.51% | 0.00 | big walk faq | 改 title/description |
| /guides/walkthrough-guide | 141 | 1 | 0.71% | 24.3 | 0.51% | 1.40 | — | — |

