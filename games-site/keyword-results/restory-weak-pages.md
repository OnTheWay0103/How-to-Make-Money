# ReStory Wiki（restorywiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-01 → 2026-12-28（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/walkthrough-guide | 2905 | 95 | 3.27% | 7.1 | 1.15% | 2.85 | restory or re-story | — |
| /guides/game-length-guide | 2353 | 17 | 0.72% | 6.3 | 1.15% | 0.63 | restory how long to beat | — |
| /guides/repair-process-guide | 1797 | 41 | 2.28% | 7.2 | 1.15% | 1.99 | restory soldering iron | — |
| /guides/characters-guide | 796 | 29 | 3.64% | 7.7 | 1.15% | 3.18 | restory characters | — |
| /guides/cleaning-guide | 667 | 3 | 0.45% | 8.2 | 1.15% | 0.39 | restory how to clean | 改 title/description |
| / | 370 | 1 | 0.27% | 13.4 | 0.42% | 0.64 | restory wiki | — |
| /guides/license-guide | 255 | 4 | 1.57% | 7.5 | 1.15% | 1.37 | how to unlock license | — |
| /tier-list | 237 | 1 | 0.42% | 14.6 | 0.42% | 1.00 | restory best upgrades | — |
| /guides/achievement-guide | 234 | 4 | 1.71% | 13.5 | 0.42% | 4.05 | restory chill electronics repairs 成就 | — |
| /faq | 231 | 1 | 0.43% | 9.3 | 1.15% | 0.38 | restory time limit | 改 title/description |
| /guides/save-file-backup-guide | 120 | 0 | 0.00% | 7.7 | 1.15% | 0.00 | — | 改 title/description |
| /guides/device-database | 115 | 1 | 0.87% | 11.9 | 0.42% | 2.06 | autorolla | — |
| /guides/faq-content | 110 | 0 | 0.00% | 17.1 | 0.42% | 0.00 | — | 改 title/description |

