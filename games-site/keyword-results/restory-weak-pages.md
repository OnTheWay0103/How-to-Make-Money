# ReStory Wiki（restorywiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-27 → 2026-12-24（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/walkthrough-guide | 2503 | 82 | 3.28% | 7.3 | 1.17% | 2.81 | restory or re-story | — |
| /guides/game-length-guide | 1936 | 14 | 0.72% | 6.5 | 1.17% | 0.62 | restory how long to beat | — |
| /guides/repair-process-guide | 1463 | 32 | 2.19% | 7.7 | 1.17% | 1.88 | restory soldering iron | — |
| /guides/characters-guide | 697 | 26 | 3.73% | 8.1 | 1.17% | 3.20 | restory characters | — |
| /guides/cleaning-guide | 508 | 4 | 0.79% | 8.9 | 1.17% | 0.68 | restory how to clean | — |
| /guides/reprogramming-guide | 478 | 3 | 0.63% | 11.4 | 0.80% | 0.79 | restory hacking program | — |
| / | 359 | 0 | 0.00% | 14.5 | 0.80% | 0.00 | restory wiki | 改 title/description |
| /guides/license-guide | 226 | 3 | 1.33% | 8.1 | 1.17% | 1.14 | how to unlock license | — |
| /faq | 199 | 2 | 1.01% | 9.9 | 1.17% | 0.86 | restory time limit | — |
| /tier-list | 198 | 2 | 1.01% | 16.1 | 0.80% | 1.26 | restory best upgrades | — |
| /guides/achievement-guide | 186 | 3 | 1.61% | 15.4 | 0.80% | 2.02 | restory chill electronics repairs ronin achievement | — |
| /guides/faq-content | 113 | 0 | 0.00% | 16.6 | 0.80% | 0.00 | — | 改 title/description |
| /guides/save-file-backup-guide | 106 | 0 | 0.00% | 7.7 | 1.17% | 0.00 | — | 改 title/description |
| /guides/device-database | 103 | 1 | 0.97% | 12.7 | 0.80% | 1.21 | autorolla | — |

