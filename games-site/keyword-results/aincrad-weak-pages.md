# Aincrad Wiki（aincradwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-30 → 2026-12-27（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/builds-guide | 12829 | 316 | 2.46% | 5.7 | 1.61% | 1.53 | echoes of aincrad best build | — |
| /guides/multiplayer-coop-guide | 3360 | 10 | 0.30% | 7.1 | 1.61% | 0.18 | echoes of aincrad multiplayer | 改 title/description |
| /guides/progression-guide | 2811 | 24 | 0.85% | 6.3 | 1.61% | 0.53 | echoes of aincrad max level | — |
| /guides/leveling-guide | 2717 | 37 | 1.36% | 6.0 | 1.61% | 0.84 | max level in echoes of aincrad | — |
| /guides/ex-mod-guide | 2615 | 57 | 2.18% | 6.9 | 1.61% | 1.35 | echoes of aincrad mods | — |
| /guides/dual-wield-build | 1577 | 28 | 1.78% | 7.0 | 1.61% | 1.10 | echoes of aincrad dual wield | — |
| /guides/stats-attributes-guide | 1060 | 15 | 1.42% | 6.7 | 1.61% | 0.88 | echoes of aincrad stats | — |
| /guides/rapier-build | 799 | 20 | 2.50% | 7.9 | 1.61% | 1.55 | echoes of aincrad rapier build | — |
| /guides/golden-gate-bosses-guide | 784 | 40 | 5.10% | 4.6 | 1.61% | 3.16 | echoes of aincrad golden gates | — |
| /guides/greatsword-build | 668 | 19 | 2.84% | 9.5 | 1.61% | 1.76 | echoes of aincrad best greatsword | — |
| /guides/gear-farming-guide | 640 | 9 | 1.41% | 8.8 | 1.61% | 0.87 | aincrad gear | — |
| /guides/sword-skills | 558 | 9 | 1.61% | 9.0 | 1.61% | 1.00 | best weapon | — |
| /guides/pc-mods-guide | 483 | 7 | 1.45% | 6.5 | 1.61% | 0.90 | echoes of aincrad mods | — |
| /guides/shield-build | 404 | 18 | 4.46% | 8.2 | 1.61% | 2.76 | echoes of aincrad sword and shield build | — |
| /guides | 395 | 8 | 2.03% | 7.7 | 1.61% | 1.26 | echoes of aincrad curved sword | — |
| /guides/legendary-weapons | 317 | 15 | 4.73% | 6.2 | 1.61% | 2.93 | echoes of aincrad legendary weapons | — |
| /guides/elemental-damage-guide | 267 | 1 | 0.37% | 15.0 | — | — | elemental damage | 样本不足 |
| /guides/solo-play-guide | 228 | 2 | 0.88% | 5.5 | 1.61% | 0.54 | echoes of aincrad | — |
| /guides/status-effects-guide | 203 | 2 | 0.99% | 7.6 | 1.61% | 0.61 | chained echoes status effects | — |
| /guides/beginner-guide | 160 | 2 | 1.25% | 8.5 | 1.61% | 0.78 | near the start | — |
| /guides/consumables-items-chart | 101 | 0 | 0.00% | 11.1 | — | — | healing potion aac | 样本不足 |

