# Aincrad Wiki（aincradwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-11 → 2026-12-08（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/builds-guide | 6800 | 177 | 2.60% | 5.5 | 1.48% | 1.76 | echoes of aincrad best build | — |
| /guides/multiplayer-coop-guide | 2344 | 9 | 0.38% | 6.6 | 1.48% | 0.26 | echoes of aincrad multiplayer | 改 title/description |
| /guides/leveling-guide | 2078 | 38 | 1.83% | 6.1 | 1.48% | 1.24 | echoes of aincrad xp farm | — |
| /guides/progression-guide | 1970 | 18 | 0.91% | 6.3 | 1.48% | 0.62 | echoes of aincrad max level | — |
| /guides/ex-mod-guide | 1640 | 35 | 2.13% | 7.0 | 1.48% | 1.44 | echoes of aincrad mods | — |
| /guides/dual-wield-build | 1087 | 22 | 2.02% | 7.5 | 1.48% | 1.37 | echoes of aincrad dual wield | — |
| /guides/weapons-guide | 669 | 7 | 1.05% | 11.2 | 1.05% | 1.00 | echoes of aincrad classes | — |
| /guides/stats-attributes-guide | 546 | 8 | 1.47% | 8.5 | 1.48% | 0.99 | echoes of aincrad stats | — |
| /guides/golden-gate-bosses-guide | 514 | 17 | 3.31% | 4.8 | 1.48% | 2.24 | echoes of aincrad golden gates | — |
| /guides/rapier-build | 502 | 6 | 1.20% | 10.0 | 1.48% | 0.81 | echoes of aincrad rapier build | — |
| /guides/sword-skills | 499 | 6 | 1.20% | 9.2 | 1.48% | 0.81 | skillatt sword blade | — |
| /guides/gear-farming-guide | 461 | 6 | 1.30% | 9.3 | 1.48% | 0.88 | aincrad gear | — |
| /guides/greatsword-build | 434 | 17 | 3.92% | 11.6 | 1.05% | 3.74 | echoes of aincrad greatsword build | — |
| /guides/elemental-damage-guide | 263 | 1 | 0.38% | 14.2 | 1.05% | 0.36 | elemental damage | 改 title/description |
| /guides | 183 | 4 | 2.19% | 9.7 | 1.48% | 1.48 | aincrad | — |
| /guides/legendary-weapons | 158 | 8 | 5.06% | 6.2 | 1.48% | 3.42 | — | — |
| /guides/status-effects-guide | 145 | 1 | 0.69% | 8.7 | 1.48% | 0.47 | — | 改 title/description |
| /guides/solo-play-guide | 134 | 2 | 1.49% | 6.6 | 1.48% | 1.01 | is echoes of aincrad multiplayer | — |
| /guides/consumables-items-chart | 102 | 1 | 0.98% | 9.3 | 1.48% | 0.66 | energy potion aac | — |

