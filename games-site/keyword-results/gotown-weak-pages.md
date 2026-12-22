# Go-Go Town! Wiki（gotownwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-24 → 2026-12-21（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/beginner-guide | 2873 | 49 | 1.71% | 7.5 | 1.41% | 1.21 | go go town | — |
| /guides/coop-multiplayer-guide | 2748 | 45 | 1.64% | 4.3 | 1.41% | 1.17 | go go town local co op | — |
| /guides/automation-guide | 1805 | 41 | 2.27% | 5.5 | 1.41% | 1.62 | go go town courier | — |
| /guides/best-layout-guide | 1612 | 130 | 8.06% | 5.9 | 1.41% | 5.74 | go go town layout ideas | — |
| /guides/crafting-production-guide | 1203 | 11 | 0.91% | 6.4 | 1.41% | 0.65 | industry refiners go go town | — |
| /guides/building-unlock-guide | 938 | 11 | 1.17% | 8.8 | 1.41% | 0.83 | go go town wiki | — |
| /guides/one-point-zero-update-guide | 521 | 3 | 0.58% | 7.7 | 1.41% | 0.41 | go go town update | 改 title/description |
| / | 505 | 10 | 1.98% | 13.0 | — | — | go go town wiki | 样本不足 |
| /guides/faq-guide | 163 | 1 | 0.61% | 6.6 | 1.41% | 0.44 | — | 改 title/description |

