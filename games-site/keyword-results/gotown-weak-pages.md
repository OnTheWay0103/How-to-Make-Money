# Go-Go Town! Wiki（gotownwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-11 → 2026-12-08（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/beginner-guide | 3770 | 58 | 1.54% | 6.9 | 1.29% | 1.19 | go go town | — |
| /guides/coop-multiplayer-guide | 2791 | 48 | 1.72% | 4.6 | 1.29% | 1.33 | go go town local co op | — |
| /guides/automation-guide | 1849 | 34 | 1.84% | 5.2 | 1.29% | 1.43 | go go town courier | — |
| /guides/best-layout-guide | 1497 | 125 | 8.35% | 5.7 | 1.29% | 6.47 | go go town layout ideas | — |
| /guides/crafting-production-guide | 1034 | 10 | 0.97% | 5.7 | 1.29% | 0.75 | industry refiners go go town | — |
| /guides/building-unlock-guide | 864 | 9 | 1.04% | 7.8 | 1.29% | 0.81 | paper ream go go town | — |
| /guides/one-point-zero-update-guide | 371 | 3 | 0.81% | 7.3 | 1.29% | 0.63 | go go town update | — |
| /guides/faq-guide | 222 | 1 | 0.45% | 6.7 | 1.29% | 0.35 | go go town | 改 title/description |

