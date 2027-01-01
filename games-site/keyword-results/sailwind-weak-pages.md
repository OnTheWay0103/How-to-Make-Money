# Sailwind Wiki（sailwindwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-04 → 2026-12-31（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **主判定表只用 GSC 的 CTR 口径**（批 1）；GA4 sessions / 参与率的联合判定见文末「GA4 落地页参与率」节（2027-01-01 起，批 2）——取不到 GA4 时不显示该节，MUST NOT 假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/ships-guide | 2063 | 24 | 1.16% | 7.8 | 1.19% | 0.98 | sailwind ships | — |
| /guides/fishing-cooking-guide | 1354 | 20 | 1.48% | 6.7 | 1.19% | 1.24 | sailwind scurvy | — |
| /guides/money-trading-guide | 1324 | 14 | 1.06% | 7.5 | 1.19% | 0.89 | sailwind trade winds | — |
| /guides/navigation-guide | 1137 | 15 | 1.32% | 7.9 | 1.19% | 1.11 | sailwind map | — |
| /guides/sails-rigging-guide | 862 | 14 | 1.62% | 7.1 | 1.19% | 1.37 | sailwind sails | — |
| /guides | 757 | 9 | 1.19% | 8.9 | 1.19% | 1.00 | sailwind wiki | — |
| / | 708 | 10 | 1.41% | 7.7 | 1.19% | 1.19 | sailwind wiki | — |
| /guides/mods-coop-guide | 695 | 4 | 0.58% | 7.1 | 1.19% | 0.48 | sailwind multiplayer | 改 title/description |
| /guides/beginner-guide | 676 | 7 | 1.04% | 8.0 | 1.19% | 0.87 | sailwind ships | — |

## GA4 落地页参与率（§4.2 批 2：词页不匹配，2027-01-01 加）

- 口径：GSC 弱页行 join GA4 topPages（pagePath，近 30 天）；sessions ≥ 20 且 engagementRate 比本站参与率中位数（41.9%）低 10 个百分点以上 → 判「词页不匹配」。
- 动作三选一：改首段直答 / 拆页（词跨两个意图）/ 补内容（词比页深）。sessions < 20 不服判定（样本不足）。
- 只 join 得到 GA4 topPages 里出现的页（每站 top 10 PV 页），不在 top 10 的弱页不显示。

| 落地页 | GSC CTR | GA4 sessions | GA4 参与率 | 差值 vs 中位数 | 判定 |
|---|---|---:|---:|---:|---|
| /guides/ships-guide | 1.16% | 31 | 41.94% | 0.0pt | — |
| /guides/fishing-cooking-guide | 1.48% | 25 | 52.00% | 10.1pt | — |
| /guides/money-trading-guide | 1.06% | 25 | 28.00% | -13.9pt | 词页不匹配：改首段直答 / 补内容 |
| /guides/navigation-guide | 1.32% | 18 | 27.78% | -14.2pt | 样本不足 |
| /guides/sails-rigging-guide | 1.62% | 20 | 50.00% | 8.1pt | — |
| /guides | 1.19% | 18 | 38.89% | -3.0pt | 样本不足 |
| / | 1.41% | 48 | 22.92% | -19.0pt | 词页不匹配：改首段直答 / 补内容 |
| /guides/mods-coop-guide | 0.58% | 7 | 28.57% | -13.4pt | 样本不足 |
| /guides/beginner-guide | 1.04% | 9 | 66.67% | 24.7pt | 样本不足 |

