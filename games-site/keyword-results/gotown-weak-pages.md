# Go-Go Town! Wiki（gotownwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-17 → 2026-12-14（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/beginner-guide | 3203 | 50 | 1.56% | 7.4 | 1.28% | 1.22 | go go town | — |
| /guides/coop-multiplayer-guide | 2700 | 40 | 1.48% | 4.6 | 1.28% | 1.16 | go go town local co op | — |
| /guides/automation-guide | 1790 | 40 | 2.23% | 5.5 | 1.28% | 1.74 | go go town courier | — |
| /guides/best-layout-guide | 1561 | 120 | 7.69% | 6.0 | 1.28% | 6.00 | go go town layout ideas | — |
| /guides/crafting-production-guide | 1108 | 12 | 1.08% | 6.2 | 1.28% | 0.84 | industry refiners go go town | — |
| /guides/building-unlock-guide | 909 | 7 | 0.77% | 8.7 | 1.28% | 0.60 | paper ream go go town | — |
| / | 470 | 10 | 2.13% | 12.9 | — | — | go go town wiki | 样本不足 |
| /guides/one-point-zero-update-guide | 426 | 3 | 0.70% | 8.1 | 1.28% | 0.55 | go go town update | — |
| /guides/faq-guide | 205 | 1 | 0.49% | 6.9 | 1.28% | 0.38 | go go town | 改 title/description |

