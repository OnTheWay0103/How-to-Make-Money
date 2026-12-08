# Aincrad Wiki（aincradwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-09 → 2026-12-06（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/builds-guide | 7396 | 190 | 2.57% | 5.3 | 1.48% | 1.74 | echoes of aincrad best build | — |
| /guides/multiplayer-coop-guide | 2412 | 10 | 0.41% | 6.6 | 1.48% | 0.28 | echoes of aincrad multiplayer | 改 title/description |
| /guides/leveling-guide | 2220 | 43 | 1.94% | 5.9 | 1.48% | 1.31 | echoes of aincrad xp farm | — |
| /guides/progression-guide | 2041 | 19 | 0.93% | 6.1 | 1.48% | 0.63 | echoes of aincrad max level | — |
| /guides/ex-mod-guide | 1718 | 38 | 2.21% | 6.7 | 1.48% | 1.50 | echoes of aincrad mods | — |
| /guides/dual-wield-build | 1162 | 26 | 2.24% | 7.3 | 1.48% | 1.51 | echoes of aincrad dual wield | — |
| /guides/stats-attributes-guide | 580 | 8 | 1.38% | 8.3 | 1.48% | 0.93 | echoes of aincrad stats | — |
| /guides/sword-skills | 541 | 6 | 1.11% | 9.1 | 1.48% | 0.75 | skillatt sword blade | — |
| /guides/golden-gate-bosses-guide | 535 | 21 | 3.93% | 4.6 | 1.48% | 2.66 | echoes of aincrad golden gates | — |
| /guides/rapier-build | 531 | 8 | 1.51% | 9.5 | 1.48% | 1.02 | echoes of aincrad rapier build | — |
| /guides/gear-farming-guide | 488 | 6 | 1.23% | 9.1 | 1.48% | 0.83 | aincrad gear | — |
| /guides/shield-build | 367 | 7 | 1.91% | 9.7 | 1.48% | 1.29 | shield build | — |
| /guides/elemental-damage-guide | 267 | 2 | 0.75% | 13.7 | — | — | elemental damage | 样本不足 |
| /guides | 183 | 4 | 2.19% | 9.6 | 1.48% | 1.48 | aincrad | — |
| /guides/legendary-weapons | 173 | 8 | 4.62% | 5.7 | 1.48% | 3.13 | — | — |
| /guides/status-effects-guide | 148 | 2 | 1.35% | 8.2 | 1.48% | 0.91 | — | — |
| /guides/solo-play-guide | 138 | 2 | 1.45% | 5.7 | 1.48% | 0.98 | can you play solo | — |
| /guides/beginner-guide | 119 | 0 | 0.00% | 9.9 | 1.48% | 0.00 | early game | 改 title/description |
| /guides/consumables-items-chart | 109 | 1 | 0.92% | 9.1 | 1.48% | 0.62 | energy potion aac | — |

