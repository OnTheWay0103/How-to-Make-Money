# ReStory Wiki（restorywiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-13 → 2026-12-10（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/walkthrough-guide | 2137 | 83 | 3.88% | 7.4 | 1.79% | 2.18 | restory or re-story | — |
| /guides/game-length-guide | 1564 | 8 | 0.51% | 6.8 | 1.79% | 0.29 | how long to complete | 改 title/description |
| /guides/repair-process-guide | 1044 | 17 | 1.63% | 8.7 | 1.79% | 0.91 | restory soldering iron | — |
| /guides/characters-guide | 600 | 26 | 4.33% | 8.2 | 1.79% | 2.43 | restory characters | — |
| /guides/reprogramming-guide | 416 | 4 | 0.96% | 12.0 | 0.96% | 1.00 | restory hacking program | — |
| / | 398 | 1 | 0.25% | 14.1 | 0.96% | 0.26 | restory wiki | 改 title/description |
| /guides/license-guide | 172 | 1 | 0.58% | 8.5 | 1.79% | 0.33 | restory buy a hacking program | 改 title/description |
| /tier-list | 138 | 2 | 1.45% | 18.9 | 0.96% | 1.51 | restory best upgrades | — |
| /guides/achievement-guide | 137 | 2 | 1.46% | 16.4 | 0.96% | 1.52 | restory chill electronics repairs ronin achievement | — |
| /guides/faq-content | 135 | 0 | 0.00% | 11.6 | 0.96% | 0.00 | — | 改 title/description |
| /guides/save-file-backup-guide | 103 | 2 | 1.94% | 7.8 | 1.79% | 1.09 | — | — |

