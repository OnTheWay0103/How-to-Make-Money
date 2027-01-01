# Sailwind Wiki（sailwindwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-03 → 2026-12-30（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **主判定表只用 GSC 的 CTR 口径**（批 1）；GA4 sessions / 参与率的联合判定见文末「GA4 落地页参与率」节（2027-01-01 起，批 2）——取不到 GA4 时不显示该节，MUST NOT 假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/ships-guide | 1869 | 21 | 1.12% | 7.8 | 1.12% | 1.00 | sailwind ships | — |
| /guides/fishing-cooking-guide | 1258 | 19 | 1.51% | 6.8 | 1.12% | 1.34 | sailwind scurvy | — |
| /guides/money-trading-guide | 1218 | 12 | 0.99% | 7.6 | 1.12% | 0.88 | sailwind trade winds | — |
| /guides/navigation-guide | 1029 | 13 | 1.26% | 7.9 | 1.12% | 1.12 | sailwind map | — |
| /guides/sails-rigging-guide | 802 | 13 | 1.62% | 7.2 | 1.12% | 1.44 | sailwind sails | — |
| /guides | 713 | 8 | 1.12% | 9.0 | 1.12% | 1.00 | sailwind wiki | — |
| / | 674 | 10 | 1.48% | 7.9 | 1.12% | 1.32 | sailwind wiki | — |
| /guides/mods-coop-guide | 647 | 4 | 0.62% | 7.2 | 1.12% | 0.55 | sailwind multiplayer | — |
| /guides/beginner-guide | 630 | 4 | 0.63% | 8.2 | 1.12% | 0.57 | sailwind ships | — |

## GA4 落地页参与率（§4.2 批 2：词页不匹配，2027-01-01 加）

- 口径：GSC 弱页行 join GA4 topPages（pagePath，近 30 天）；sessions ≥ 20 且 engagementRate 比本站参与率中位数（43.3%）低 10 个百分点以上 → 判「词页不匹配」。
- 动作三选一：改首段直答 / 拆页（词跨两个意图）/ 补内容（词比页深）。sessions < 20 不服判定（样本不足）。
- 只 join 得到 GA4 topPages 里出现的页（每站 top 10 PV 页），不在 top 10 的弱页不显示。

| 落地页 | GSC CTR | GA4 sessions | GA4 参与率 | 差值 vs 中位数 | 判定 |
|---|---|---:|---:|---:|---|
| /guides/ships-guide | 1.12% | 30 | 43.33% | 0.0pt | — |
| /guides/fishing-cooking-guide | 1.51% | 24 | 54.17% | 10.8pt | — |
| /guides/money-trading-guide | 0.99% | 23 | 30.43% | -12.9pt | 词页不匹配：改首段直答 / 补内容 |
| /guides/navigation-guide | 1.26% | 17 | 17.65% | -25.7pt | 样本不足 |
| /guides/sails-rigging-guide | 1.62% | 20 | 50.00% | 6.7pt | — |
| /guides | 1.12% | 18 | 38.89% | -4.4pt | 样本不足 |
| / | 1.48% | 47 | 21.28% | -22.1pt | 词页不匹配：改首段直答 / 补内容 |
| /guides/mods-coop-guide | 0.62% | 7 | 28.57% | -14.8pt | 样本不足 |
| /guides/beginner-guide | 0.63% | 8 | 62.50% | 19.2pt | 样本不足 |

