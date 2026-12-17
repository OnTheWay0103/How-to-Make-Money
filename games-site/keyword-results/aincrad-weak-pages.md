# Aincrad Wiki（aincradwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-19 → 2026-12-16（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/builds-guide | 7116 | 191 | 2.68% | 5.6 | 1.33% | 2.01 | echoes of aincrad best build | — |
| /guides/multiplayer-coop-guide | 2732 | 13 | 0.48% | 6.8 | 1.33% | 0.36 | echoes of aincrad multiplayer | 改 title/description |
| /guides/leveling-guide | 2197 | 27 | 1.23% | 6.3 | 1.33% | 0.92 | max level in echoes of aincrad | — |
| /guides/progression-guide | 1946 | 11 | 0.57% | 6.7 | 1.33% | 0.42 | echoes of aincrad max level | 改 title/description |
| /guides/ex-mod-guide | 1827 | 32 | 1.75% | 7.1 | 1.33% | 1.31 | echoes of aincrad mods | — |
| /guides/dual-wield-build | 1169 | 25 | 2.14% | 7.6 | 1.33% | 1.60 | echoes of aincrad dual wield | — |
| /guides/weapons-guide | 648 | 8 | 1.23% | 12.1 | 0.35% | 3.54 | echoes of aincrad classes | — |
| /guides/stats-attributes-guide | 636 | 8 | 1.26% | 8.4 | 1.33% | 0.94 | echoes of aincrad stats | — |
| /guides/golden-gate-bosses-guide | 495 | 16 | 3.23% | 4.7 | 1.33% | 2.42 | echoes of aincrad golden gates | — |
| /guides/greatsword-build | 478 | 17 | 3.56% | 11.9 | 0.35% | 10.21 | echoes of aincrad greatsword build | — |
| /guides/sword-skills | 440 | 7 | 1.59% | 9.7 | 1.33% | 1.19 | skillatt sword blade | — |
| /guides/elemental-damage-guide | 287 | 1 | 0.35% | 16.3 | 0.35% | 1.00 | elemental damage | — |
| /guides | 220 | 2 | 0.91% | 8.7 | 1.33% | 0.68 | aincrad | — |
| /guides/solo-play-guide | 178 | 2 | 1.12% | 6.4 | 1.33% | 0.84 | aincrad game | — |
| /guides/status-effects-guide | 142 | 2 | 1.41% | 8.6 | 1.33% | 1.06 | — | — |
| /guides/legendary-weapons | 137 | 4 | 2.92% | 6.7 | 1.33% | 2.19 | — | — |
| /guides/beginner-guide | 118 | 0 | 0.00% | 9.8 | 1.33% | 0.00 | early game | 改 title/description |
| /guides/speedrun-tips | 115 | 0 | 0.00% | 13.0 | 0.35% | 0.00 | speedrun route | 改 title/description |
| /guides/consumables-items-chart | 109 | 0 | 0.00% | 12.6 | 0.35% | 0.00 | energy potion aac | 改 title/description |

