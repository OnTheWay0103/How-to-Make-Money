# Go-Go Town! Wiki（gotownwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-03 → 2026-12-30（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/beginner-guide | 2652 | 37 | 1.40% | 7.6 | 1.04% | 1.34 | go go town wiki | — |
| /guides/automation-guide | 2189 | 45 | 2.06% | 5.2 | 1.04% | 1.98 | go go town courier | — |
| /guides/best-layout-guide | 1728 | 129 | 7.47% | 5.7 | 1.04% | 7.18 | go go town layout ideas | — |
| /guides/crafting-production-guide | 1398 | 8 | 0.57% | 6.6 | 1.04% | 0.55 | go go town paper ream | — |
| /guides/building-unlock-guide | 1011 | 11 | 1.09% | 8.4 | 1.04% | 1.05 | bottle of purple go go town | — |
| /guides/faq-guide | 589 | 3 | 0.51% | 7.0 | 1.04% | 0.49 | go go town cross play | 改 title/description |
| / | 548 | 11 | 2.01% | 11.8 | — | — | go go town wiki | 样本不足 |
| /guides/one-point-zero-update-guide | 531 | 2 | 0.38% | 7.4 | 1.04% | 0.36 | go go town update | 改 title/description |
| /guides/progression-guide | 176 | 3 | 1.70% | 5.7 | 1.04% | 1.64 | go go town wiki | — |
| /guides/treasure-hunting-guide | 153 | 0 | 0.00% | 6.9 | 1.04% | 0.00 | — | 改 title/description |
| /guides/photo-mode-guide | 101 | 1 | 0.99% | 6.3 | 1.04% | 0.95 | controll | — |

