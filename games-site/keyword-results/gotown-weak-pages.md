# Go-Go Town! Wiki（gotownwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-29 → 2026-12-26（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/coop-multiplayer-guide | 2887 | 47 | 1.63% | 4.1 | 1.30% | 1.25 | go go town multiplayer | — |
| /guides/beginner-guide | 2587 | 39 | 1.51% | 7.6 | 1.30% | 1.16 | go go town wiki | — |
| /guides/automation-guide | 1960 | 45 | 2.30% | 5.4 | 1.30% | 1.77 | go go town courier | — |
| /guides/best-layout-guide | 1668 | 125 | 7.49% | 5.9 | 1.30% | 5.77 | go go town layout ideas | — |
| /guides/crafting-production-guide | 1250 | 9 | 0.72% | 6.6 | 1.30% | 0.55 | go go town paper ream | — |
| /guides/building-unlock-guide | 924 | 12 | 1.30% | 8.6 | 1.30% | 1.00 | gogo town wiki | — |
| / | 521 | 9 | 1.73% | 12.6 | — | — | go go town wiki | 样本不足 |
| /guides/one-point-zero-update-guide | 515 | 2 | 0.39% | 7.5 | 1.30% | 0.30 | go go town update | 改 title/description |
| /guides/faq-guide | 368 | 3 | 0.82% | 6.8 | 1.30% | 0.63 | go-go town playstation 5 store | — |
| /guides/treasure-hunting-guide | 149 | 0 | 0.00% | 7.0 | 1.30% | 0.00 | — | 改 title/description |

