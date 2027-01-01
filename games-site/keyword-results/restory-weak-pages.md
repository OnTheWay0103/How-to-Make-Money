# ReStory Wiki（restorywiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-04 → 2026-12-31（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **主判定表只用 GSC 的 CTR 口径**（批 1）；GA4 sessions / 参与率的联合判定见文末「GA4 落地页参与率」节（2027-01-01 起，批 2）——取不到 GA4 时不显示该节，MUST NOT 假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/walkthrough-guide | 3153 | 101 | 3.20% | 6.6 | 0.86% | 3.72 | restory or re-story | — |
| /guides/game-length-guide | 2619 | 15 | 0.57% | 6.2 | 0.86% | 0.66 | restory how long to beat | — |
| /guides/repair-process-guide | 1994 | 42 | 2.11% | 6.9 | 0.86% | 2.44 | restory soldering iron | — |
| /guides/characters-guide | 892 | 33 | 3.70% | 7.5 | 0.86% | 4.29 | restory characters | — |
| /guides/cleaning-guide | 731 | 5 | 0.68% | 7.8 | 0.86% | 0.79 | restory how to clean | — |
| / | 385 | 1 | 0.26% | 12.0 | 0.65% | 0.40 | restory wiki | 改 title/description |
| /guides/license-guide | 291 | 8 | 2.75% | 7.1 | 0.86% | 3.19 | how to unlock license | — |
| /tier-list | 287 | 3 | 1.05% | 12.8 | 0.65% | 1.60 | restory best upgrades | — |
| /guides/achievement-guide | 252 | 3 | 1.19% | 12.4 | 0.65% | 1.82 | restory chill electronics repairs achievements | — |
| /faq | 251 | 1 | 0.40% | 8.5 | 0.86% | 0.46 | restory time limit | 改 title/description |
| /guides/save-file-backup-guide | 119 | 0 | 0.00% | 7.8 | 0.86% | 0.00 | — | 改 title/description |
| /guides/device-database | 116 | 1 | 0.86% | 8.9 | 0.86% | 1.00 | autorolla | — |
| /guides/faq-content | 111 | 0 | 0.00% | 15.7 | 0.65% | 0.00 | — | 改 title/description |

## 移动端 CTR 差距（mobile vs desktop，GSC device 维度）

- 口径：mobile 曝光 ≥ 200 且 desktop 曝光 ≥ 50；mobile CTR < desktop CTR × 0.6 且差值 ≥ 1 个百分点 → 判 mobile-gap。
- 含义：手机 SERP 标题约 60 字符就被截断 → 常见原因是 title 前半段没放主词；动作：把主词前置 / 缩短 title。

| 落地页 | mobile 曝光 | mobile CTR | desktop 曝光 | desktop CTR | mobile/desktop | 建议动作 |
|---|---:|---:|---:|---:|---:|---|
| （无 mobile-gap 页） | — | — | — | — | — | — |

## GA4 落地页参与率（§4.2 批 2：词页不匹配，2027-01-01 加）

- 口径：GSC 弱页行 join GA4 topPages（pagePath，近 30 天）；sessions ≥ 20 且 engagementRate 比本站参与率中位数（42.7%）低 10 个百分点以上 → 判「词页不匹配」。
- 动作三选一：改首段直答 / 拆页（词跨两个意图）/ 补内容（词比页深）。sessions < 20 不服判定（样本不足）。
- 只 join 得到 GA4 topPages 里出现的页（每站 top 10 PV 页），不在 top 10 的弱页不显示。

| 落地页 | GSC CTR | GA4 sessions | GA4 参与率 | 差值 vs 中位数 | 判定 |
|---|---|---:|---:|---:|---|
| /guides/walkthrough-guide | 3.20% | 124 | 42.74% | 0.0pt | — |
| /guides/game-length-guide | 0.57% | 14 | 42.86% | 0.1pt | 样本不足 |
| /guides/repair-process-guide | 2.11% | 49 | 24.49% | -18.3pt | 词页不匹配：改首段直答 / 补内容 |
| /guides/characters-guide | 3.70% | 37 | 51.35% | 8.6pt | — |
| /guides/cleaning-guide | 0.68% | 14 | 14.29% | -28.5pt | 样本不足 |
| / | 0.26% | 14 | 21.43% | -21.3pt | 样本不足 |
| /guides/license-guide | 2.75% | 7 | 28.57% | -14.2pt | 样本不足 |
| /tier-list | 1.05% | 7 | 57.14% | 14.4pt | 样本不足 |

