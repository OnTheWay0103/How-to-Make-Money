# Queen（queensdomainwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-10 → 2026-12-07（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/tower-of-knowledge-walkthrough | 4470 | 21 | 0.47% | 8.6 | 0.69% | 0.68 | queens domain tower of knowledge | — |
| /guides/endings-and-achievements | 3021 | 7 | 0.23% | 8.4 | 0.69% | 0.34 | queens domain ending 2 | 改 title/description |
| /guides/all-bosses | 2468 | 19 | 0.77% | 7.9 | 0.69% | 1.12 | queens domain whale boss | — |
| /guides/map-and-treasure-rooms | 1918 | 20 | 1.04% | 9.1 | 0.69% | 1.51 | queens domain all chests | — |
| /guides/beginner-guide | 1161 | 8 | 0.69% | 8.5 | 0.69% | 1.00 | queens domain initiate emergency shutdown | — |
| /tier-list | 762 | 19 | 2.49% | 8.8 | 0.69% | 3.62 | queens domain tier list | — |
| / | 711 | 8 | 1.13% | 9.9 | 0.69% | 1.63 | queen's domain wiki | — |
| /guides/silver-skulls-and-mementos | 602 | 4 | 0.66% | 7.9 | 0.69% | 0.96 | queens domain silver skulls | — |
| /guides/key-items-and-lenses | 122 | 0 | 0.00% | 9.7 | 0.69% | 0.00 | queens domain ancient world keys | 改 title/description |

