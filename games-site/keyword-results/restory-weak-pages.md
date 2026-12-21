# ReStory Wiki（restorywiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-23 → 2026-12-20（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/walkthrough-guide | 2164 | 85 | 3.93% | 7.6 | 1.82% | 2.16 | restory or re-story | — |
| /guides/game-length-guide | 1574 | 9 | 0.57% | 6.7 | 1.82% | 0.31 | how long to complete | 改 title/description |
| /guides/repair-process-guide | 1071 | 28 | 2.61% | 9.0 | 1.82% | 1.44 | restory soldering iron | — |
| /guides/characters-guide | 645 | 23 | 3.57% | 8.2 | 1.82% | 1.96 | restory characters | — |
| /guides/reprogramming-guide | 446 | 5 | 1.12% | 12.0 | 1.12% | 1.00 | restory hacking program | — |
| /guides/cleaning-guide | 390 | 4 | 1.03% | 9.8 | 1.82% | 0.56 | restory how to clean | — |
| / | 340 | 1 | 0.29% | 15.5 | 1.12% | 0.26 | restory wiki | 改 title/description |
| /guides/license-guide | 212 | 2 | 0.94% | 8.2 | 1.82% | 0.52 | how to unlock license | — |
| /tier-list | 154 | 2 | 1.30% | 18.6 | 1.12% | 1.16 | restory best upgrades | — |
| /guides/achievement-guide | 148 | 3 | 2.03% | 16.6 | 1.12% | 1.81 | restory chill electronics repairs ronin achievement | — |
| /guides/faq-content | 101 | 0 | 0.00% | 17.8 | 1.12% | 0.00 | — | 改 title/description |

