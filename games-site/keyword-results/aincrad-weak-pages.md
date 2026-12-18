# Aincrad Wiki（aincradwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-20 → 2026-12-17（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/builds-guide | 7246 | 201 | 2.77% | 5.6 | 1.42% | 1.96 | echoes of aincrad best build | — |
| /guides/multiplayer-coop-guide | 2763 | 13 | 0.47% | 6.9 | 1.42% | 0.33 | echoes of aincrad multiplayer | 改 title/description |
| /guides/leveling-guide | 2223 | 28 | 1.26% | 6.4 | 1.42% | 0.89 | max level in echoes of aincrad | — |
| /guides/progression-guide | 2004 | 12 | 0.60% | 6.6 | 1.42% | 0.42 | echoes of aincrad max level | 改 title/description |
| /guides/ex-mod-guide | 1879 | 37 | 1.97% | 7.1 | 1.42% | 1.39 | echoes of aincrad mods | — |
| /guides/dual-wield-build | 1187 | 24 | 2.02% | 7.6 | 1.42% | 1.43 | echoes of aincrad dual wield | — |
| /guides/stats-attributes-guide | 662 | 9 | 1.36% | 8.1 | 1.42% | 0.96 | echoes of aincrad stats | — |
| /guides/weapons-guide | 653 | 8 | 1.23% | 12.2 | 0.36% | 3.44 | echoes of aincrad classes | — |
| /guides/golden-gate-bosses-guide | 506 | 19 | 3.75% | 4.7 | 1.42% | 2.65 | echoes of aincrad golden gates | — |
| /guides/greatsword-build | 472 | 17 | 3.60% | 12.1 | 0.36% | 10.12 | echoes of aincrad best greatsword | — |
| /guides/sword-skills | 440 | 7 | 1.59% | 9.8 | 1.42% | 1.12 | skillatt sword blade | — |
| /guides/shield-build | 368 | 10 | 2.72% | 9.8 | 1.42% | 1.92 | shield build | — |
| /guides/elemental-damage-guide | 281 | 1 | 0.36% | 16.2 | 0.36% | 1.00 | elemental damage | — |
| /guides | 221 | 2 | 0.90% | 8.7 | 1.42% | 0.64 | aincrad | — |
| /guides/solo-play-guide | 174 | 2 | 1.15% | 6.4 | 1.42% | 0.81 | aincrad game | — |
| /guides/status-effects-guide | 141 | 2 | 1.42% | 8.6 | 1.42% | 1.00 | — | — |
| /guides/legendary-weapons | 134 | 3 | 2.24% | 6.8 | 1.42% | 1.58 | — | — |
| /guides/beginner-guide | 116 | 1 | 0.86% | 9.9 | 1.42% | 0.61 | early game | — |
| /guides/speedrun-tips | 114 | 0 | 0.00% | 13.0 | 0.36% | 0.00 | speedrun route | 改 title/description |
| /guides/consumables-items-chart | 106 | 0 | 0.00% | 12.7 | 0.36% | 0.00 | energy potion aac | 改 title/description |

