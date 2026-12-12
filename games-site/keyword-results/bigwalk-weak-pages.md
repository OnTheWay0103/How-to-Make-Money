# Big Walk Wiki（bigwalkwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-14 → 2026-12-11（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/multiplayer-coop-guide | 2728 | 2 | 0.07% | 12.0 | 0.29% | 0.26 | can you play big walk with 2 players | 改 title/description |
| /guides/controls-guide | 1978 | 18 | 0.91% | 7.5 | — | — | big walk controls | 样本不足 |
| /guides/inventory-carrying-guide | 1048 | 3 | 0.29% | 12.5 | 0.29% | 1.00 | is there an inventory in big walk | — |
| /guides/puzzles-guide | 879 | 5 | 0.57% | 25.6 | 0.37% | 1.52 | big walk puzzles | — |
| /guides/beginner-guide | 552 | 1 | 0.18% | 23.6 | 0.37% | 0.48 | big walk day night cycle | 改 title/description |
| / | 353 | 4 | 1.13% | 15.3 | 0.29% | 3.96 | big walk wiki | — |
| /guides/tools-guide | 250 | 0 | 0.00% | 15.2 | 0.29% | 0.00 | walkie talkie vs laser pointer | 改 title/description |
| /guides/island-exploration-guide | 242 | 2 | 0.83% | 17.6 | 0.29% | 2.89 | big walk island | — |
| /guides/how-long-to-beat | 167 | 0 | 0.00% | 8.6 | — | — | give an estimation | 样本不足 |
| /faq | 162 | 0 | 0.00% | 35.5 | 0.37% | 0.00 | big walk faq | 改 title/description |
| /guides/walkthrough-guide | 146 | 1 | 0.68% | 23.7 | 0.37% | 1.83 | — | — |

