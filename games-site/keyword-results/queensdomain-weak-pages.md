# Queen（queensdomainwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-24 → 2026-12-21（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/tower-of-knowledge-walkthrough | 11606 | 75 | 0.65% | 7.8 | 0.51% | 1.26 | queens domain tower of knowledge | — |
| /guides/endings-and-achievements | 7944 | 14 | 0.18% | 8.3 | 0.51% | 0.34 | queens domain endings | 改 title/description |
| /guides/all-bosses | 7008 | 52 | 0.74% | 7.4 | 0.51% | 1.44 | queens domain whale boss | — |
| /guides/map-and-treasure-rooms | 4563 | 128 | 2.81% | 8.0 | 0.51% | 5.46 | queens domain all chests | — |
| /guides/silver-skulls-and-mementos | 3152 | 49 | 1.55% | 7.8 | 0.51% | 3.03 | queens domain silver skulls | — |
| /guides/beginner-guide | 2804 | 22 | 0.78% | 8.2 | 0.51% | 1.53 | queens domain how to dodge | — |
| /guides/deimpo-mausoleum-walkthrough | 2362 | 9 | 0.38% | 7.9 | 0.51% | 0.74 | queens domain mausoleum | — |
| /guides/ancient-world-walkthrough | 2256 | 8 | 0.35% | 8.2 | 0.51% | 0.69 | queens domain ancient world | — |
| /guides/shop-and-ancient-coins | 2126 | 8 | 0.38% | 7.1 | 0.51% | 0.73 | queens domain ancient coin farm | — |
| /tier-list | 1550 | 34 | 2.19% | 8.4 | 0.51% | 4.27 | queens domain what to buy first | — |
| /guides/key-items-and-lenses | 543 | 1 | 0.18% | 9.6 | 0.51% | 0.36 | queens domain shop key | 改 title/description |
| /guides/siraatsu-castle-walkthrough | 349 | 0 | 0.00% | 7.7 | 0.51% | 0.00 | queen's domain castle | 改 title/description |

