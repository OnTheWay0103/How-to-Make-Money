# MONOMOON Wiki（monomoonwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-04 → 2026-12-31（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **主判定表只用 GSC 的 CTR 口径**（批 1）；GA4 sessions / 参与率的联合判定见文末「GA4 落地页参与率」节（2027-01-01 起，批 2）——取不到 GA4 时不显示该节，MUST NOT 假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/golden-feathers-locations | 12681 | 179 | 1.41% | 7.7 | 1.39% | 1.02 | monomoon golden feathers | — |
| /guides/elevator-codes-guide | 4050 | 135 | 3.33% | 7.0 | 1.39% | 2.40 | monomoon elevator | — |
| /guides/beginner-guide | 3198 | 51 | 1.59% | 8.3 | 1.39% | 1.15 | monomoon wiki | — |
| /guides/map-coordinates-guide | 3073 | 42 | 1.37% | 7.8 | 1.39% | 0.98 | monomoon map | — |
| /guides/faq | 1958 | 5 | 0.26% | 7.1 | 1.39% | 0.18 | monomoon ps5 | 改 title/description |
| /guides/red-temple-puzzle-solutions | 1644 | 14 | 0.85% | 7.9 | 1.39% | 0.61 | monomoon red temple | — |
| / | 855 | 21 | 2.46% | 8.0 | 1.39% | 1.77 | monomoon wiki | — |
| /guides/runes-translation-guide | 516 | 3 | 0.58% | 7.7 | 1.39% | 0.42 | monomoon golden feathers translation | 改 title/description |
| /tier-list | 118 | 3 | 2.54% | 11.9 | — | — | monomoon wiki | 样本不足 |

## GA4 落地页参与率（§4.2 批 2：词页不匹配，2027-01-01 加）

- 口径：GSC 弱页行 join GA4 topPages（pagePath，近 30 天）；sessions ≥ 20 且 engagementRate 比本站参与率中位数（40.6%）低 10 个百分点以上 → 判「词页不匹配」。
- 动作三选一：改首段直答 / 拆页（词跨两个意图）/ 补内容（词比页深）。sessions < 20 不服判定（样本不足）。
- 只 join 得到 GA4 topPages 里出现的页（每站 top 10 PV 页），不在 top 10 的弱页不显示。

| 落地页 | GSC CTR | GA4 sessions | GA4 参与率 | 差值 vs 中位数 | 判定 |
|---|---|---:|---:|---:|---|
| /guides/golden-feathers-locations | 1.41% | 191 | 37.70% | -2.9pt | — |
| /guides/elevator-codes-guide | 3.33% | 165 | 44.85% | 4.3pt | — |
| /guides/beginner-guide | 1.59% | 69 | 43.48% | 2.9pt | — |
| /guides/map-coordinates-guide | 1.37% | 51 | 37.25% | -3.3pt | — |
| /guides/faq | 0.26% | 13 | 15.38% | -25.2pt | 样本不足 |
| /guides/red-temple-puzzle-solutions | 0.85% | 55 | 45.45% | 4.9pt | — |
| / | 2.46% | 68 | 26.47% | -14.1pt | 词页不匹配：改首段直答 / 补内容 |
| /guides/runes-translation-guide | 0.58% | 11 | 45.45% | 4.9pt | 样本不足 |
| /tier-list | 2.54% | 3 | 33.33% | -7.3pt | 样本不足 |

