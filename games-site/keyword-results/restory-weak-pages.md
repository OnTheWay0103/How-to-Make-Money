# ReStory Wiki（restorywiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-29 → 2026-12-26（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/walkthrough-guide | 2619 | 85 | 3.25% | 7.3 | 1.28% | 2.54 | restory or re-story | — |
| /guides/game-length-guide | 2013 | 15 | 0.75% | 6.4 | 1.28% | 0.58 | restory how long to beat | — |
| /guides/repair-process-guide | 1554 | 34 | 2.19% | 7.6 | 1.28% | 1.71 | restory soldering iron | — |
| /guides/characters-guide | 716 | 26 | 3.63% | 8.0 | 1.28% | 2.84 | restory characters | — |
| /guides/cleaning-guide | 555 | 4 | 0.72% | 8.8 | 1.28% | 0.56 | restory how to clean | — |
| /guides/reprogramming-guide | 489 | 4 | 0.82% | 11.3 | 0.87% | 0.94 | restory hacking program | — |
| / | 355 | 0 | 0.00% | 14.3 | 0.87% | 0.00 | restory wiki | 改 title/description |
| /guides/license-guide | 235 | 3 | 1.28% | 8.0 | 1.28% | 1.00 | how to unlock license | — |
| /faq | 207 | 2 | 0.97% | 9.7 | 1.28% | 0.76 | restory time limit | — |
| /guides/achievement-guide | 199 | 4 | 2.01% | 14.7 | 0.87% | 2.31 | restory chill electronics repairs ronin achievement | — |
| /tier-list | 199 | 2 | 1.01% | 16.1 | 0.87% | 1.15 | restory best upgrades | — |
| /guides/faq-content | 117 | 0 | 0.00% | 16.2 | 0.87% | 0.00 | — | 改 title/description |
| /guides/device-database | 108 | 1 | 0.93% | 12.3 | 0.87% | 1.06 | autorolla | — |

