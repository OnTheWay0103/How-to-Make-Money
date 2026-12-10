# ReStory Wiki（restorywiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-12 → 2026-12-09（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/walkthrough-guide | 2115 | 81 | 3.83% | 7.4 | 1.87% | 2.04 | restory or re-story | — |
| /guides/game-length-guide | 1552 | 8 | 0.52% | 6.9 | 1.87% | 0.28 | how long to complete | 改 title/description |
| /guides/repair-process-guide | 1052 | 19 | 1.81% | 8.6 | 1.87% | 0.96 | restory soldering iron | — |
| /guides/characters-guide | 588 | 26 | 4.42% | 8.3 | 1.87% | 2.36 | restory characters | — |
| / | 414 | 1 | 0.24% | 13.9 | 0.74% | 0.33 | restory wiki | 改 title/description |
| /guides/reprogramming-guide | 407 | 3 | 0.74% | 12.1 | 0.74% | 1.00 | restory hacking program | — |
| /guides/license-guide | 169 | 1 | 0.59% | 8.3 | 1.87% | 0.32 | restory buy a hacking program | 改 title/description |
| /tier-list | 137 | 2 | 1.46% | 18.9 | 0.74% | 1.98 | restory best upgrades | — |
| /guides/achievement-guide | 135 | 2 | 1.48% | 16.5 | 0.74% | 2.01 | restory chill electronics repairs ronin achievement | — |
| /guides/faq-content | 135 | 0 | 0.00% | 11.5 | 0.74% | 0.00 | — | 改 title/description |
| /guides/save-file-backup-guide | 103 | 2 | 1.94% | 7.9 | 1.87% | 1.04 | — | — |

