# Go-Go Town! Wiki（gotownwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-19 → 2026-12-16（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/beginner-guide | 3163 | 53 | 1.68% | 7.4 | 1.34% | 1.25 | go go town | — |
| /guides/coop-multiplayer-guide | 2714 | 47 | 1.73% | 4.4 | 1.34% | 1.29 | go go town local co op | — |
| /guides/automation-guide | 1783 | 39 | 2.19% | 5.5 | 1.34% | 1.63 | go go town courier | — |
| /guides/best-layout-guide | 1603 | 127 | 7.92% | 6.0 | 1.34% | 5.91 | go go town layout ideas | — |
| /guides/crafting-production-guide | 1191 | 12 | 1.01% | 6.3 | 1.34% | 0.75 | industry refiners go go town | — |
| /guides/building-unlock-guide | 944 | 9 | 0.95% | 8.8 | 1.34% | 0.71 | paper ream go go town | — |
| / | 488 | 11 | 2.25% | 12.6 | — | — | go go town wiki | 样本不足 |
| /guides/one-point-zero-update-guide | 433 | 2 | 0.46% | 8.2 | 1.34% | 0.34 | go go town update | 改 title/description |
| /guides/faq-guide | 184 | 1 | 0.54% | 6.8 | 1.34% | 0.41 | go go town | 改 title/description |

