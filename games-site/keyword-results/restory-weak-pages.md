# ReStory Wiki（restorywiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-29 → 2026-12-26（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/walkthrough-guide | 2818 | 95 | 3.37% | 7.1 | 1.12% | 3.00 | restory or re-story | — |
| /guides/game-length-guide | 2291 | 16 | 0.70% | 6.3 | 1.12% | 0.62 | restory how long to beat | — |
| /guides/repair-process-guide | 1735 | 38 | 2.19% | 7.4 | 1.12% | 1.95 | restory soldering iron | — |
| /guides/characters-guide | 778 | 30 | 3.86% | 7.8 | 1.12% | 3.43 | restory characters | — |
| /guides/cleaning-guide | 625 | 3 | 0.48% | 8.3 | 1.12% | 0.43 | restory how to clean | 改 title/description |
| /guides/reprogramming-guide | 524 | 5 | 0.95% | 11.1 | 0.66% | 1.44 | restory hacking program | — |
| / | 371 | 1 | 0.27% | 13.7 | 0.66% | 0.41 | restory wiki | 改 title/description |
| /guides/license-guide | 258 | 4 | 1.55% | 7.6 | 1.12% | 1.38 | how to unlock license | — |
| /faq | 231 | 1 | 0.43% | 9.4 | 1.12% | 0.39 | restory time limit | 改 title/description |
| /guides/achievement-guide | 226 | 4 | 1.77% | 14.0 | 0.66% | 2.66 | restory chill electronics repairs ronin achievement | — |
| /tier-list | 218 | 1 | 0.46% | 15.3 | 0.66% | 0.69 | restory best upgrades | — |
| /guides/faq-content | 124 | 0 | 0.00% | 15.9 | 0.66% | 0.00 | — | 改 title/description |
| /guides/save-file-backup-guide | 118 | 0 | 0.00% | 7.7 | 1.12% | 0.00 | — | 改 title/description |
| /guides/device-database | 115 | 1 | 0.87% | 11.9 | 0.66% | 1.31 | autorolla | — |

