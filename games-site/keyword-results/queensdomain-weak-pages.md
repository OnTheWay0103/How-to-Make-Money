# Queen（queensdomainwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-14 → 2026-12-11（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/tower-of-knowledge-walkthrough | 6007 | 30 | 0.50% | 8.5 | 0.56% | 0.90 | queens domain tower of knowledge | — |
| /guides/endings-and-achievements | 3904 | 10 | 0.26% | 8.4 | 0.56% | 0.46 | queens domain endings | 改 title/description |
| /guides/silver-skulls-and-mementos | 3096 | 49 | 1.58% | 7.8 | 0.56% | 2.85 | queens domain silver skulls | — |
| /guides/all-bosses | 3093 | 24 | 0.78% | 7.8 | 0.56% | 1.40 | queens domain whale boss | — |
| /guides/map-and-treasure-rooms | 2566 | 47 | 1.83% | 8.7 | 0.56% | 3.30 | queens domain all chests | — |
| /guides/beginner-guide | 1424 | 8 | 0.56% | 8.7 | 0.56% | 1.01 | queens domain initiate emergency shutdown | — |
| /guides/ancient-world-walkthrough | 1201 | 3 | 0.25% | 8.6 | 0.56% | 0.45 | queens domain ancient world | 改 title/description |
| /tier-list | 922 | 19 | 2.06% | 8.7 | 0.56% | 3.71 | queens domain tier list | — |
| /guides/deimpo-mausoleum-walkthrough | 900 | 5 | 0.56% | 8.2 | 0.56% | 1.00 | queens domain mausoleum | — |
| / | 800 | 9 | 1.13% | 10.0 | 0.56% | 2.02 | queen's domain wiki | — |
| /guides/shop-and-ancient-coins | 596 | 2 | 0.34% | 7.6 | 0.56% | 0.60 | queens domain shop | — |
| /guides/key-items-and-lenses | 354 | 0 | 0.00% | 10.0 | 0.56% | 0.00 | queen's domain green key | 改 title/description |
| /guides/siraatsu-castle-walkthrough | 322 | 0 | 0.00% | 7.8 | 0.56% | 0.00 | queen's domain castle | 改 title/description |

