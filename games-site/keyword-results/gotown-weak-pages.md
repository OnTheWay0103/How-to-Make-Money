# Go-Go Town! Wiki（gotownwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-25 → 2026-12-22（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/beginner-guide | 2842 | 48 | 1.69% | 7.6 | 1.53% | 1.10 | go go town wiki | — |
| /guides/coop-multiplayer-guide | 2781 | 47 | 1.69% | 4.3 | 1.53% | 1.10 | go go town local co op | — |
| /guides/automation-guide | 1846 | 42 | 2.28% | 5.4 | 1.53% | 1.48 | go go town courier | — |
| /guides/best-layout-guide | 1630 | 129 | 7.91% | 5.9 | 1.53% | 5.16 | go go town layout ideas | — |
| /guides/crafting-production-guide | 1201 | 11 | 0.92% | 6.4 | 1.53% | 0.60 | industry refiners go go town | — |
| /guides/building-unlock-guide | 944 | 13 | 1.38% | 8.7 | 1.53% | 0.90 | go go town wiki | — |
| /guides/one-point-zero-update-guide | 524 | 3 | 0.57% | 7.6 | 1.53% | 0.37 | go go town update | 改 title/description |
| / | 513 | 10 | 1.95% | 12.9 | — | — | go go town wiki | 样本不足 |
| /guides/faq-guide | 170 | 1 | 0.59% | 6.5 | 1.53% | 0.38 | is go go town cross platform | 改 title/description |

