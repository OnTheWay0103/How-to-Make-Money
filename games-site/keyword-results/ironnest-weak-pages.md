# Iron Nest Wiki（ironnestwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-04 → 2026-12-31（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **主判定表只用 GSC 的 CTR 口径**（批 1）；GA4 sessions / 参与率的联合判定见文末「GA4 落地页参与率」节（2027-01-01 起，批 2）——取不到 GA4 时不显示该节，MUST NOT 假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/beginner-guide | 2188 | 8 | 0.37% | 13.8 | — | — | how to play iron nest heavy turret simulator | 样本不足 |
| /guides/story-walkthrough-guide | 1974 | 14 | 0.71% | 9.9 | 0.88% | 0.80 | iron nest missions | — |
| /guides/target-spotting-guide | 1524 | 9 | 0.59% | 7.9 | 0.88% | 0.67 | iron nest bearing from spotter | — |
| /guides/controls-guide | 1264 | 11 | 0.87% | 9.7 | 0.88% | 0.98 | iron nest master power switch | — |
| /guides/map-measurements-guide | 1248 | 13 | 1.04% | 9.0 | 0.88% | 1.18 | iron nest compass | — |
| /guides | 966 | 8 | 0.83% | 29.1 | — | — | iron nest wiki | 样本不足 |
| /guides/requisition-upgrade-guide | 726 | 7 | 0.96% | 7.8 | 0.88% | 1.09 | iron nest requisition console | — |
| /guides/achievements-medals-guide | 658 | 9 | 1.37% | 8.2 | 0.88% | 1.55 | iron nest medals | — |
| /guides/reconnaissance-guide | 556 | 5 | 0.90% | 7.1 | 0.88% | 1.02 | iron nest why should i use scout plane instead of the cheaper star shell | — |
| / | 556 | 0 | 0.00% | 21.7 | — | — | iron nest wiki | 样本不足 |
| /guides/shell-types-ammo-guide | 477 | 4 | 0.84% | 15.9 | — | — | iron nest caliber | 样本不足 |
| /guides/cat-companion-guide | 176 | 1 | 0.57% | 5.1 | 0.88% | 0.64 | iron nest cat | — |

## GA4 落地页参与率（§4.2 批 2：词页不匹配，2027-01-01 加）

- 口径：GSC 弱页行 join GA4 topPages（pagePath，近 30 天）；sessions ≥ 20 且 engagementRate 比本站参与率中位数（18.1%）低 10 个百分点以上 → 判「词页不匹配」。
- 动作三选一：改首段直答 / 拆页（词跨两个意图）/ 补内容（词比页深）。sessions < 20 不服判定（样本不足）。
- 只 join 得到 GA4 topPages 里出现的页（每站 top 10 PV 页），不在 top 10 的弱页不显示。

| 落地页 | GSC CTR | GA4 sessions | GA4 参与率 | 差值 vs 中位数 | 判定 |
|---|---|---:|---:|---:|---|
| /guides/beginner-guide | 0.37% | 21 | 19.05% | 1.0pt | — |
| /guides/story-walkthrough-guide | 0.71% | 54 | 16.67% | -1.4pt | — |
| /guides/target-spotting-guide | 0.59% | 20 | 45.00% | 26.9pt | — |
| /guides/controls-guide | 0.87% | 39 | 17.95% | -0.1pt | — |
| /guides/map-measurements-guide | 1.04% | 33 | 18.18% | 0.1pt | — |
| /guides | 0.83% | 12 | 66.67% | 48.6pt | 样本不足 |
| /guides/requisition-upgrade-guide | 0.96% | 19 | 31.58% | 13.5pt | 样本不足 |

