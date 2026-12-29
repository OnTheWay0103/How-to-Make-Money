# Go-Go Town! Wiki（gotownwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-01 → 2026-12-28（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/beginner-guide | 2615 | 37 | 1.41% | 7.6 | 1.12% | 1.26 | go go town wiki | — |
| /guides/automation-guide | 2106 | 45 | 2.14% | 5.2 | 1.12% | 1.91 | go go town courier | — |
| /guides/best-layout-guide | 1691 | 127 | 7.51% | 5.7 | 1.12% | 6.71 | gogo town layout | — |
| /guides/crafting-production-guide | 1366 | 9 | 0.66% | 6.6 | 1.12% | 0.59 | go go town paper ream | — |
| /guides/building-unlock-guide | 983 | 11 | 1.12% | 8.4 | 1.12% | 1.00 | bottle of purple go go town | — |
| / | 544 | 11 | 2.02% | 12.1 | — | — | go go town wiki | 样本不足 |
| /guides/faq-guide | 523 | 3 | 0.57% | 6.9 | 1.12% | 0.51 | go-go town playstation 5 store | — |
| /guides/one-point-zero-update-guide | 522 | 2 | 0.38% | 7.4 | 1.12% | 0.34 | go go town update | 改 title/description |
| /guides/treasure-hunting-guide | 153 | 0 | 0.00% | 6.9 | 1.12% | 0.00 | — | 改 title/description |
| /guides/progression-guide | 133 | 3 | 2.26% | 5.6 | 1.12% | 2.02 | go go town wiki | — |

