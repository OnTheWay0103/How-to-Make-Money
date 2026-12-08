# ReStory Wiki（restorywiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-10 → 2026-12-07（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/walkthrough-guide | 1985 | 86 | 4.33% | 6.4 | 1.85% | 2.35 | restory or re-story | — |
| /guides/game-length-guide | 1506 | 9 | 0.60% | 6.7 | 1.85% | 0.32 | how long to complete | 改 title/description |
| /guides/repair-process-guide | 1006 | 19 | 1.89% | 6.2 | 1.85% | 1.02 | restory soldering iron | — |
| /guides/characters-guide | 528 | 24 | 4.55% | 6.4 | 1.85% | 2.46 | restory characters | — |
| / | 406 | 1 | 0.25% | 11.7 | — | — | restory wiki | 样本不足 |
| /guides/reprogramming-guide | 335 | 4 | 1.19% | 8.6 | 1.85% | 0.65 | restory hacking program | — |
| /guides/cleaning-guide | 330 | 8 | 2.42% | 7.5 | 1.85% | 1.31 | restory how to clean shop | — |
| /guides/license-guide | 156 | 1 | 0.64% | 7.3 | 1.85% | 0.35 | restoro license key | 改 title/description |
| /faq | 154 | 1 | 0.65% | 8.6 | 1.85% | 0.35 | restory time limit | 改 title/description |
| /guides/save-file-backup-guide | 111 | 2 | 1.80% | 6.9 | 1.85% | 0.98 | restory save location | — |
| /guides/achievement-guide | 104 | 2 | 1.92% | 9.8 | 1.85% | 1.04 | restory chill electronics repairs ronin achievement | — |

