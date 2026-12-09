# ReStory Wiki（restorywiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-11 → 2026-12-08（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/walkthrough-guide | 2062 | 81 | 3.93% | 7.1 | 1.83% | 2.14 | restory or re-story | — |
| /guides/game-length-guide | 1554 | 8 | 0.51% | 6.8 | 1.83% | 0.28 | how long to complete | 改 title/description |
| /guides/repair-process-guide | 1043 | 19 | 1.82% | 7.8 | 1.83% | 0.99 | restory soldering iron | — |
| /guides/characters-guide | 560 | 24 | 4.29% | 7.8 | 1.83% | 2.34 | restory characters | — |
| / | 414 | 1 | 0.24% | 13.1 | 1.04% | 0.23 | restory wiki | 改 title/description |
| /guides/reprogramming-guide | 386 | 4 | 1.04% | 11.2 | 1.04% | 1.00 | restory hacking program | — |
| /guides/cleaning-guide | 353 | 7 | 1.98% | 9.4 | 1.83% | 1.08 | restory how to clean shop | — |
| /guides/license-guide | 166 | 1 | 0.60% | 8.5 | 1.83% | 0.33 | restory buy a hacking program | 改 title/description |
| /guides/faq-content | 137 | 0 | 0.00% | 11.4 | 1.04% | 0.00 | — | 改 title/description |
| /guides/achievement-guide | 126 | 2 | 1.59% | 15.0 | 1.04% | 1.53 | restory chill electronics repairs ronin achievement | — |
| /tier-list | 125 | 2 | 1.60% | 13.9 | 1.04% | 1.54 | spend your yen sonic | — |
| /guides/save-file-backup-guide | 109 | 2 | 1.83% | 7.3 | 1.83% | 1.00 | — | — |

