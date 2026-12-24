# Aincrad Wiki（aincradwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-26 → 2026-12-23（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/builds-guide | 10080 | 253 | 2.51% | 6.0 | 1.47% | 1.71 | echoes of aincrad best build | — |
| /guides/multiplayer-coop-guide | 3103 | 11 | 0.35% | 7.1 | 1.47% | 0.24 | echoes of aincrad multiplayer | 改 title/description |
| /guides/leveling-guide | 2487 | 26 | 1.05% | 6.3 | 1.47% | 0.71 | max level in echoes of aincrad | — |
| /guides/ex-mod-guide | 2403 | 50 | 2.08% | 7.1 | 1.47% | 1.41 | echoes of aincrad mods | — |
| /guides/progression-guide | 2371 | 20 | 0.84% | 6.4 | 1.47% | 0.57 | echoes of aincrad max level | — |
| /guides/dual-wield-build | 1347 | 20 | 1.48% | 7.5 | 1.47% | 1.01 | echoes of aincrad dual wield | — |
| /guides/stats-attributes-guide | 879 | 11 | 1.25% | 7.0 | 1.47% | 0.85 | echoes of aincrad stats | — |
| /guides/weapons-guide | 807 | 9 | 1.12% | 11.4 | 0.84% | 1.33 | echoes of aincrad classes | — |
| /guides/golden-gate-bosses-guide | 668 | 29 | 4.34% | 4.6 | 1.47% | 2.95 | echoes of aincrad golden gates | — |
| /guides/rapier-build | 628 | 11 | 1.75% | 8.9 | 1.47% | 1.19 | echoes of aincrad rapier build | — |
| /guides/gear-farming-guide | 600 | 11 | 1.83% | 9.5 | 1.47% | 1.25 | aincrad gear | — |
| /guides/greatsword-build | 556 | 19 | 3.42% | 11.1 | 0.84% | 4.07 | echoes of aincrad best greatsword | — |
| /guides/sword-skills | 476 | 7 | 1.47% | 9.7 | 1.47% | 1.00 | best weapon | — |
| /guides/shield-build | 404 | 17 | 4.21% | 9.0 | 1.47% | 2.86 | shield build | — |
| /guides | 328 | 4 | 1.22% | 7.6 | 1.47% | 0.83 | aincrad | — |
| /guides/elemental-damage-guide | 264 | 1 | 0.38% | 15.9 | 0.84% | 0.45 | elemental damage | 改 title/description |
| /guides/solo-play-guide | 185 | 2 | 1.08% | 5.7 | 1.47% | 0.74 | is echoes of aincrad singleplayer? | — |
| /guides/legendary-weapons | 172 | 6 | 3.49% | 7.0 | 1.47% | 2.37 | echoes of aincrad legendary weapons | — |
| /guides/status-effects-guide | 156 | 1 | 0.64% | 8.7 | 1.47% | 0.44 | — | 改 title/description |
| /guides/beginner-guide | 125 | 1 | 0.80% | 8.7 | 1.47% | 0.54 | early game | — |
| /guides/speedrun-tips | 119 | 1 | 0.84% | 12.6 | 0.84% | 1.00 | speedrun route | — |
| /guides/consumables-items-chart | 104 | 0 | 0.00% | 11.2 | 0.84% | 0.00 | healing potion aac | 改 title/description |

