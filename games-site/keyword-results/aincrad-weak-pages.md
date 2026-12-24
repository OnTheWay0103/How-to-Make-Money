# Aincrad Wiki（aincradwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-26 → 2026-12-23（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/builds-guide | 10687 | 265 | 2.48% | 5.9 | 1.46% | 1.69 | echoes of aincrad best build | — |
| /guides/multiplayer-coop-guide | 3107 | 9 | 0.29% | 7.1 | 1.46% | 0.20 | echoes of aincrad multiplayer | 改 title/description |
| /guides/leveling-guide | 2559 | 28 | 1.09% | 6.2 | 1.46% | 0.75 | max level in echoes of aincrad | — |
| /guides/progression-guide | 2461 | 20 | 0.81% | 6.3 | 1.46% | 0.55 | echoes of aincrad max level | — |
| /guides/ex-mod-guide | 2453 | 51 | 2.08% | 7.1 | 1.46% | 1.42 | echoes of aincrad mods | — |
| /guides/dual-wield-build | 1389 | 24 | 1.73% | 7.5 | 1.46% | 1.18 | echoes of aincrad dual wield | — |
| /guides/stats-attributes-guide | 916 | 11 | 1.20% | 6.9 | 1.46% | 0.82 | echoes of aincrad stats | — |
| /guides/weapons-guide | 871 | 11 | 1.26% | 11.4 | 0.59% | 2.14 | echoes of aincrad classes | — |
| /guides/golden-gate-bosses-guide | 684 | 33 | 4.82% | 4.6 | 1.46% | 3.29 | echoes of aincrad golden gates | — |
| /guides/rapier-build | 659 | 14 | 2.12% | 8.9 | 1.46% | 1.45 | echoes of aincrad rapier build | — |
| /guides/gear-farming-guide | 610 | 12 | 1.97% | 9.4 | 1.46% | 1.34 | aincrad gear | — |
| /guides/sword-skills | 478 | 7 | 1.46% | 9.8 | 1.46% | 1.00 | best weapon | — |
| /guides/shield-build | 408 | 17 | 4.17% | 8.9 | 1.46% | 2.85 | shield build | — |
| /guides | 343 | 4 | 1.17% | 7.7 | 1.46% | 0.80 | aincrad | — |
| /guides/elemental-damage-guide | 272 | 1 | 0.37% | 15.7 | 0.59% | 0.62 | elemental damage | — |
| /guides/legendary-weapons | 209 | 8 | 3.83% | 6.8 | 1.46% | 2.61 | echoes of aincrad legendary weapons | — |
| /guides/solo-play-guide | 188 | 2 | 1.06% | 5.7 | 1.46% | 0.73 | is echoes of aincrad singleplayer? | — |
| /guides/status-effects-guide | 158 | 1 | 0.63% | 8.7 | 1.46% | 0.43 | — | 改 title/description |
| /guides/beginner-guide | 129 | 1 | 0.78% | 8.8 | 1.46% | 0.53 | early game | — |
| /guides/speedrun-tips | 123 | 1 | 0.81% | 12.6 | 0.59% | 1.38 | speedrun route | — |
| /guides/consumables-items-chart | 104 | 0 | 0.00% | 11.2 | 0.59% | 0.00 | healing potion aac | 改 title/description |

