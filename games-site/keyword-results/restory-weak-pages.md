# ReStory Wiki（restorywiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-03 → 2026-12-30（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/walkthrough-guide | 3029 | 101 | 3.33% | 7.0 | 1.29% | 2.59 | restory or re-story | — |
| /guides/game-length-guide | 2482 | 16 | 0.64% | 6.3 | 1.29% | 0.50 | restory how long to beat | — |
| /guides/repair-process-guide | 1861 | 41 | 2.20% | 7.2 | 1.29% | 1.71 | restory soldering iron | — |
| /guides/characters-guide | 843 | 32 | 3.80% | 7.7 | 1.29% | 2.95 | restory characters | — |
| /guides/cleaning-guide | 699 | 5 | 0.72% | 8.1 | 1.29% | 0.56 | restory how to clean | — |
| / | 373 | 1 | 0.27% | 13.3 | 0.85% | 0.32 | restory wiki | 改 title/description |
| /guides/license-guide | 269 | 5 | 1.86% | 7.3 | 1.29% | 1.44 | how to unlock license | — |
| /tier-list | 265 | 3 | 1.13% | 13.7 | 0.85% | 1.34 | restory best upgrades | — |
| /guides/achievement-guide | 250 | 3 | 1.20% | 13.2 | 0.85% | 1.42 | restory chill electronics repairs 成就 | — |
| /faq | 234 | 1 | 0.43% | 9.3 | 1.29% | 0.33 | restory time limit | 改 title/description |
| /guides/save-file-backup-guide | 121 | 0 | 0.00% | 7.8 | 1.29% | 0.00 | — | 改 title/description |
| /guides/device-database | 118 | 1 | 0.85% | 11.8 | 0.85% | 1.00 | autorolla | — |
| /guides/faq-content | 115 | 0 | 0.00% | 16.7 | 0.85% | 0.00 | — | 改 title/description |

