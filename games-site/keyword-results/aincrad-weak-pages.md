# Aincrad Wiki（aincradwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-24 → 2026-12-21（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/builds-guide | 9509 | 238 | 2.50% | 5.9 | 1.50% | 1.67 | echoes of aincrad best build | — |
| /guides/multiplayer-coop-guide | 3065 | 13 | 0.42% | 7.1 | 1.50% | 0.28 | echoes of aincrad multiplayer | 改 title/description |
| /guides/leveling-guide | 2439 | 27 | 1.11% | 6.3 | 1.50% | 0.74 | max level in echoes of aincrad | — |
| /guides/ex-mod-guide | 2307 | 48 | 2.08% | 7.1 | 1.50% | 1.39 | echoes of aincrad mods | — |
| /guides/progression-guide | 2301 | 19 | 0.83% | 6.5 | 1.50% | 0.55 | echoes of aincrad max level | — |
| /guides/dual-wield-build | 1299 | 21 | 1.62% | 7.6 | 1.50% | 1.08 | echoes of aincrad dual wield | — |
| /guides/stats-attributes-guide | 840 | 11 | 1.31% | 7.2 | 1.50% | 0.87 | echoes of aincrad stats | — |
| /guides/weapons-guide | 771 | 10 | 1.30% | 11.8 | 0.85% | 1.52 | echoes of aincrad classes | — |
| /guides/golden-gate-bosses-guide | 645 | 29 | 4.50% | 4.6 | 1.50% | 3.00 | echoes of aincrad golden gates | — |
| /guides/rapier-build | 596 | 9 | 1.51% | 9.2 | 1.50% | 1.01 | echoes of aincrad rapier build | — |
| /guides/gear-farming-guide | 572 | 9 | 1.57% | 9.6 | 1.50% | 1.05 | aincrad gear | — |
| /guides/greatsword-build | 525 | 17 | 3.24% | 11.4 | 0.85% | 3.79 | echoes of aincrad best greatsword | — |
| /guides/sword-skills | 467 | 7 | 1.50% | 9.9 | 1.50% | 1.00 | skillatt sword blade | — |
| /guides/shield-build | 396 | 16 | 4.04% | 9.3 | 1.50% | 2.70 | shield build | — |
| /guides | 311 | 4 | 1.29% | 7.7 | 1.50% | 0.86 | aincrad | — |
| /guides/elemental-damage-guide | 273 | 1 | 0.37% | 15.9 | 0.85% | 0.43 | elemental damage | 改 title/description |
| /guides/solo-play-guide | 183 | 2 | 1.09% | 6.2 | 1.50% | 0.73 | is echoes of aincrad singleplayer? | — |
| /guides/legendary-weapons | 155 | 4 | 2.58% | 7.2 | 1.50% | 1.72 | echoes of aincrad legendary dagger | — |
| /guides/status-effects-guide | 154 | 2 | 1.30% | 8.7 | 1.50% | 0.87 | — | — |
| /guides/beginner-guide | 126 | 1 | 0.79% | 8.6 | 1.50% | 0.53 | early game | — |
| /guides/speedrun-tips | 117 | 1 | 0.85% | 12.8 | 0.85% | 1.00 | speedrun route | — |
| /guides/consumables-items-chart | 105 | 0 | 0.00% | 11.1 | 0.85% | 0.00 | healing potion aac | 改 title/description |

