# The Relic: First Guardian Wiki（relicfirstguardianwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-04 → 2026-12-31（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **主判定表只用 GSC 的 CTR 口径**（批 1）；GA4 sessions / 参与率的联合判定见文末「GA4 落地页参与率」节（2027-01-01 起，批 2）——取不到 GA4 时不显示该节，MUST NOT 假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides | 1656 | 44 | 2.66% | 7.3 | 2.66% | 1.00 | the relic first guardian walkthrough | — |
| /guides/builds-guide | 442 | 9 | 2.04% | 6.7 | 2.66% | 0.77 | the relic first guardian character creation | — |
| / | 368 | 12 | 3.26% | 12.3 | — | — | the relic first guardian | 样本不足 |
| /guides/weapons-guide | 347 | 19 | 5.48% | 5.5 | 2.66% | 2.06 | the relic first guardian weapons | — |
| /guides/all-bosses-list | 340 | 21 | 6.18% | 4.9 | 2.66% | 2.32 | the relic first guardian bosses | — |
| /guides/controls-settings-guide | 289 | 5 | 1.73% | 7.6 | 2.66% | 0.65 | the relic first guardian system requirements | — |
| /guides/difficulty-guide | 210 | 9 | 4.29% | 6.3 | 2.66% | 1.61 | the relic first guardian difficulty settings | — |
| /tier-list | 157 | 8 | 5.10% | 7.4 | 2.66% | 1.92 | the relic first guardian weapons | — |
| /guides/upgrade-system | 150 | 3 | 2.00% | 7.9 | 2.66% | 0.75 | relic shard | — |
| /guides/secret-areas | 149 | 6 | 4.03% | 12.7 | — | — | hidden relics | 样本不足 |
| /guides/combat-guide | 111 | 0 | 0.00% | 8.0 | 2.66% | 0.00 | how to start relic guardian | 改 title/description |

## GA4 落地页参与率（§4.2 批 2：词页不匹配，2027-01-01 加）

- 口径：GSC 弱页行 join GA4 topPages（pagePath，近 30 天）；sessions ≥ 20 且 engagementRate 比本站参与率中位数（52.8%）低 10 个百分点以上 → 判「词页不匹配」。
- 动作三选一：改首段直答 / 拆页（词跨两个意图）/ 补内容（词比页深）。sessions < 20 不服判定（样本不足）。
- 只 join 得到 GA4 topPages 里出现的页（每站 top 10 PV 页），不在 top 10 的弱页不显示。

| 落地页 | GSC CTR | GA4 sessions | GA4 参与率 | 差值 vs 中位数 | 判定 |
|---|---|---:|---:|---:|---|
| /guides | 2.66% | 53 | 52.83% | 0.0pt | — |
| /guides/builds-guide | 2.04% | 14 | 64.29% | 11.5pt | 样本不足 |
| / | 3.26% | 24 | 29.17% | -23.7pt | 词页不匹配：改首段直答 / 补内容 |
| /guides/weapons-guide | 5.48% | 24 | 62.50% | 9.7pt | — |
| /guides/all-bosses-list | 6.18% | 23 | 52.17% | -0.7pt | — |
| /guides/controls-settings-guide | 1.73% | 6 | 50.00% | -2.8pt | 样本不足 |
| /guides/difficulty-guide | 4.29% | 14 | 50.00% | -2.8pt | 样本不足 |
| /guides/upgrade-system | 2.00% | 15 | 33.33% | -19.5pt | 样本不足 |
| /guides/secret-areas | 4.03% | 9 | 66.67% | 13.8pt | 样本不足 |

