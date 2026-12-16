# ReStory Wiki（restorywiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-18 → 2026-12-15（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/walkthrough-guide | 2131 | 87 | 4.08% | 7.4 | 1.56% | 2.62 | restory or re-story | — |
| /guides/game-length-guide | 1604 | 7 | 0.44% | 6.8 | 1.56% | 0.28 | how long to complete | 改 title/description |
| /guides/repair-process-guide | 1012 | 21 | 2.08% | 9.1 | 1.56% | 1.33 | restory soldering iron | — |
| /guides/characters-guide | 640 | 26 | 4.06% | 8.2 | 1.56% | 2.61 | restory characters | — |
| /guides/reprogramming-guide | 439 | 4 | 0.91% | 11.9 | 0.79% | 1.16 | restory hacking program | — |
| /guides/cleaning-guide | 358 | 3 | 0.84% | 10.0 | 1.56% | 0.54 | restory how to clean shop | — |
| / | 347 | 1 | 0.29% | 15.2 | 0.79% | 0.37 | restory wiki | 改 title/description |
| /guides/license-guide | 192 | 2 | 1.04% | 8.4 | 1.56% | 0.67 | restory buy a hacking program | — |
| /faq | 151 | 1 | 0.66% | 11.0 | 0.79% | 0.84 | restory time limit | — |
| /guides/achievement-guide | 144 | 2 | 1.39% | 16.0 | 0.79% | 1.77 | restory chill electronics repairs ronin achievement | — |
| /tier-list | 140 | 2 | 1.43% | 18.9 | 0.79% | 1.82 | restory best upgrades | — |
| /guides/faq-content | 105 | 0 | 0.00% | 12.8 | 0.79% | 0.00 | — | 改 title/description |

