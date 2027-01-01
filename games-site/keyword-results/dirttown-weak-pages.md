# Dirt Town Wiki（dirttownwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-04 → 2026-12-31（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **主判定表只用 GSC 的 CTR 口径**（批 1）；GA4 sessions / 参与率的联合判定见文末「GA4 落地页参与率」节（2027-01-01 起，批 2）——取不到 GA4 时不显示该节，MUST NOT 假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/beginner-guide | 5735 | 121 | 2.11% | 6.6 | 1.06% | 2.00 | dirt town tutorial | — |
| /guides/multiplayer-guide | 4474 | 24 | 0.54% | 7.9 | 1.06% | 0.51 | dirt town multiplayer | — |
| /guides/money-guide | 2129 | 21 | 0.99% | 7.2 | 1.06% | 0.93 | pay dirt town | — |
| /guides/demo-walkthrough-guide | 1937 | 29 | 1.50% | 7.9 | 1.06% | 1.42 | dirt town demo | — |
| /guides/machines-guide | 1584 | 33 | 2.08% | 6.7 | 1.06% | 1.97 | dirt town roller | — |
| / | 1045 | 23 | 2.20% | 8.3 | 1.06% | 2.08 | dirt town wiki | — |
| /guides/controls-guide | 1042 | 11 | 1.06% | 7.2 | 1.06% | 1.00 | dirt town what does float do | — |
| /guides/grade-sticks-guide | 867 | 8 | 0.92% | 7.4 | 1.06% | 0.87 | dirt town grade sticks | — |
| /about | 210 | 5 | 2.38% | 8.2 | 1.06% | 2.26 | who made dirt town | — |
| /guides/faq | 133 | 1 | 0.75% | 8.0 | 1.06% | 0.71 | dirt town dedicated server | — |
| /faq | 118 | 0 | 0.00% | 8.8 | 1.06% | 0.00 | is dirt town crossplay | 改 title/description |

## GA4 落地页参与率（§4.2 批 2：词页不匹配，2027-01-01 加）

- 口径：GSC 弱页行 join GA4 topPages（pagePath，近 30 天）；sessions ≥ 20 且 engagementRate 比本站参与率中位数（23.1%）低 10 个百分点以上 → 判「词页不匹配」。
- 动作三选一：改首段直答 / 拆页（词跨两个意图）/ 补内容（词比页深）。sessions < 20 不服判定（样本不足）。
- 只 join 得到 GA4 topPages 里出现的页（每站 top 10 PV 页），不在 top 10 的弱页不显示。

| 落地页 | GSC CTR | GA4 sessions | GA4 参与率 | 差值 vs 中位数 | 判定 |
|---|---|---:|---:|---:|---|
| /guides/beginner-guide | 2.11% | 147 | 33.33% | 10.2pt | — |
| /guides/multiplayer-guide | 0.54% | 58 | 12.07% | -11.1pt | 词页不匹配：改首段直答 / 补内容 |
| /guides/money-guide | 0.99% | 32 | 21.88% | -1.3pt | — |
| /guides/demo-walkthrough-guide | 1.50% | 41 | 24.39% | 1.3pt | — |
| /guides/machines-guide | 2.08% | 58 | 29.31% | 6.2pt | — |
| / | 2.20% | 63 | 19.05% | -4.1pt | — |
| /guides/controls-guide | 1.06% | 29 | 31.03% | 7.9pt | — |
| /guides/grade-sticks-guide | 0.92% | 51 | 15.69% | -7.4pt | — |
| /about | 2.38% | 5 | 20.00% | -3.1pt | 样本不足 |
| /guides/faq | 0.75% | 4 | 25.00% | 1.9pt | 样本不足 |

