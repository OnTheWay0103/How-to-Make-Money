# Go-Go Town! Wiki（gotownwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-26 → 2026-12-23（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/coop-multiplayer-guide | 2807 | 44 | 1.57% | 4.2 | 1.39% | 1.13 | go go town local co op | — |
| /guides/beginner-guide | 2799 | 48 | 1.71% | 7.6 | 1.39% | 1.23 | go go town wiki | — |
| /guides/automation-guide | 1861 | 42 | 2.26% | 5.4 | 1.39% | 1.62 | go go town courier | — |
| /guides/best-layout-guide | 1645 | 130 | 7.90% | 5.9 | 1.39% | 5.69 | go go town layout ideas | — |
| /guides/crafting-production-guide | 1202 | 11 | 0.92% | 6.4 | 1.39% | 0.66 | industry refiners go go town | — |
| /guides/building-unlock-guide | 936 | 13 | 1.39% | 8.7 | 1.39% | 1.00 | go go town wiki | — |
| /guides/one-point-zero-update-guide | 525 | 3 | 0.57% | 7.6 | 1.39% | 0.41 | go go town update | 改 title/description |
| / | 519 | 10 | 1.93% | 12.8 | — | — | go go town wiki | 样本不足 |
| /guides/faq-guide | 202 | 1 | 0.50% | 6.5 | 1.39% | 0.36 | is go go town cross platform | 改 title/description |
| /guides/treasure-hunting-guide | 104 | 0 | 0.00% | 6.5 | 1.39% | 0.00 | — | 改 title/description |

