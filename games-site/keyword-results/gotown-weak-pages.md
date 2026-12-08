# Go-Go Town! Wiki（gotownwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-09 → 2026-12-06（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/beginner-guide | 3964 | 60 | 1.51% | 6.9 | 1.40% | 1.08 | go go town | — |
| /guides/coop-multiplayer-guide | 2890 | 51 | 1.76% | 4.6 | 1.40% | 1.26 | go go town local co op | — |
| /guides/automation-guide | 1938 | 37 | 1.91% | 5.1 | 1.40% | 1.37 | go go town courier | — |
| /guides/best-layout-guide | 1550 | 128 | 8.26% | 5.7 | 1.40% | 5.90 | go go town layout ideas | — |
| /guides/crafting-production-guide | 1060 | 10 | 0.94% | 5.7 | 1.40% | 0.67 | industry refiners go go town | — |
| /guides/building-unlock-guide | 898 | 9 | 1.00% | 7.8 | 1.40% | 0.72 | paper ream go go town | — |
| / | 429 | 6 | 1.40% | 10.0 | 1.40% | 1.00 | go go town wiki | — |
| /guides/one-point-zero-update-guide | 380 | 3 | 0.79% | 7.3 | 1.40% | 0.56 | go go town update | — |
| /guides/faq-guide | 230 | 1 | 0.43% | 6.6 | 1.40% | 0.31 | go go town | 改 title/description |

