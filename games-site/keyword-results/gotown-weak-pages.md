# Go-Go Town! Wiki（gotownwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-20 → 2026-12-17（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/beginner-guide | 3099 | 52 | 1.68% | 7.4 | 1.37% | 1.22 | go go town | — |
| /guides/coop-multiplayer-guide | 2707 | 46 | 1.70% | 4.4 | 1.37% | 1.24 | go go town local co op | — |
| /guides/automation-guide | 1790 | 37 | 2.07% | 5.5 | 1.37% | 1.51 | go go town courier | — |
| /guides/best-layout-guide | 1627 | 130 | 7.99% | 6.0 | 1.37% | 5.82 | go go town layout ideas | — |
| /guides/crafting-production-guide | 1220 | 13 | 1.07% | 6.4 | 1.37% | 0.78 | industry refiners go go town | — |
| /guides/building-unlock-guide | 973 | 10 | 1.03% | 8.8 | 1.37% | 0.75 | paper ream go go town | — |
| / | 494 | 11 | 2.23% | 13.0 | — | — | go go town wiki | 样本不足 |
| /guides/one-point-zero-update-guide | 446 | 2 | 0.45% | 8.0 | 1.37% | 0.33 | go go town update | 改 title/description |
| /guides/faq-guide | 178 | 1 | 0.56% | 6.8 | 1.37% | 0.41 | go go town | 改 title/description |

