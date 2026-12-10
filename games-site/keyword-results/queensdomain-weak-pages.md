# Queen（queensdomainwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-12 → 2026-12-09（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/tower-of-knowledge-walkthrough | 5306 | 27 | 0.51% | 8.6 | 0.60% | 0.85 | queens domain tower of knowledge | — |
| /guides/endings-and-achievements | 3603 | 9 | 0.25% | 8.4 | 0.60% | 0.42 | queens domain endings | 改 title/description |
| /guides/all-bosses | 2860 | 23 | 0.80% | 7.9 | 0.60% | 1.35 | queens domain whale boss | — |
| /guides/silver-skulls-and-mementos | 2645 | 41 | 1.55% | 7.8 | 0.60% | 2.60 | queens domain silver skulls | — |
| /guides/map-and-treasure-rooms | 2303 | 44 | 1.91% | 8.9 | 0.60% | 3.21 | queens domain all chests | — |
| /guides/beginner-guide | 1319 | 8 | 0.61% | 8.6 | 0.60% | 1.02 | queens domain initiate emergency shutdown | — |
| /tier-list | 845 | 19 | 2.25% | 8.8 | 0.60% | 3.78 | queens domain tier list | — |
| / | 771 | 9 | 1.17% | 9.9 | 0.60% | 1.96 | queen's domain wiki | — |
| /guides/ancient-world-walkthrough | 676 | 2 | 0.30% | 8.7 | 0.60% | 0.50 | queens domain ancient world | 改 title/description |
| /guides/deimpo-mausoleum-walkthrough | 467 | 2 | 0.43% | 8.6 | 0.60% | 0.72 | queens domain mausoleum | — |
| /guides/shop-and-ancient-coins | 336 | 2 | 0.60% | 7.9 | 0.60% | 1.00 | queens domain shop what to buy | — |
| /guides/key-items-and-lenses | 240 | 0 | 0.00% | 9.7 | 0.60% | 0.00 | queens domain ancient world keys | 改 title/description |
| /guides/siraatsu-castle-walkthrough | 223 | 0 | 0.00% | 8.3 | 0.60% | 0.00 | queen's domain castle | 改 title/description |

