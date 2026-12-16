# Big Walk Wiki（bigwalkwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-18 → 2026-12-15（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/multiplayer-coop-guide | 3726 | 4 | 0.11% | 11.0 | 0.34% | 0.32 | can you play big walk with 2 players | 改 title/description |
| /guides/hidden-secrets-guide | 2125 | 28 | 1.32% | 9.7 | 0.86% | 1.54 | big walk how many gourds | — |
| /guides/controls-guide | 2100 | 18 | 0.86% | 7.4 | 0.86% | 1.00 | big walk controls | — |
| /guides/inventory-carrying-guide | 1190 | 4 | 0.34% | 11.8 | 0.34% | 1.00 | is there an inventory in big walk | — |
| /guides/puzzles-guide | 948 | 8 | 0.84% | 24.1 | 0.69% | 1.22 | big walk puzzles | — |
| / | 452 | 4 | 0.88% | 13.3 | 0.34% | 2.63 | big walk wiki | — |
| /guides/island-exploration-guide | 280 | 2 | 0.71% | 16.0 | 0.34% | 2.13 | big walk island | — |
| /guides/tools-guide | 258 | 0 | 0.00% | 14.6 | 0.34% | 0.00 | walkie talkie vs laser pointer | 改 title/description |
| /guides/how-long-to-beat | 184 | 0 | 0.00% | 8.3 | 0.86% | 0.00 | give an estimation | 改 title/description |
| /faq | 168 | 0 | 0.00% | 34.9 | 0.69% | 0.00 | big walk faq | 改 title/description |
| /guides/walkthrough-guide | 144 | 1 | 0.69% | 24.0 | 0.69% | 1.00 | — | — |

