# Big Walk Wiki（bigwalkwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-24 → 2026-12-21（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/controls-guide | 2582 | 27 | 1.05% | 7.2 | 1.05% | 1.00 | big walk controls | — |
| /guides/hidden-secrets-guide | 2571 | 37 | 1.44% | 8.9 | 1.05% | 1.38 | big walk gourd | — |
| /guides/puzzles-guide | 965 | 8 | 0.83% | 24.1 | 0.00% | — | big walk puzzles | — |
| /guides/beginner-guide | 743 | 1 | 0.13% | 19.6 | 0.24% | 0.56 | how to play big walk | — |
| / | 405 | 3 | 0.74% | 12.8 | 0.24% | 3.11 | big walk wiki | — |
| /guides/island-exploration-guide | 292 | 1 | 0.34% | 15.6 | 0.24% | 1.44 | big walk island | — |
| /guides/tools-guide | 283 | 0 | 0.00% | 13.9 | 0.24% | 0.00 | laser pointer vs walkie talkie | 改 title/description |
| /guides/how-long-to-beat | 229 | 0 | 0.00% | 8.2 | 1.05% | 0.00 | give an estimation | 改 title/description |
| /faq | 162 | 0 | 0.00% | 33.0 | 0.00% | — | big walk faq | — |
| /guides/walkthrough-guide | 137 | 0 | 0.00% | 24.7 | 0.00% | — | — | — |

