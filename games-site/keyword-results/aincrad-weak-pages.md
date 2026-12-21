# Aincrad Wiki（aincradwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-23 → 2026-12-20（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/builds-guide | 7908 | 210 | 2.66% | 5.7 | 1.58% | 1.68 | echoes of aincrad best build | — |
| /guides/multiplayer-coop-guide | 2915 | 12 | 0.41% | 7.0 | 1.58% | 0.26 | echoes of aincrad multiplayer | 改 title/description |
| /guides/leveling-guide | 2330 | 28 | 1.20% | 6.4 | 1.58% | 0.76 | max level in echoes of aincrad | — |
| /guides/progression-guide | 2073 | 15 | 0.72% | 6.6 | 1.58% | 0.46 | echoes of aincrad max level | 改 title/description |
| /guides/ex-mod-guide | 2032 | 42 | 2.07% | 7.1 | 1.58% | 1.31 | echoes of aincrad mods | — |
| /guides/dual-wield-build | 1219 | 21 | 1.72% | 7.7 | 1.58% | 1.09 | echoes of aincrad dual wield | — |
| /guides/stats-attributes-guide | 708 | 10 | 1.41% | 8.0 | 1.58% | 0.89 | echoes of aincrad stats | — |
| /guides/weapons-guide | 652 | 9 | 1.38% | 12.1 | 0.87% | 1.59 | echoes of aincrad classes | — |
| /guides/golden-gate-bosses-guide | 548 | 21 | 3.83% | 4.7 | 1.58% | 2.43 | echoes of aincrad golden gates | — |
| /guides/rapier-build | 541 | 9 | 1.66% | 9.8 | 1.58% | 1.05 | echoes of aincrad rapier build | — |
| /guides/gear-farming-guide | 486 | 8 | 1.65% | 10.0 | 1.58% | 1.04 | gear farming | — |
| /guides/greatsword-build | 475 | 16 | 3.37% | 12.1 | 0.87% | 3.87 | echoes of aincrad best greatsword | — |
| /guides/sword-skills | 443 | 7 | 1.58% | 9.9 | 1.58% | 1.00 | skillatt sword blade | — |
| /guides/shield-build | 376 | 11 | 2.93% | 9.6 | 1.58% | 1.85 | shield build | — |
| /guides/elemental-damage-guide | 275 | 1 | 0.36% | 15.9 | 0.87% | 0.42 | elemental damage | 改 title/description |
| /guides | 265 | 4 | 1.51% | 8.4 | 1.58% | 0.96 | aincrad | — |
| /guides/solo-play-guide | 177 | 2 | 1.13% | 6.4 | 1.58% | 0.72 | aincrad game | — |
| /guides/status-effects-guide | 149 | 2 | 1.34% | 8.8 | 1.58% | 0.85 | — | — |
| /guides/legendary-weapons | 124 | 2 | 1.61% | 7.0 | 1.58% | 1.02 | — | — |
| /guides/beginner-guide | 115 | 1 | 0.87% | 8.6 | 1.58% | 0.55 | early game | — |
| /guides/speedrun-tips | 115 | 1 | 0.87% | 12.8 | 0.87% | 1.00 | speedrun route | — |
| /guides/consumables-items-chart | 107 | 0 | 0.00% | 12.1 | 0.87% | 0.00 | energy potion aac | 改 title/description |

