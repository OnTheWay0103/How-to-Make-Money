# Aincrad Wiki（aincradwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-02 → 2026-12-29（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/builds-guide | 13537 | 333 | 2.46% | 5.7 | 1.70% | 1.45 | echoes of aincrad best build | — |
| /guides/multiplayer-coop-guide | 3446 | 10 | 0.29% | 7.2 | 1.70% | 0.17 | echoes of aincrad multiplayer | 改 title/description |
| /guides/progression-guide | 2941 | 25 | 0.85% | 6.3 | 1.70% | 0.50 | echoes of aincrad max level | — |
| /guides/leveling-guide | 2791 | 41 | 1.47% | 5.8 | 1.70% | 0.87 | max level in echoes of aincrad | — |
| /guides/ex-mod-guide | 2644 | 65 | 2.46% | 6.8 | 1.70% | 1.45 | echoes of aincrad mods | — |
| /guides/dual-wield-build | 1625 | 29 | 1.78% | 6.8 | 1.70% | 1.05 | echoes of aincrad dual wield | — |
| /guides/stats-attributes-guide | 1123 | 17 | 1.51% | 6.5 | 1.70% | 0.89 | echoes of aincrad stats | — |
| /guides/rapier-build | 840 | 20 | 2.38% | 7.5 | 1.70% | 1.40 | echoes of aincrad rapier build | — |
| /guides/golden-gate-bosses-guide | 822 | 38 | 4.62% | 4.6 | 1.70% | 2.72 | echoes of aincrad golden gates | — |
| /guides/greatsword-build | 685 | 19 | 2.77% | 8.7 | 1.70% | 1.63 | echoes of aincrad best greatsword | — |
| /guides/gear-farming-guide | 648 | 9 | 1.39% | 8.5 | 1.70% | 0.82 | aincrad gear | — |
| /guides/pc-mods-guide | 589 | 10 | 1.70% | 6.5 | 1.70% | 1.00 | echoes of aincrad mods | — |
| /guides/sword-skills | 581 | 9 | 1.55% | 8.8 | 1.70% | 0.91 | best weapon | — |
| /guides/shield-build | 404 | 18 | 4.46% | 7.9 | 1.70% | 2.62 | echoes of aincrad sword and shield build | — |
| /guides | 399 | 9 | 2.26% | 7.7 | 1.70% | 1.33 | echoes of aincrad curved sword | — |
| /guides/legendary-weapons | 360 | 18 | 5.00% | 6.0 | 1.70% | 2.94 | echoes of aincrad legendary weapons | — |
| /guides/elemental-damage-guide | 264 | 1 | 0.38% | 14.8 | — | — | elemental damage | 样本不足 |
| /guides/solo-play-guide | 236 | 1 | 0.42% | 5.5 | 1.70% | 0.25 | echoes of aincrad | 改 title/description |
| /guides/status-effects-guide | 220 | 2 | 0.91% | 7.5 | 1.70% | 0.54 | chained echoes status effects | — |
| /guides/beginner-guide | 177 | 2 | 1.13% | 8.4 | 1.70% | 0.67 | near the start | — |

