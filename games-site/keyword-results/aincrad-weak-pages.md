# Aincrad Wiki（aincradwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-20 → 2026-12-17（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/builds-guide | 7463 | 204 | 2.73% | 5.6 | 1.35% | 2.02 | echoes of aincrad best build | — |
| /guides/multiplayer-coop-guide | 2821 | 13 | 0.46% | 6.8 | 1.35% | 0.34 | echoes of aincrad multiplayer | 改 title/description |
| /guides/leveling-guide | 2276 | 28 | 1.23% | 6.3 | 1.35% | 0.91 | max level in echoes of aincrad | — |
| /guides/progression-guide | 2047 | 13 | 0.64% | 6.6 | 1.35% | 0.47 | echoes of aincrad max level | 改 title/description |
| /guides/ex-mod-guide | 1909 | 37 | 1.94% | 7.1 | 1.35% | 1.43 | echoes of aincrad mods | — |
| /guides/dual-wield-build | 1208 | 25 | 2.07% | 7.6 | 1.35% | 1.53 | echoes of aincrad dual wield | — |
| /guides/stats-attributes-guide | 678 | 9 | 1.33% | 8.1 | 1.35% | 0.98 | echoes of aincrad stats | — |
| /guides/weapons-guide | 676 | 8 | 1.18% | 12.0 | 0.35% | 3.41 | echoes of aincrad classes | — |
| /guides/golden-gate-bosses-guide | 522 | 19 | 3.64% | 4.7 | 1.35% | 2.69 | echoes of aincrad golden gates | — |
| /guides/greatsword-build | 485 | 17 | 3.51% | 11.9 | 0.35% | 10.09 | echoes of aincrad greatsword build | — |
| /guides/sword-skills | 455 | 7 | 1.54% | 9.7 | 1.35% | 1.14 | skillatt sword blade | — |
| /guides/elemental-damage-guide | 288 | 1 | 0.35% | 16.2 | 0.35% | 1.00 | elemental damage | — |
| /guides | 225 | 2 | 0.89% | 8.6 | 1.35% | 0.66 | aincrad | — |
| /guides/solo-play-guide | 180 | 2 | 1.11% | 6.4 | 1.35% | 0.82 | aincrad game | — |
| /guides/status-effects-guide | 145 | 2 | 1.38% | 8.6 | 1.35% | 1.02 | — | — |
| /guides/legendary-weapons | 141 | 4 | 2.84% | 6.7 | 1.35% | 2.10 | — | — |
| /guides/beginner-guide | 120 | 1 | 0.83% | 9.8 | 1.35% | 0.62 | early game | — |
| /guides/speedrun-tips | 116 | 0 | 0.00% | 12.9 | 0.35% | 0.00 | speedrun route | 改 title/description |
| /guides/consumables-items-chart | 112 | 0 | 0.00% | 12.5 | 0.35% | 0.00 | energy potion aac | 改 title/description |

