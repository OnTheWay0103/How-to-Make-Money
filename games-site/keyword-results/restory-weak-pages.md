# ReStory Wiki（restorywiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-24 → 2026-12-21（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/walkthrough-guide | 2208 | 82 | 3.71% | 7.6 | 1.75% | 2.12 | restory or re-story | — |
| /guides/game-length-guide | 1619 | 9 | 0.56% | 6.7 | 1.75% | 0.32 | how long to complete | 改 title/description |
| /guides/repair-process-guide | 1105 | 28 | 2.53% | 8.8 | 1.75% | 1.45 | restory soldering iron | — |
| /guides/characters-guide | 647 | 22 | 3.40% | 8.3 | 1.75% | 1.95 | restory characters | — |
| /guides/reprogramming-guide | 453 | 5 | 1.10% | 11.9 | 1.18% | 0.93 | restory hacking program | — |
| /guides/cleaning-guide | 416 | 4 | 0.96% | 9.6 | 1.75% | 0.55 | restory how to clean | — |
| / | 334 | 1 | 0.30% | 15.5 | 1.18% | 0.25 | restory wiki | 改 title/description |
| /guides/license-guide | 210 | 2 | 0.95% | 8.3 | 1.75% | 0.54 | how to unlock license | — |
| /tier-list | 158 | 2 | 1.27% | 18.1 | 1.18% | 1.07 | restory best upgrades | — |
| /guides/achievement-guide | 151 | 3 | 1.99% | 16.5 | 1.18% | 1.68 | restory chill electronics repairs ronin achievement | — |

