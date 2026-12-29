# Queen（queensdomainwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-01 → 2026-12-28（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/tower-of-knowledge-walkthrough | 12390 | 77 | 0.62% | 7.7 | 0.47% | 1.31 | queens domain tower of knowledge | — |
| /guides/all-bosses | 10171 | 52 | 0.51% | 7.6 | 0.47% | 1.08 | queens domain whale boss | — |
| /guides/silver-skulls-and-mementos | 9555 | 83 | 0.87% | 7.5 | 0.47% | 1.84 | queens domain silver skulls | — |
| /guides/endings-and-achievements | 9311 | 17 | 0.18% | 8.3 | 0.47% | 0.39 | queens domain endings | 改 title/description |
| /guides/map-and-treasure-rooms | 6065 | 143 | 2.36% | 7.9 | 0.47% | 4.98 | queen's domain all chests | — |
| /guides/shop-and-ancient-coins | 3718 | 16 | 0.43% | 7.2 | 0.47% | 0.91 | queens domain money farm | — |
| /guides/deimpo-mausoleum-walkthrough | 2987 | 13 | 0.44% | 7.9 | 0.47% | 0.92 | queens domain mausoleum | — |
| /guides/beginner-guide | 2842 | 21 | 0.74% | 8.2 | 0.47% | 1.56 | queens domain resting | — |
| /guides/ancient-world-walkthrough | 2440 | 10 | 0.41% | 8.3 | 0.47% | 0.87 | queens domain ancient world | — |
| /tier-list | 1585 | 27 | 1.70% | 8.2 | 0.47% | 3.60 | queens domain what to buy first | — |
| /guides/key-items-and-lenses | 594 | 1 | 0.17% | 9.4 | 0.47% | 0.36 | queens domain shop key | 改 title/description |
| /guides/siraatsu-castle-walkthrough | 455 | 0 | 0.00% | 7.6 | 0.47% | 0.00 | queen's domain castle | 改 title/description |

