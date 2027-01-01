# Lacey（laceysflashgameswiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-03 → 2026-12-30（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **主判定表只用 GSC 的 CTR 口径**（批 1）；GA4 sessions / 参与率的联合判定见文末「GA4 落地页参与率」节（2027-01-01 起，批 2）——取不到 GA4 时不显示该节，MUST NOT 假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/beginner-guide | 6941 | 108 | 1.56% | 7.0 | 1.56% | 1.00 | maisies magic potions guide | — |
| /guides/codes-and-arg-secrets | 1552 | 30 | 1.93% | 6.2 | 1.56% | 1.24 | lacey love meter codes | — |
| / | 1306 | 23 | 1.76% | 7.5 | 1.56% | 1.13 | lacey games wiki | — |
| /guides/faq | 779 | 0 | 0.00% | 7.6 | 1.56% | 0.00 | how long is laceys flash games | 改 title/description |
| /about | 280 | 1 | 0.36% | 8.5 | 1.56% | 0.23 | lacey flash games wiki | 改 title/description |

## GA4 落地页参与率（§4.2 批 2：词页不匹配，2027-01-01 加）

- 口径：GSC 弱页行 join GA4 topPages（pagePath，近 30 天）；sessions ≥ 20 且 engagementRate 比本站参与率中位数（37.9%）低 10 个百分点以上 → 判「词页不匹配」。
- 动作三选一：改首段直答 / 拆页（词跨两个意图）/ 补内容（词比页深）。sessions < 20 不服判定（样本不足）。
- 只 join 得到 GA4 topPages 里出现的页（每站 top 10 PV 页），不在 top 10 的弱页不显示。

| 落地页 | GSC CTR | GA4 sessions | GA4 参与率 | 差值 vs 中位数 | 判定 |
|---|---|---:|---:|---:|---|
| /guides/beginner-guide | 1.56% | 125 | 42.40% | 4.5pt | — |
| /guides/codes-and-arg-secrets | 1.93% | 35 | 42.86% | 5.0pt | — |
| / | 1.76% | 40 | 30.00% | -7.9pt | — |
| /guides/faq | 0.00% | 4 | 25.00% | -12.9pt | 样本不足 |
| /about | 0.36% | 2 | 0.00% | -37.9pt | 样本不足 |

