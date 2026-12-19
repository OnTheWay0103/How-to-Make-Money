# Go-Go Town! Wiki（gotownwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-21 → 2026-12-18（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/beginner-guide | 2965 | 52 | 1.75% | 7.4 | 1.41% | 1.24 | go go town | — |
| /guides/coop-multiplayer-guide | 2693 | 45 | 1.67% | 4.4 | 1.41% | 1.18 | go go town local co op | — |
| /guides/automation-guide | 1766 | 38 | 2.15% | 5.5 | 1.41% | 1.52 | go go town courier | — |
| /guides/best-layout-guide | 1589 | 124 | 7.80% | 5.9 | 1.41% | 5.52 | go go town layout ideas | — |
| /guides/crafting-production-guide | 1211 | 14 | 1.16% | 6.4 | 1.41% | 0.82 | industry refiners go go town | — |
| /guides/building-unlock-guide | 955 | 10 | 1.05% | 8.9 | 1.41% | 0.74 | paper ream go go town | — |
| / | 505 | 11 | 2.18% | 12.9 | — | — | go go town wiki | 样本不足 |
| /guides/one-point-zero-update-guide | 478 | 3 | 0.63% | 7.8 | 1.41% | 0.44 | go go town update | 改 title/description |
| /guides/faq-guide | 164 | 1 | 0.61% | 6.8 | 1.41% | 0.43 | go go town | 改 title/description |

