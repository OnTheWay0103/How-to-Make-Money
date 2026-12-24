# Queen（queensdomainwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-26 → 2026-12-23（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/tower-of-knowledge-walkthrough | 12799 | 82 | 0.64% | 7.8 | 0.54% | 1.19 | queens domain tower of knowledge | — |
| /guides/all-bosses | 9062 | 57 | 0.63% | 7.5 | 0.54% | 1.17 | queens domain whale boss | — |
| /guides/endings-and-achievements | 9047 | 17 | 0.19% | 8.3 | 0.54% | 0.35 | queens domain endings | 改 title/description |
| /guides/silver-skulls-and-mementos | 5488 | 61 | 1.11% | 7.3 | 0.54% | 2.07 | queens domain silver skulls | — |
| /guides/map-and-treasure-rooms | 5280 | 139 | 2.63% | 8.0 | 0.54% | 4.89 | queens domain all chests | — |
| /guides/beginner-guide | 3123 | 23 | 0.74% | 8.2 | 0.54% | 1.37 | queens domain how to dodge | — |
| /guides/shop-and-ancient-coins | 2738 | 11 | 0.40% | 7.0 | 0.54% | 0.75 | queens domain ancient coin farm | — |
| /guides/deimpo-mausoleum-walkthrough | 2460 | 11 | 0.45% | 7.9 | 0.54% | 0.83 | queens domain mausoleum | — |
| /guides/ancient-world-walkthrough | 2266 | 8 | 0.35% | 8.2 | 0.54% | 0.66 | queens domain ancient world | — |
| /tier-list | 1748 | 38 | 2.17% | 8.3 | 0.54% | 4.04 | queens domain what to buy first | — |
| /guides/key-items-and-lenses | 561 | 1 | 0.18% | 9.5 | 0.54% | 0.33 | queens domain shop key | 改 title/description |
| /guides/siraatsu-castle-walkthrough | 372 | 0 | 0.00% | 7.7 | 0.54% | 0.00 | queen's domain castle | 改 title/description |

