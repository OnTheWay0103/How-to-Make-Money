# ReStory Wiki（restorywiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-22 → 2026-12-19（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/walkthrough-guide | 2143 | 86 | 4.01% | 7.6 | 1.64% | 2.45 | restory or re-story | — |
| /guides/game-length-guide | 1554 | 9 | 0.58% | 6.7 | 1.64% | 0.35 | how long to complete | 改 title/description |
| /guides/repair-process-guide | 1028 | 24 | 2.33% | 9.2 | 1.64% | 1.42 | restory soldering iron | — |
| /guides/characters-guide | 643 | 22 | 3.42% | 8.2 | 1.64% | 2.09 | restory characters | — |
| /guides/reprogramming-guide | 426 | 5 | 1.17% | 12.1 | 1.08% | 1.08 | restory hacking program | — |
| /guides/cleaning-guide | 369 | 3 | 0.81% | 9.8 | 1.64% | 0.50 | restory how to clean shop | 改 title/description |
| / | 346 | 1 | 0.29% | 15.4 | 1.08% | 0.27 | restory wiki | 改 title/description |
| /guides/license-guide | 212 | 2 | 0.94% | 8.2 | 1.64% | 0.58 | how to unlock license | — |
| /tier-list | 152 | 2 | 1.32% | 18.7 | 1.08% | 1.22 | restory best upgrades | — |
| /guides/achievement-guide | 145 | 2 | 1.38% | 16.8 | 1.08% | 1.27 | restory chill electronics repairs ronin achievement | — |
| /guides/device-database | 101 | 1 | 0.99% | 13.1 | 1.08% | 0.92 | autorolla | — |
| /guides/faq-content | 101 | 0 | 0.00% | 17.8 | 1.08% | 0.00 | — | 改 title/description |

