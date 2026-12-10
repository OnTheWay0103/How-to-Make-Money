# Big Walk Wiki（bigwalkwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-12 → 2026-12-09（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/multiplayer-coop-guide | 2333 | 2 | 0.09% | 11.8 | 0.39% | 0.22 | can you play big walk with 2 players | 改 title/description |
| /guides/controls-guide | 2007 | 20 | 1.00% | 7.1 | 1.00% | 1.00 | big walk controls | — |
| /guides/hidden-secrets-guide | 1863 | 19 | 1.02% | 9.7 | 1.00% | 1.02 | big walk how many gourds | — |
| /guides/inventory-carrying-guide | 1022 | 4 | 0.39% | 11.8 | 0.39% | 1.00 | is there an inventory in big walk | — |
| /guides/puzzles-guide | 820 | 5 | 0.61% | 23.5 | 0.57% | 1.08 | big walk puzzles | — |
| /guides/beginner-guide | 498 | 1 | 0.20% | 22.7 | 0.57% | 0.36 | big walk day night cycle | 改 title/description |
| / | 347 | 4 | 1.15% | 15.8 | 0.39% | 2.95 | big walk wiki | — |
| /guides/tools-guide | 246 | 0 | 0.00% | 14.2 | 0.39% | 0.00 | walkie talkie vs laser pointer | 改 title/description |
| /guides/island-exploration-guide | 238 | 1 | 0.42% | 16.2 | 0.39% | 1.07 | big walk island | — |
| /faq | 192 | 1 | 0.52% | 28.6 | 0.57% | 0.92 | big walk faq | — |
| /guides/how-long-to-beat | 152 | 0 | 0.00% | 8.6 | 1.00% | 0.00 | give an estimation | 改 title/description |
| /guides/walkthrough-guide | 144 | 1 | 0.69% | 22.3 | 0.57% | 1.23 | — | — |

