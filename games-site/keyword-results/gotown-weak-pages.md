# Go-Go Town! Wiki（gotownwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-06 → 2026-12-03（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/beginner-guide | 4307 | 63 | 1.46% | 6.6 | 1.46% | 1.00 | go go town | — |
| /guides/coop-multiplayer-guide | 2786 | 60 | 2.15% | 4.4 | 1.46% | 1.47 | go go town multiplayer | — |
| /guides/automation-guide | 1992 | 40 | 2.01% | 4.9 | 1.46% | 1.37 | go go town courier | — |
| /guides/best-layout-guide | 1494 | 116 | 7.76% | 5.3 | 1.46% | 5.31 | go go town layout ideas | — |
| /guides/crafting-production-guide | 993 | 10 | 1.01% | 5.7 | 1.46% | 0.69 | industry refiners go go town | — |
| /guides/building-unlock-guide | 874 | 12 | 1.37% | 7.1 | 1.46% | 0.94 | go go town protein | — |
| / | 378 | 6 | 1.59% | 7.8 | 1.46% | 1.09 | go go town wiki | — |
| /guides/one-point-zero-update-guide | 356 | 3 | 0.84% | 6.6 | 1.46% | 0.58 | go go town update | — |
| /guides/faq-guide | 238 | 2 | 0.84% | 6.4 | 1.46% | 0.57 | go go town | — |

