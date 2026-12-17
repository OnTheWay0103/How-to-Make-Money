# ReStory Wiki（restorywiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-19 → 2026-12-16（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/walkthrough-guide | 2137 | 90 | 4.21% | 7.5 | 1.54% | 2.74 | restory or re-story | — |
| /guides/game-length-guide | 1610 | 8 | 0.50% | 6.8 | 1.54% | 0.32 | how long to complete | 改 title/description |
| /guides/repair-process-guide | 1050 | 22 | 2.10% | 9.1 | 1.54% | 1.36 | restory soldering iron | — |
| /guides/characters-guide | 649 | 24 | 3.70% | 8.2 | 1.54% | 2.41 | restory characters | — |
| /guides/reprogramming-guide | 433 | 5 | 1.15% | 12.0 | 0.69% | 1.67 | restory hacking program | — |
| /guides/cleaning-guide | 364 | 3 | 0.82% | 9.9 | 1.54% | 0.54 | restory how to clean shop | — |
| / | 340 | 1 | 0.29% | 15.6 | 0.69% | 0.43 | restory wiki | 改 title/description |
| /guides/license-guide | 205 | 2 | 0.98% | 8.3 | 1.54% | 0.64 | how to unlock license | — |
| /tier-list | 146 | 1 | 0.68% | 19.5 | 0.69% | 0.99 | restory best upgrades | — |
| /faq | 144 | 1 | 0.69% | 11.2 | 0.69% | 1.01 | restory time limit | — |
| /guides/achievement-guide | 143 | 2 | 1.40% | 16.8 | 0.69% | 2.03 | restory chill electronics repairs ronin achievement | — |
| /guides/faq-content | 108 | 0 | 0.00% | 16.9 | 0.69% | 0.00 | — | 改 title/description |

