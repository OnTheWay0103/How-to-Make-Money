# Big Walk Wiki（bigwalkwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-13 → 2026-12-10（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/multiplayer-coop-guide | 2487 | 2 | 0.08% | 12.4 | 0.38% | 0.21 | can you play big walk with 2 players | 改 title/description |
| /guides/controls-guide | 1983 | 18 | 0.91% | 7.5 | — | — | big walk controls | 样本不足 |
| /guides/inventory-carrying-guide | 1049 | 4 | 0.38% | 12.5 | 0.38% | 1.00 | is there an inventory in big walk | — |
| /guides/puzzles-guide | 860 | 5 | 0.58% | 25.4 | 0.38% | 1.51 | big walk puzzles | — |
| /guides/beginner-guide | 533 | 1 | 0.19% | 24.0 | 0.38% | 0.49 | big walk day night cycle | 改 title/description |
| / | 324 | 4 | 1.23% | 16.1 | 0.38% | 3.24 | big walk wiki | — |
| /guides/tools-guide | 253 | 0 | 0.00% | 15.1 | 0.38% | 0.00 | walkie talkie vs laser pointer | 改 title/description |
| /guides/island-exploration-guide | 225 | 1 | 0.44% | 18.2 | 0.38% | 1.17 | big walk island | — |
| /faq | 159 | 0 | 0.00% | 36.2 | 0.38% | 0.00 | big walk faq | 改 title/description |
| /guides/how-long-to-beat | 151 | 0 | 0.00% | 8.7 | — | — | give an estimation | 样本不足 |
| /guides/walkthrough-guide | 140 | 1 | 0.71% | 24.4 | 0.38% | 1.86 | — | — |

