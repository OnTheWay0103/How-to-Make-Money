# Go-Go Town! Wiki（gotownwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-30 → 2026-12-27（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/coop-multiplayer-guide | 2972 | 50 | 1.68% | 4.1 | 1.09% | 1.54 | go go town multiplayer | — |
| /guides/beginner-guide | 2588 | 37 | 1.43% | 7.7 | 1.09% | 1.31 | go go town wiki | — |
| /guides/automation-guide | 2016 | 44 | 2.18% | 5.3 | 1.09% | 2.00 | go go town courier | — |
| /guides/best-layout-guide | 1673 | 122 | 7.29% | 5.9 | 1.09% | 6.69 | go go town layout ideas | — |
| /guides/crafting-production-guide | 1297 | 9 | 0.69% | 6.5 | 1.09% | 0.64 | go go town paper ream | — |
| /guides/building-unlock-guide | 933 | 11 | 1.18% | 8.6 | 1.09% | 1.08 | bottle of purple go go town | — |
| / | 537 | 10 | 1.86% | 12.4 | — | — | go go town wiki | 样本不足 |
| /guides/one-point-zero-update-guide | 521 | 2 | 0.38% | 7.5 | 1.09% | 0.35 | go go town update | 改 title/description |
| /guides/faq-guide | 444 | 3 | 0.68% | 7.0 | 1.09% | 0.62 | go-go town playstation 5 store | — |
| /guides/treasure-hunting-guide | 153 | 0 | 0.00% | 6.9 | 1.09% | 0.00 | — | 改 title/description |
| /guides/photo-mode-guide | 100 | 1 | 1.00% | 6.4 | 1.09% | 0.92 | controll | — |

