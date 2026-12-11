# Go-Go Town! Wiki（gotownwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-13 → 2026-12-10（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/beginner-guide | 3566 | 54 | 1.51% | 7.2 | 1.29% | 1.18 | go go town | — |
| /guides/coop-multiplayer-guide | 2818 | 45 | 1.60% | 4.7 | 1.29% | 1.24 | go go town coop | — |
| /guides/automation-guide | 1857 | 40 | 2.15% | 5.5 | 1.29% | 1.67 | go go town courier | — |
| /guides/best-layout-guide | 1527 | 119 | 7.79% | 6.1 | 1.29% | 6.05 | go go town layout ideas | — |
| /guides/crafting-production-guide | 1035 | 11 | 1.06% | 5.8 | 1.29% | 0.82 | industry refiners go go town | — |
| /guides/building-unlock-guide | 913 | 4 | 0.44% | 8.7 | 1.29% | 0.34 | paper ream go go town | 改 title/description |
| / | 465 | 7 | 1.51% | 12.7 | — | — | go go town wiki | 样本不足 |
| /guides/one-point-zero-update-guide | 404 | 3 | 0.74% | 7.9 | 1.29% | 0.58 | go go town update | — |
| /guides/faq-guide | 224 | 0 | 0.00% | 6.8 | 1.29% | 0.00 | go go town | 改 title/description |

