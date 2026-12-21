# Big Walk Wiki（bigwalkwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-23 → 2026-12-20（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/hidden-secrets-guide | 2441 | 36 | 1.47% | 9.2 | 0.98% | 1.51 | big walk gourds | — |
| /guides/controls-guide | 2354 | 23 | 0.98% | 7.3 | 0.98% | 1.00 | big walk controls | — |
| /guides/inventory-carrying-guide | 1320 | 6 | 0.45% | 11.3 | 0.40% | 1.15 | big walk inventory | — |
| /guides/puzzles-guide | 982 | 8 | 0.81% | 23.9 | 0.74% | 1.10 | big walk puzzles | — |
| / | 420 | 3 | 0.71% | 13.0 | 0.40% | 1.80 | big walk wiki | — |
| /guides/island-exploration-guide | 296 | 1 | 0.34% | 15.9 | 0.40% | 0.85 | big walk island | — |
| /guides/tools-guide | 275 | 0 | 0.00% | 14.3 | 0.40% | 0.00 | laser pointer vs walkie talkie | 改 title/description |
| /guides/how-long-to-beat | 221 | 0 | 0.00% | 8.2 | 0.98% | 0.00 | give an estimation | 改 title/description |
| /faq | 160 | 0 | 0.00% | 34.0 | 0.74% | 0.00 | big walk faq | 改 title/description |
| /guides/walkthrough-guide | 135 | 1 | 0.74% | 25.0 | 0.74% | 1.00 | — | — |

