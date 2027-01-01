# ReStory Wiki（restorywiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-03 → 2026-12-30（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **主判定表只用 GSC 的 CTR 口径**（批 1）；GA4 sessions / 参与率的联合判定见文末「GA4 落地页参与率」节（2027-01-01 起，批 2）——取不到 GA4 时不显示该节，MUST NOT 假装做过。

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

## GA4 落地页参与率（§4.2 批 2：词页不匹配，2027-01-01 加）

- 口径：GSC 弱页行 join GA4 topPages（pagePath，近 30 天）；sessions ≥ 20 且 engagementRate 比本站参与率中位数（44.8%）低 10 个百分点以上 → 判「词页不匹配」。
- 动作三选一：改首段直答 / 拆页（词跨两个意图）/ 补内容（词比页深）。sessions < 20 不服判定（样本不足）。
- 只 join 得到 GA4 topPages 里出现的页（每站 top 10 PV 页），不在 top 10 的弱页不显示。

| 落地页 | GSC CTR | GA4 sessions | GA4 参与率 | 差值 vs 中位数 | 判定 |
|---|---|---:|---:|---:|---|
| /guides/walkthrough-guide | 3.33% | 125 | 44.80% | 0.0pt | — |
| /guides/game-length-guide | 0.64% | 16 | 37.50% | -7.3pt | 样本不足 |
| /guides/repair-process-guide | 2.20% | 49 | 24.49% | -20.3pt | 词页不匹配：改首段直答 / 补内容 |
| /guides/characters-guide | 3.80% | 39 | 51.28% | 6.5pt | — |
| /guides/cleaning-guide | 0.72% | 14 | 14.29% | -30.5pt | 样本不足 |
| / | 0.27% | 14 | 21.43% | -23.4pt | 样本不足 |
| /guides/license-guide | 1.86% | 7 | 28.57% | -16.2pt | 样本不足 |
| /tier-list | 1.13% | 7 | 57.14% | 12.3pt | 样本不足 |

