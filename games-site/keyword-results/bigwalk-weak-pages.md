# Big Walk Wiki（bigwalkwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-07 → 2026-12-04（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/controls-guide | 2015 | 29 | 1.44% | 6.2 | 0.38% | 3.82 | big walk controls | — |
| /guides/multiplayer-coop-guide | 1767 | 2 | 0.11% | 9.4 | 0.38% | 0.30 | can you play big walk with 2 players | 改 title/description |
| /guides/hidden-secrets-guide | 1511 | 13 | 0.86% | 6.8 | 0.38% | 2.28 | big walk how many gourds | — |
| /guides/inventory-carrying-guide | 796 | 3 | 0.38% | 6.9 | 0.38% | 1.00 | is there an inventory in big walk | — |
| / | 318 | 4 | 1.26% | 14.7 | — | — | big walk wiki | 样本不足 |
| /faq | 249 | 1 | 0.40% | 14.6 | — | — | big walk faq | 样本不足 |
| /guides/island-exploration-guide | 193 | 1 | 0.52% | 8.4 | 0.38% | 1.37 | big walk island | — |
| /guides/how-long-to-beat | 147 | 0 | 0.00% | 7.7 | 0.38% | 0.00 | — | 改 title/description |
| /guides/tools-guide | 145 | 0 | 0.00% | 6.7 | 0.38% | 0.00 | walkie talkie vs laser pointer | 改 title/description |

