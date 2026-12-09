# Queen（queensdomainwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-11 → 2026-12-08（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/tower-of-knowledge-walkthrough | 4935 | 25 | 0.51% | 8.6 | 0.52% | 0.97 | queens domain tower of knowledge | — |
| /guides/endings-and-achievements | 3417 | 9 | 0.26% | 8.4 | 0.52% | 0.50 | queens domain ending 2 | — |
| /guides/all-bosses | 2721 | 21 | 0.77% | 7.9 | 0.52% | 1.47 | queens domain whale boss | — |
| /guides/map-and-treasure-rooms | 2095 | 36 | 1.72% | 9.0 | 0.52% | 3.28 | queens domain all chests | — |
| /guides/silver-skulls-and-mementos | 1713 | 18 | 1.05% | 7.9 | 0.52% | 2.01 | queens domain silver skulls | — |
| /guides/beginner-guide | 1241 | 8 | 0.64% | 8.6 | 0.52% | 1.23 | queens domain initiate emergency shutdown | — |
| /tier-list | 811 | 19 | 2.34% | 8.8 | 0.52% | 4.47 | queens domain tier list | — |
| / | 751 | 9 | 1.20% | 9.9 | 0.52% | 2.29 | queen's domain wiki | — |
| /guides/ancient-world-walkthrough | 356 | 1 | 0.28% | 8.7 | 0.52% | 0.54 | queens domain ancient world | — |
| /guides/deimpo-mausoleum-walkthrough | 264 | 1 | 0.38% | 8.8 | 0.52% | 0.72 | queens domain mausoleum | — |
| /guides/shop-and-ancient-coins | 191 | 1 | 0.52% | 7.8 | 0.52% | 1.00 | queens domain shop | — |
| /guides/key-items-and-lenses | 176 | 0 | 0.00% | 9.7 | 0.52% | 0.00 | queens domain ancient world keys | 改 title/description |
| /guides/siraatsu-castle-walkthrough | 107 | 0 | 0.00% | 8.2 | 0.52% | 0.00 | queens domain castle | 改 title/description |

