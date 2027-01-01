# Moonlight Peaks Wiki（moonlightpeakswiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-03 → 2026-12-30（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **主判定表只用 GSC 的 CTR 口径**（批 1）；GA4 sessions / 参与率的联合判定见文末「GA4 落地页参与率」节（2027-01-01 起，批 2）——取不到 GA4 时不显示该节，MUST NOT 假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/money-guide | 8220 | 90 | 1.09% | 6.3 | 0.51% | 2.17 | moonlight peaks money making | — |
| /guides/romance-guide | 7239 | 44 | 0.61% | 8.4 | 0.51% | 1.20 | can you date multiple people in moonlight peaks | — |
| /guides/gift-guide | 6584 | 68 | 1.03% | 8.2 | 0.51% | 2.04 | ludo gifts moonlight peaks | — |
| /guides/potions-guide | 3942 | 6 | 0.15% | 7.8 | 0.51% | 0.30 | moonlight peaks sunscreen | 改 title/description |
| /guides/fishing-guide | 1992 | 7 | 0.35% | 8.4 | 0.51% | 0.70 | moonlight peaks fish | — |
| /guides/beginner-guide | 1781 | 7 | 0.39% | 12.4 | 0.39% | 1.00 | moonlight peaks beginner tips | — |
| /guides/advanced-guide | 888 | 2 | 0.23% | 14.4 | 0.39% | 0.57 | moonlight peaks wiki | — |
| / | 780 | 5 | 0.64% | 12.6 | 0.39% | 1.63 | moonlight peaks wiki | — |
| /guides | 514 | 7 | 1.36% | 17.8 | 0.39% | 3.46 | moonlight peaks guide | — |
| /tier-list | 315 | 0 | 0.00% | 13.2 | 0.39% | 0.00 | moonfruit seeds moonlight peaks | 改 title/description |
| /guides/mining-guide | 198 | 1 | 0.51% | 7.5 | 0.51% | 1.00 | how to mine moonlight | — |
| /guides/cooking-recipes-guide | 180 | 0 | 0.00% | 6.4 | 0.51% | 0.00 | gazpacho moonlight peaks | 改 title/description |

## GA4 落地页参与率（§4.2 批 2：词页不匹配，2027-01-01 加）

- 口径：GSC 弱页行 join GA4 topPages（pagePath，近 30 天）；sessions ≥ 20 且 engagementRate 比本站参与率中位数（21.6%）低 10 个百分点以上 → 判「词页不匹配」。
- 动作三选一：改首段直答 / 拆页（词跨两个意图）/ 补内容（词比页深）。sessions < 20 不服判定（样本不足）。
- 只 join 得到 GA4 topPages 里出现的页（每站 top 10 PV 页），不在 top 10 的弱页不显示。

| 落地页 | GSC CTR | GA4 sessions | GA4 参与率 | 差值 vs 中位数 | 判定 |
|---|---|---:|---:|---:|---|
| /guides/money-guide | 1.09% | 127 | 33.07% | 11.4pt | — |
| /guides/romance-guide | 0.61% | 65 | 21.54% | -0.1pt | — |
| /guides/gift-guide | 1.03% | 97 | 20.62% | -1.0pt | — |
| /guides/potions-guide | 0.15% | 17 | 17.65% | -4.0pt | 样本不足 |
| /guides/fishing-guide | 0.35% | 12 | 8.33% | -13.3pt | 样本不足 |
| /guides/beginner-guide | 0.39% | 13 | 46.15% | 24.5pt | 样本不足 |
| /guides/advanced-guide | 0.23% | 5 | 20.00% | -1.6pt | 样本不足 |
| / | 0.64% | 18 | 27.78% | 6.1pt | 样本不足 |
| /guides | 1.36% | 10 | 30.00% | 8.4pt | 样本不足 |

