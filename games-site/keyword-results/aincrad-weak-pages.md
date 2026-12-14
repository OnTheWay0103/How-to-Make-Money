# Aincrad Wiki（aincradwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-16 → 2026-12-13（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/builds-guide | 6715 | 175 | 2.61% | 5.5 | 1.44% | 1.81 | echoes of aincrad best build | — |
| /guides/multiplayer-coop-guide | 2534 | 11 | 0.43% | 6.7 | 1.44% | 0.30 | echoes of aincrad multiplayer | 改 title/description |
| /guides/leveling-guide | 2051 | 29 | 1.41% | 6.4 | 1.44% | 0.98 | echoes of aincrad xp farm | — |
| /guides/progression-guide | 1940 | 15 | 0.77% | 6.6 | 1.44% | 0.54 | echoes of aincrad max level | — |
| /guides/ex-mod-guide | 1655 | 32 | 1.93% | 7.0 | 1.44% | 1.34 | echoes of aincrad mods | — |
| /guides/dual-wield-build | 1120 | 26 | 2.32% | 7.6 | 1.44% | 1.61 | echoes of aincrad dual wield | — |
| /guides/weapons-guide | 649 | 8 | 1.23% | 12.0 | 1.03% | 1.20 | echoes of aincrad classes | — |
| /guides/stats-attributes-guide | 564 | 8 | 1.42% | 8.6 | 1.44% | 0.99 | echoes of aincrad stats | — |
| /guides/golden-gate-bosses-guide | 488 | 14 | 2.87% | 4.7 | 1.44% | 1.99 | echoes of aincrad golden gates | — |
| /guides/sword-skills | 456 | 6 | 1.32% | 9.7 | 1.44% | 0.91 | skillatt sword blade | — |
| /guides/greatsword-build | 453 | 14 | 3.09% | 12.2 | 1.03% | 3.01 | echoes of aincrad greatsword build | — |
| /guides/rapier-build | 437 | 5 | 1.14% | 11.0 | 1.03% | 1.11 | echoes of aincrad rapier build | — |
| /guides/elemental-damage-guide | 274 | 1 | 0.36% | 15.9 | 1.03% | 0.36 | elemental damage | 改 title/description |
| /guides | 193 | 3 | 1.55% | 9.4 | 1.44% | 1.08 | aincrad | — |
| /guides/solo-play-guide | 152 | 2 | 1.32% | 6.4 | 1.44% | 0.91 | aincrad game | — |
| /guides/legendary-weapons | 137 | 6 | 4.38% | 6.6 | 1.44% | 3.04 | — | — |
| /guides/status-effects-guide | 137 | 2 | 1.46% | 8.8 | 1.44% | 1.01 | — | — |
| /guides/beginner-guide | 117 | 0 | 0.00% | 9.8 | 1.44% | 0.00 | early game | 改 title/description |
| /guides/consumables-items-chart | 110 | 1 | 0.91% | 12.4 | 1.03% | 0.89 | energy potion aac | — |
| /guides/speedrun-tips | 107 | 0 | 0.00% | 11.8 | 1.03% | 0.00 | speedrun route | 改 title/description |

