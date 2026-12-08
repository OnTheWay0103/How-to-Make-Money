# ReStory Wiki（restorywiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-09 → 2026-12-06（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/walkthrough-guide | 2057 | 89 | 4.33% | 6.4 | 1.75% | 2.47 | restory or re-story | — |
| /guides/game-length-guide | 1544 | 10 | 0.65% | 6.7 | 1.75% | 0.37 | how long to complete | 改 title/description |
| /guides/repair-process-guide | 1045 | 21 | 2.01% | 6.2 | 1.75% | 1.15 | restory soldering iron | — |
| /guides/characters-guide | 539 | 26 | 4.82% | 6.3 | 1.75% | 2.76 | restory characters | — |
| / | 429 | 1 | 0.23% | 11.4 | — | — | restory wiki | 样本不足 |
| /guides/reprogramming-guide | 343 | 6 | 1.75% | 8.5 | 1.75% | 1.00 | restory hacking program | — |
| /guides/cleaning-guide | 337 | 8 | 2.37% | 7.4 | 1.75% | 1.36 | restory how to clean shop | — |
| /faq | 162 | 1 | 0.62% | 8.4 | 1.75% | 0.35 | restory time limit | 改 title/description |
| /guides/license-guide | 157 | 1 | 0.64% | 7.3 | 1.75% | 0.36 | restoro license key | 改 title/description |
| /guides/faq-content | 146 | 0 | 0.00% | 9.8 | 1.75% | 0.00 | — | 改 title/description |
| /guides/save-file-backup-guide | 116 | 2 | 1.72% | 6.8 | 1.75% | 0.99 | restory save location | — |
| /guides/achievement-guide | 110 | 2 | 1.82% | 9.6 | 1.75% | 1.04 | restory chill electronics repairs ronin achievement | — |

