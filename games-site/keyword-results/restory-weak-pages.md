# ReStory Wiki（restorywiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-15 → 2026-12-12（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/walkthrough-guide | 2086 | 84 | 4.03% | 7.6 | 1.83% | 2.20 | restory or re-story | — |
| /guides/game-length-guide | 1596 | 8 | 0.50% | 6.8 | 1.83% | 0.27 | how long to complete | 改 title/description |
| /guides/repair-process-guide | 1039 | 19 | 1.83% | 8.8 | 1.83% | 1.00 | restory soldering iron | — |
| /guides/characters-guide | 607 | 26 | 4.28% | 8.2 | 1.83% | 2.34 | restory characters | — |
| /guides/reprogramming-guide | 426 | 4 | 0.94% | 12.0 | 0.80% | 1.17 | restory hacking program | — |
| / | 363 | 1 | 0.28% | 14.7 | 0.80% | 0.34 | restory wiki | 改 title/description |
| /guides/license-guide | 182 | 1 | 0.55% | 8.5 | 1.83% | 0.30 | restory buy a hacking program | 改 title/description |
| /faq | 151 | 1 | 0.66% | 11.0 | 0.80% | 0.83 | restory time limit | — |
| /guides/achievement-guide | 142 | 2 | 1.41% | 16.1 | 0.80% | 1.76 | restory chill electronics repairs ronin achievement | — |
| /tier-list | 134 | 2 | 1.49% | 19.3 | 0.80% | 1.86 | restory best upgrades | — |
| /guides/faq-content | 121 | 0 | 0.00% | 12.2 | 0.80% | 0.00 | — | 改 title/description |

