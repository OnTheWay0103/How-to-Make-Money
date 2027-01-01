# Witchspire Wiki（witchspirewiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-03 → 2026-12-30（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **主判定表只用 GSC 的 CTR 口径**（批 1）；GA4 sessions / 参与率的联合判定见文末「GA4 落地页参与率」节（2027-01-01 起，批 2）——取不到 GA4 时不显示该节，MUST NOT 假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/hearth-upgrade-guide | 1052 | 27 | 2.57% | 6.0 | 4.03% | 0.64 | witchspire best base location | — |
| /guides/crafting-guide | 599 | 7 | 1.17% | 11.3 | 0.97% | 1.21 | witchspire metal scrap | — |
| /guides/spell-gems-guide | 561 | 32 | 5.70% | 5.2 | 4.03% | 1.41 | witchspire spell gems | — |
| /guides/main-quest-walkthrough | 393 | 3 | 0.76% | 11.4 | 0.97% | 0.79 | activate the bridge witchspire | — |
| / | 310 | 36 | 11.61% | 11.3 | 0.97% | 12.02 | witchspire wiki | — |
| /guides/elements-mechanics-guide | 272 | 13 | 4.78% | 6.8 | 4.03% | 1.19 | witchspire elements | — |
| /guides | 268 | 2 | 0.75% | 24.9 | — | — | witchspire wiki | 样本不足 |
| /guides/timberline-basin-guide | 248 | 10 | 4.03% | 5.7 | 4.03% | 1.00 | timberline basin witchspire | — |
| /guides/beginner-guide | 231 | 1 | 0.43% | 15.8 | 0.97% | 0.45 | witchspire wiki | 改 title/description |
| /guides/coop-troubleshooting-guide | 200 | 0 | 0.00% | 6.2 | 4.03% | 0.00 | witchspire servers | 改 title/description |
| /guides/tier-list | 193 | 13 | 6.74% | 6.9 | 4.03% | 1.67 | witchspire familiars tier list | — |
| /guides/best-coven-guide | 182 | 1 | 0.55% | 10.0 | 4.03% | 0.14 | witchspire best class | 改 title/description |

## GA4 落地页参与率（§4.2 批 2：词页不匹配，2027-01-01 加）

- 口径：GSC 弱页行 join GA4 topPages（pagePath，近 30 天）；sessions ≥ 20 且 engagementRate 比本站参与率中位数（34.2%）低 10 个百分点以上 → 判「词页不匹配」。
- 动作三选一：改首段直答 / 拆页（词跨两个意图）/ 补内容（词比页深）。sessions < 20 不服判定（样本不足）。
- 只 join 得到 GA4 topPages 里出现的页（每站 top 10 PV 页），不在 top 10 的弱页不显示。

| 落地页 | GSC CTR | GA4 sessions | GA4 参与率 | 差值 vs 中位数 | 判定 |
|---|---|---:|---:|---:|---|
| /guides/hearth-upgrade-guide | 2.57% | 38 | 34.21% | 0.0pt | — |
| /guides/crafting-guide | 1.17% | 8 | 62.50% | 28.3pt | 样本不足 |
| /guides/spell-gems-guide | 5.70% | 38 | 26.32% | -7.9pt | — |
| /guides/main-quest-walkthrough | 0.76% | 7 | 42.86% | 8.6pt | 样本不足 |
| / | 11.61% | 38 | 39.47% | 5.3pt | — |
| /guides/elements-mechanics-guide | 4.78% | 19 | 21.05% | -13.2pt | 样本不足 |
| /guides/timberline-basin-guide | 4.03% | 11 | 63.64% | 29.4pt | 样本不足 |
| /guides/tier-list | 6.74% | 13 | 61.54% | 27.3pt | 样本不足 |
| /guides/best-coven-guide | 0.55% | 8 | 62.50% | 28.3pt | 样本不足 |

