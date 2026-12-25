# ReStory Wiki（restorywiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-27 → 2026-12-24（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/walkthrough-guide | 2418 | 85 | 3.52% | 7.4 | 1.35% | 2.60 | restory or re-story | — |
| /guides/game-length-guide | 1828 | 11 | 0.60% | 6.6 | 1.35% | 0.45 | restory how long to beat | 改 title/description |
| /guides/repair-process-guide | 1364 | 32 | 2.35% | 8.1 | 1.35% | 1.74 | restory soldering iron | — |
| /guides/characters-guide | 680 | 27 | 3.97% | 8.2 | 1.35% | 2.94 | restory characters | — |
| /guides/cleaning-guide | 489 | 4 | 0.82% | 8.9 | 1.35% | 0.61 | restory how to clean | — |
| /guides/reprogramming-guide | 474 | 4 | 0.84% | 11.6 | 0.91% | 0.93 | restory hacking program | — |
| / | 347 | 1 | 0.29% | 14.9 | 0.91% | 0.32 | restory wiki | 改 title/description |
| /guides/license-guide | 222 | 3 | 1.35% | 8.2 | 1.35% | 1.00 | how to unlock license | — |
| /tier-list | 191 | 2 | 1.05% | 16.5 | 0.91% | 1.15 | restory best upgrades | — |
| /guides/achievement-guide | 176 | 3 | 1.70% | 15.5 | 0.91% | 1.87 | restory chill electronics repairs ronin achievement | — |
| /guides/faq-content | 112 | 0 | 0.00% | 16.6 | 0.91% | 0.00 | — | 改 title/description |
| /guides/save-file-backup-guide | 107 | 0 | 0.00% | 7.7 | 1.35% | 0.00 | — | 改 title/description |
| /guides/device-database | 102 | 1 | 0.98% | 12.9 | 0.91% | 1.07 | autorolla | — |

