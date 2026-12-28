# Iron Nest Wiki（ironnestwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-30 → 2026-12-27（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/beginner-guide | 2103 | 7 | 0.33% | 15.6 | 0.42% | 0.80 | how to play iron nest heavy turret simulator | — |
| /guides/target-spotting-guide | 1383 | 11 | 0.80% | 8.7 | 1.14% | 0.70 | iron nest bearing from spotter | — |
| /guides/loading-aiming-guide | 1305 | 8 | 0.61% | 11.8 | 0.42% | 1.47 | iron nest unload shell | — |
| /guides/controls-guide | 1238 | 11 | 0.89% | 9.9 | 1.14% | 0.78 | iron nest controller | — |
| /guides/map-measurements-guide | 1206 | 13 | 1.08% | 9.4 | 1.14% | 0.94 | iron nest compass | — |
| /guides | 1141 | 7 | 0.61% | 30.1 | — | — | iron nest wiki | 样本不足 |
| /guides/ballistic-calculator-guide | 917 | 5 | 0.55% | 11.2 | 0.42% | 1.31 | iron nest how to calculate flight time | — |
| /guides/requisition-upgrade-guide | 689 | 8 | 1.16% | 8.2 | 1.14% | 1.02 | iron nest requisition console | — |
| / | 604 | 0 | 0.00% | 22.1 | — | — | iron nest wiki | 样本不足 |
| /guides/achievements-medals-guide | 587 | 10 | 1.70% | 9.0 | 1.14% | 1.49 | iron nest medals | — |
| /guides/reconnaissance-guide | 525 | 6 | 1.14% | 7.5 | 1.14% | 1.00 | iron nest why should i use scout plane instead of the cheaper star shell | — |
| /tier-list | 480 | 2 | 0.42% | 12.4 | 0.42% | 1.00 | iron nest artillery ap or he | — |
| /guides/shell-types-ammo-guide | 479 | 2 | 0.42% | 17.2 | 0.42% | 1.00 | drill shell iron nest | — |
| /guides/cat-companion-guide | 167 | 2 | 1.20% | 5.0 | 1.14% | 1.05 | iron nest cat | — |

