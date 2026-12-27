# Aincrad Wiki（aincradwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-29 → 2026-12-26（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/builds-guide | 12184 | 304 | 2.50% | 5.8 | 1.43% | 1.75 | echoes of aincrad best build | — |
| /guides/multiplayer-coop-guide | 3294 | 11 | 0.33% | 7.1 | 1.43% | 0.23 | echoes of aincrad multiplayer | 改 title/description |
| /guides/progression-guide | 2755 | 24 | 0.87% | 6.3 | 1.43% | 0.61 | echoes of aincrad max level | — |
| /guides/leveling-guide | 2605 | 36 | 1.38% | 6.2 | 1.43% | 0.97 | max level in echoes of aincrad | — |
| /guides/ex-mod-guide | 2602 | 53 | 2.04% | 7.0 | 1.43% | 1.43 | echoes of aincrad mods | — |
| /guides/dual-wield-build | 1526 | 25 | 1.64% | 7.2 | 1.43% | 1.15 | echoes of aincrad dual wield | — |
| /guides/stats-attributes-guide | 1021 | 15 | 1.47% | 6.7 | 1.43% | 1.03 | echoes of aincrad stats | — |
| /guides/rapier-build | 758 | 17 | 2.24% | 8.2 | 1.43% | 1.57 | echoes of aincrad rapier build | — |
| /guides/golden-gate-bosses-guide | 754 | 38 | 5.04% | 4.6 | 1.43% | 3.54 | echoes of aincrad golden gates | — |
| /guides/gear-farming-guide | 632 | 8 | 1.27% | 9.0 | 1.43% | 0.89 | aincrad gear | — |
| /guides/sword-skills | 544 | 9 | 1.65% | 9.4 | 1.43% | 1.16 | best weapon | — |
| /guides/shield-build | 401 | 19 | 4.74% | 8.5 | 1.43% | 3.32 | echoes of aincrad sword and shield build | — |
| /guides | 377 | 5 | 1.33% | 7.7 | 1.43% | 0.93 | echoes of aincrad curved sword | — |
| /guides/pc-mods-guide | 361 | 4 | 1.11% | 6.5 | 1.43% | 0.78 | echoes of aincrad mods | — |
| /guides/legendary-weapons | 291 | 11 | 3.78% | 6.4 | 1.43% | 2.65 | echoes of aincrad legendary weapons | — |
| /guides/elemental-damage-guide | 267 | 1 | 0.37% | 15.1 | 0.37% | 1.00 | elemental damage | — |
| /guides/solo-play-guide | 221 | 2 | 0.90% | 5.5 | 1.43% | 0.63 | echoes of aincrad | — |
| /guides/status-effects-guide | 191 | 1 | 0.52% | 8.0 | 1.43% | 0.37 | chained echoes status effects | 改 title/description |
| /guides/beginner-guide | 141 | 1 | 0.71% | 8.6 | 1.43% | 0.50 | near the start | 改 title/description |
| /guides/speedrun-tips | 129 | 1 | 0.78% | 11.2 | 0.37% | 2.07 | how to speed eyrie | — |
| /guides/consumables-items-chart | 105 | 0 | 0.00% | 11.3 | 0.37% | 0.00 | healing potion aac | 改 title/description |

