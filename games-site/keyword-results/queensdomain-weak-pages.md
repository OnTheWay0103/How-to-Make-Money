# Queen（queensdomainwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-17 → 2026-12-14（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/tower-of-knowledge-walkthrough | 7740 | 50 | 0.65% | 8.1 | 0.49% | 1.32 | queens domain tower of knowledge | — |
| /guides/endings-and-achievements | 4769 | 10 | 0.21% | 8.4 | 0.49% | 0.43 | queens domain endings | 改 title/description |
| /guides/all-bosses | 3984 | 41 | 1.03% | 7.5 | 0.49% | 2.10 | queens domain whale boss | — |
| /guides/map-and-treasure-rooms | 3368 | 89 | 2.64% | 8.2 | 0.49% | 5.38 | queens domain all chests | — |
| /guides/silver-skulls-and-mementos | 3113 | 49 | 1.57% | 7.8 | 0.49% | 3.21 | queens domain silver skulls | — |
| /guides/deimpo-mausoleum-walkthrough | 2247 | 7 | 0.31% | 7.9 | 0.49% | 0.63 | queens domain mausoleum | — |
| /guides/beginner-guide | 1970 | 14 | 0.71% | 8.4 | 0.49% | 1.45 | queens domain how to dodge | — |
| /guides/ancient-world-walkthrough | 1947 | 6 | 0.31% | 8.3 | 0.49% | 0.63 | queens domain ancient world | — |
| /guides/shop-and-ancient-coins | 1191 | 4 | 0.34% | 7.1 | 0.49% | 0.68 | queens domain ancient coin farm | — |
| /tier-list | 1094 | 21 | 1.92% | 8.6 | 0.49% | 3.91 | queens domain what to buy first | — |
| /guides/key-items-and-lenses | 525 | 1 | 0.19% | 9.6 | 0.49% | 0.39 | queens domain shop key | 改 title/description |
| /guides/siraatsu-castle-walkthrough | 329 | 0 | 0.00% | 7.8 | 0.49% | 0.00 | queen's domain castle | 改 title/description |

