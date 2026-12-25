# Go-Go Town! Wiki（gotownwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-27 → 2026-12-24（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/coop-multiplayer-guide | 2829 | 45 | 1.59% | 4.2 | 1.37% | 1.16 | go go town local co op | — |
| /guides/beginner-guide | 2755 | 46 | 1.67% | 7.6 | 1.37% | 1.22 | go go town wiki | — |
| /guides/automation-guide | 1897 | 42 | 2.21% | 5.4 | 1.37% | 1.61 | go go town courier | — |
| /guides/best-layout-guide | 1678 | 132 | 7.87% | 5.8 | 1.37% | 5.74 | go go town layout ideas | — |
| /guides/crafting-production-guide | 1223 | 11 | 0.90% | 6.4 | 1.37% | 0.66 | go go town paper ream | — |
| /guides/building-unlock-guide | 948 | 13 | 1.37% | 8.6 | 1.37% | 1.00 | go go town wiki | — |
| / | 524 | 10 | 1.91% | 12.7 | — | — | go go town wiki | 样本不足 |
| /guides/one-point-zero-update-guide | 522 | 3 | 0.57% | 7.6 | 1.37% | 0.42 | go go town update | 改 title/description |
| /guides/faq-guide | 252 | 2 | 0.79% | 6.8 | 1.37% | 0.58 | go go town cross platform | — |
| /guides/treasure-hunting-guide | 116 | 0 | 0.00% | 6.7 | 1.37% | 0.00 | — | 改 title/description |

