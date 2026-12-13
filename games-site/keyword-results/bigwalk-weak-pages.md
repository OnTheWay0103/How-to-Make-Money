# Big Walk Wiki（bigwalkwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-15 → 2026-12-12（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/multiplayer-coop-guide | 3197 | 2 | 0.06% | 11.5 | 0.37% | 0.17 | can you play big walk with 2 players | 改 title/description |
| /guides/controls-guide | 2046 | 19 | 0.93% | 7.4 | — | — | big walk controls | 样本不足 |
| /guides/inventory-carrying-guide | 1084 | 4 | 0.37% | 12.3 | 0.37% | 1.00 | is there an inventory in big walk | — |
| /guides/puzzles-guide | 909 | 8 | 0.88% | 25.0 | 0.50% | 1.75 | big walk puzzles | — |
| /guides/beginner-guide | 609 | 2 | 0.33% | 22.4 | 0.50% | 0.65 | how to play big walk | — |
| / | 416 | 4 | 0.96% | 13.9 | 0.37% | 2.61 | big walk wiki | — |
| /guides/island-exploration-guide | 266 | 2 | 0.75% | 16.5 | 0.37% | 2.04 | big walk island | — |
| /guides/tools-guide | 250 | 0 | 0.00% | 14.9 | 0.37% | 0.00 | walkie talkie vs laser pointer | 改 title/description |
| /guides/how-long-to-beat | 171 | 0 | 0.00% | 8.4 | — | — | give an estimation | 样本不足 |
| /faq | 165 | 0 | 0.00% | 35.4 | 0.50% | 0.00 | big walk faq | 改 title/description |
| /guides/walkthrough-guide | 148 | 1 | 0.68% | 23.5 | 0.50% | 1.35 | — | — |

