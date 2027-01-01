# Iron Nest Wiki（ironnestwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-03 → 2026-12-30（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **主判定表只用 GSC 的 CTR 口径**（批 1）；GA4 sessions / 参与率的联合判定见文末「GA4 落地页参与率」节（2027-01-01 起，批 2）——取不到 GA4 时不显示该节，MUST NOT 假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/beginner-guide | 2193 | 8 | 0.36% | 15.3 | 0.54% | 0.68 | how to play iron nest heavy turret simulator | — |
| /guides/target-spotting-guide | 1457 | 11 | 0.75% | 8.5 | 0.96% | 0.79 | iron nest bearing from spotter | — |
| /guides/loading-aiming-guide | 1359 | 9 | 0.66% | 11.5 | 0.54% | 1.23 | iron nest unload shell | — |
| /guides/controls-guide | 1264 | 11 | 0.87% | 9.8 | 0.96% | 0.91 | iron nest master power switch | — |
| /guides/map-measurements-guide | 1249 | 12 | 0.96% | 9.3 | 0.96% | 1.00 | iron nest compass | — |
| /guides | 1100 | 6 | 0.55% | 30.5 | — | — | iron nest wiki | 样本不足 |
| /guides/ballistic-calculator-guide | 928 | 5 | 0.54% | 11.2 | 0.54% | 1.00 | iron nest gun calibre | — |
| /guides/requisition-upgrade-guide | 731 | 9 | 1.23% | 8.0 | 0.96% | 1.28 | iron nest requisition console | — |
| /guides/achievements-medals-guide | 626 | 10 | 1.60% | 8.9 | 0.96% | 1.66 | iron nest medals | — |
| / | 591 | 0 | 0.00% | 22.4 | — | — | iron nest wiki | 样本不足 |
| /guides/reconnaissance-guide | 536 | 6 | 1.12% | 7.5 | 0.96% | 1.17 | iron nest why should i use scout plane instead of the cheaper star shell | — |
| /guides/shell-types-ammo-guide | 484 | 3 | 0.62% | 16.9 | 0.54% | 1.15 | drill shell iron nest | — |
| /tier-list | 484 | 2 | 0.41% | 11.9 | 0.54% | 0.77 | iron nest artillery ap or he | — |
| /guides/cat-companion-guide | 171 | 1 | 0.58% | 5.0 | 0.96% | 0.61 | iron nest cat | — |

## GA4 落地页参与率（§4.2 批 2：词页不匹配，2027-01-01 加）

- 口径：GSC 弱页行 join GA4 topPages（pagePath，近 30 天）；sessions ≥ 20 且 engagementRate 比本站参与率中位数（18.2%）低 10 个百分点以上 → 判「词页不匹配」。
- 动作三选一：改首段直答 / 拆页（词跨两个意图）/ 补内容（词比页深）。sessions < 20 不服判定（样本不足）。
- 只 join 得到 GA4 topPages 里出现的页（每站 top 10 PV 页），不在 top 10 的弱页不显示。

| 落地页 | GSC CTR | GA4 sessions | GA4 参与率 | 差值 vs 中位数 | 判定 |
|---|---|---:|---:|---:|---|
| /guides/beginner-guide | 0.36% | 21 | 19.05% | 0.8pt | — |
| /guides/target-spotting-guide | 0.75% | 20 | 45.00% | 26.8pt | — |
| /guides/loading-aiming-guide | 0.66% | 24 | 12.50% | -5.7pt | — |
| /guides/controls-guide | 0.87% | 39 | 17.95% | -0.3pt | — |
| /guides/map-measurements-guide | 0.96% | 34 | 17.65% | -0.6pt | — |
| /guides | 0.55% | 12 | 66.67% | 48.4pt | 样本不足 |
| /guides/ballistic-calculator-guide | 0.54% | 15 | 26.67% | 8.4pt | 样本不足 |
| /guides/requisition-upgrade-guide | 1.23% | 19 | 31.58% | 13.3pt | 样本不足 |

