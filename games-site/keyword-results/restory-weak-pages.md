# ReStory Wiki（restorywiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-21 → 2026-12-18（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/walkthrough-guide | 2140 | 88 | 4.11% | 7.5 | 1.55% | 2.66 | restory or re-story | — |
| /guides/game-length-guide | 1570 | 8 | 0.51% | 6.8 | 1.55% | 0.33 | how long to complete | 改 title/description |
| /guides/repair-process-guide | 1038 | 22 | 2.12% | 9.2 | 1.55% | 1.37 | restory soldering iron | — |
| /guides/characters-guide | 645 | 23 | 3.57% | 8.2 | 1.55% | 2.31 | restory characters | — |
| /guides/reprogramming-guide | 435 | 5 | 1.15% | 12.0 | 1.25% | 0.92 | restory hacking program | — |
| /guides/cleaning-guide | 365 | 3 | 0.82% | 10.0 | 1.55% | 0.53 | restory how to clean shop | — |
| / | 340 | 1 | 0.29% | 15.6 | 1.25% | 0.24 | restory wiki | 改 title/description |
| /guides/license-guide | 206 | 2 | 0.97% | 8.2 | 1.55% | 0.63 | how to unlock license | — |
| /faq | 148 | 2 | 1.35% | 11.1 | 1.25% | 1.08 | restory time limit | — |
| /tier-list | 148 | 2 | 1.35% | 19.3 | 1.25% | 1.08 | restory best upgrades | — |
| /guides/achievement-guide | 144 | 2 | 1.39% | 16.8 | 1.25% | 1.11 | restory chill electronics repairs ronin achievement | — |
| /guides/faq-content | 103 | 0 | 0.00% | 17.6 | 1.25% | 0.00 | — | 改 title/description |

