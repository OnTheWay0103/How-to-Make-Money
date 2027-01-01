# MONOMOON Wiki（monomoonwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-04 → 2026-12-31（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **主判定表只用 GSC 的 CTR 口径**（批 1）；GA4 sessions / 参与率的联合判定见文末「GA4 落地页参与率」节（2027-01-01 起，批 2）——取不到 GA4 时不显示该节，MUST NOT 假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/golden-feathers-locations | 13942 | 185 | 1.33% | 7.7 | 1.21% | 1.10 | monomoon golden feathers | — |
| /guides/elevator-codes-guide | 4759 | 142 | 2.98% | 7.1 | 1.21% | 2.46 | monomoon elevator | — |
| /guides/map-coordinates-guide | 3631 | 44 | 1.21% | 7.8 | 1.21% | 1.00 | monomoon map | — |
| /guides/beginner-guide | 3317 | 53 | 1.60% | 8.3 | 1.21% | 1.32 | monomoon wiki | — |
| /guides/faq | 2332 | 6 | 0.26% | 7.1 | 1.21% | 0.21 | monomoon ps5 | 改 title/description |
| /guides/red-temple-puzzle-solutions | 1832 | 16 | 0.87% | 8.0 | 1.21% | 0.72 | monomoon red temple | — |
| / | 906 | 24 | 2.65% | 7.9 | 1.21% | 2.19 | monomoon wiki | — |
| /guides/runes-translation-guide | 546 | 4 | 0.73% | 7.6 | 1.21% | 0.60 | monomoon golden feathers translation | — |
| /tier-list | 130 | 3 | 2.31% | 11.7 | — | — | monomoon wiki | 样本不足 |
| /about | 109 | 1 | 0.92% | 9.6 | 1.21% | 0.76 | monomoon wiki | — |

## 移动端 CTR 差距（mobile vs desktop，GSC device 维度）

- 口径：mobile 曝光 ≥ 200 且 desktop 曝光 ≥ 50；mobile CTR < desktop CTR × 0.6 且差值 ≥ 1 个百分点 → 判 mobile-gap。
- 含义：手机 SERP 标题约 60 字符就被截断 → 常见原因是 title 前半段没放主词；动作：把主词前置 / 缩短 title。

| 落地页 | mobile 曝光 | mobile CTR | desktop 曝光 | desktop CTR | mobile/desktop | 建议动作 |
|---|---:|---:|---:|---:|---:|---|
| （无 mobile-gap 页） | — | — | — | — | — | — |

## GA4 落地页参与率（§4.2 批 2：词页不匹配，2027-01-01 加）

- 口径：GSC 弱页行 join GA4 topPages（pagePath，近 30 天）；sessions ≥ 20 且 engagementRate 比本站参与率中位数（40.2%）低 10 个百分点以上 → 判「词页不匹配」。
- 动作三选一：改首段直答 / 拆页（词跨两个意图）/ 补内容（词比页深）。sessions < 20 不服判定（样本不足）。
- 只 join 得到 GA4 topPages 里出现的页（每站 top 10 PV 页），不在 top 10 的弱页不显示。

| 落地页 | GSC CTR | GA4 sessions | GA4 参与率 | 差值 vs 中位数 | 判定 |
|---|---|---:|---:|---:|---|
| /guides/golden-feathers-locations | 1.33% | 192 | 37.50% | -2.7pt | — |
| /guides/elevator-codes-guide | 2.98% | 165 | 44.85% | 4.7pt | — |
| /guides/map-coordinates-guide | 1.21% | 52 | 36.54% | -3.6pt | — |
| /guides/beginner-guide | 1.60% | 70 | 42.86% | 2.7pt | — |
| /guides/faq | 0.26% | 14 | 14.29% | -25.9pt | 样本不足 |
| /guides/red-temple-puzzle-solutions | 0.87% | 56 | 44.64% | 4.5pt | — |
| / | 2.65% | 68 | 26.47% | -13.7pt | 词页不匹配：改首段直答 / 补内容 |
| /guides/runes-translation-guide | 0.73% | 13 | 46.15% | 6.0pt | 样本不足 |
| /tier-list | 2.31% | 3 | 33.33% | -6.8pt | 样本不足 |

