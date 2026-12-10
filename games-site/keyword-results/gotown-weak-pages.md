# Go-Go Town! Wiki（gotownwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-12 → 2026-12-09（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/beginner-guide | 3703 | 58 | 1.57% | 7.0 | 1.27% | 1.24 | go go town | — |
| /guides/coop-multiplayer-guide | 2813 | 48 | 1.71% | 4.7 | 1.27% | 1.35 | go go town coop | — |
| /guides/automation-guide | 1859 | 37 | 1.99% | 5.4 | 1.27% | 1.57 | go go town courier | — |
| /guides/best-layout-guide | 1531 | 125 | 8.16% | 6.0 | 1.27% | 6.45 | go go town layout ideas | — |
| /guides/crafting-production-guide | 1035 | 10 | 0.97% | 5.7 | 1.27% | 0.76 | industry refiners go go town | — |
| /guides/building-unlock-guide | 900 | 7 | 0.78% | 8.4 | 1.27% | 0.61 | paper ream go go town | — |
| / | 444 | 6 | 1.35% | 12.3 | — | — | go go town wiki | 样本不足 |
| /guides/one-point-zero-update-guide | 375 | 3 | 0.80% | 7.6 | 1.27% | 0.63 | go go town update | — |
| /guides/faq-guide | 218 | 1 | 0.46% | 6.6 | 1.27% | 0.36 | go go town | 改 title/description |

