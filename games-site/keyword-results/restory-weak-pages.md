# ReStory Wiki（restorywiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-18 → 2026-12-15（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/walkthrough-guide | 2129 | 86 | 4.04% | 7.5 | 1.52% | 2.65 | restory or re-story | — |
| /guides/game-length-guide | 1618 | 7 | 0.43% | 6.8 | 1.52% | 0.28 | how long to complete | 改 title/description |
| /guides/repair-process-guide | 1040 | 21 | 2.02% | 9.0 | 1.52% | 1.33 | restory soldering iron | — |
| /guides/characters-guide | 648 | 26 | 4.01% | 8.2 | 1.52% | 2.64 | restory characters | — |
| /guides/reprogramming-guide | 436 | 4 | 0.92% | 12.0 | 0.70% | 1.31 | restory hacking program | — |
| /guides/cleaning-guide | 355 | 3 | 0.85% | 9.7 | 1.52% | 0.56 | restory how to clean shop | — |
| / | 340 | 1 | 0.29% | 15.4 | 0.70% | 0.42 | restory wiki | 改 title/description |
| /guides/license-guide | 195 | 2 | 1.03% | 8.4 | 1.52% | 0.67 | restory buy a hacking program | — |
| /faq | 145 | 1 | 0.69% | 11.1 | 0.70% | 0.99 | restory time limit | — |
| /guides/achievement-guide | 144 | 2 | 1.39% | 16.7 | 0.70% | 1.99 | restory chill electronics repairs ronin achievement | — |
| /tier-list | 141 | 1 | 0.71% | 18.8 | 0.70% | 1.01 | restory best upgrades | — |
| /guides/faq-content | 104 | 0 | 0.00% | 13.7 | 0.70% | 0.00 | — | 改 title/description |

