# Queen（queensdomainwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-29 → 2026-12-26（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/tower-of-knowledge-walkthrough | 13078 | 83 | 0.63% | 7.8 | 0.50% | 1.26 | queens domain tower of knowledge | — |
| /guides/all-bosses | 10245 | 56 | 0.55% | 7.6 | 0.50% | 1.09 | queens domain whale boss | — |
| /guides/endings-and-achievements | 9486 | 16 | 0.17% | 8.3 | 0.50% | 0.34 | queens domain endings | 改 title/description |
| /guides/silver-skulls-and-mementos | 8930 | 79 | 0.88% | 7.4 | 0.50% | 1.76 | queens domain silver skulls | — |
| /guides/map-and-treasure-rooms | 6208 | 147 | 2.37% | 8.0 | 0.50% | 4.71 | queens domain all chests | — |
| /guides/shop-and-ancient-coins | 3521 | 16 | 0.45% | 7.1 | 0.50% | 0.90 | queens domain money farm | — |
| /guides/beginner-guide | 3073 | 22 | 0.72% | 8.2 | 0.50% | 1.42 | queens domain resting | — |
| /guides/deimpo-mausoleum-walkthrough | 2836 | 13 | 0.46% | 7.9 | 0.50% | 0.91 | queens domain mausoleum | — |
| /guides/ancient-world-walkthrough | 2387 | 10 | 0.42% | 8.3 | 0.50% | 0.83 | queens domain ancient world | — |
| /tier-list | 1735 | 32 | 1.84% | 8.3 | 0.50% | 3.67 | queens domain what to buy first | — |
| /guides/key-items-and-lenses | 580 | 1 | 0.17% | 9.5 | 0.50% | 0.34 | queens domain shop key | 改 title/description |
| /guides/siraatsu-castle-walkthrough | 431 | 0 | 0.00% | 7.7 | 0.50% | 0.00 | queen's domain castle | 改 title/description |

