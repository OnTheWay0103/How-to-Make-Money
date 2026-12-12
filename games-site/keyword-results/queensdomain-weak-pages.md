# Queen（queensdomainwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-14 → 2026-12-11（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/tower-of-knowledge-walkthrough | 5638 | 28 | 0.50% | 8.6 | 0.58% | 0.85 | queens domain tower of knowledge | — |
| /guides/endings-and-achievements | 3755 | 9 | 0.24% | 8.5 | 0.58% | 0.41 | queens domain endings | 改 title/description |
| /guides/silver-skulls-and-mementos | 3092 | 49 | 1.58% | 7.8 | 0.58% | 2.72 | queens domain silver skulls | — |
| /guides/all-bosses | 2982 | 23 | 0.77% | 7.9 | 0.58% | 1.33 | queens domain whale boss | — |
| /guides/map-and-treasure-rooms | 2457 | 44 | 1.79% | 8.8 | 0.58% | 3.08 | queens domain all chests | — |
| /guides/beginner-guide | 1375 | 8 | 0.58% | 8.7 | 0.58% | 1.00 | queens domain initiate emergency shutdown | — |
| /guides/ancient-world-walkthrough | 961 | 2 | 0.21% | 8.7 | 0.58% | 0.36 | queens domain ancient world | 改 title/description |
| /tier-list | 883 | 19 | 2.15% | 8.7 | 0.58% | 3.70 | queens domain tier list | — |
| / | 785 | 9 | 1.15% | 10.0 | 0.58% | 1.97 | queen's domain wiki | — |
| /guides/deimpo-mausoleum-walkthrough | 687 | 4 | 0.58% | 8.4 | 0.58% | 1.00 | queens domain mausoleum | — |
| /guides/shop-and-ancient-coins | 477 | 2 | 0.42% | 7.9 | 0.58% | 0.72 | queens domain shop | — |
| /guides/siraatsu-castle-walkthrough | 316 | 0 | 0.00% | 7.9 | 0.58% | 0.00 | queen's domain castle | 改 title/description |
| /guides/key-items-and-lenses | 303 | 0 | 0.00% | 9.7 | 0.58% | 0.00 | queens domain ancient world keys | 改 title/description |

