# ReStory Wiki（restorywiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-25 → 2026-12-22（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/walkthrough-guide | 2277 | 82 | 3.60% | 7.5 | 1.96% | 1.84 | restory or re-story | — |
| /guides/game-length-guide | 1678 | 9 | 0.54% | 6.6 | 1.96% | 0.27 | how long to complete | 改 title/description |
| /guides/repair-process-guide | 1151 | 29 | 2.52% | 8.7 | 1.96% | 1.29 | restory soldering iron | — |
| /guides/characters-guide | 650 | 23 | 3.54% | 8.3 | 1.96% | 1.80 | restory characters | — |
| /guides/reprogramming-guide | 459 | 4 | 0.87% | 11.8 | 0.87% | 1.00 | restory hacking program | — |
| /guides/cleaning-guide | 439 | 3 | 0.68% | 9.3 | 1.96% | 0.35 | restory how to clean | 改 title/description |
| / | 337 | 1 | 0.30% | 15.3 | 0.87% | 0.34 | restory wiki | 改 title/description |
| /guides/license-guide | 214 | 3 | 1.40% | 8.2 | 1.96% | 0.71 | how to unlock license | — |
| /tier-list | 160 | 2 | 1.25% | 18.0 | 0.87% | 1.43 | restory best upgrades | — |
| /guides/achievement-guide | 157 | 3 | 1.91% | 16.4 | 0.87% | 2.19 | restory chill electronics repairs ronin achievement | — |
| /guides/faq-content | 103 | 0 | 0.00% | 17.4 | 0.87% | 0.00 | — | 改 title/description |

