# Aincrad Wiki（aincradwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-18 → 2026-12-15（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/builds-guide | 7071 | 192 | 2.72% | 5.5 | 1.44% | 1.89 | echoes of aincrad best build | — |
| /guides/multiplayer-coop-guide | 2712 | 13 | 0.48% | 6.8 | 1.44% | 0.33 | echoes of aincrad multiplayer | 改 title/description |
| /guides/leveling-guide | 2158 | 27 | 1.25% | 6.4 | 1.44% | 0.87 | max level in echoes of aincrad | — |
| /guides/progression-guide | 1893 | 12 | 0.63% | 6.7 | 1.44% | 0.44 | echoes of aincrad max level | 改 title/description |
| /guides/ex-mod-guide | 1772 | 32 | 1.81% | 7.1 | 1.44% | 1.25 | echoes of aincrad mods | — |
| /guides/dual-wield-build | 1160 | 25 | 2.16% | 7.6 | 1.44% | 1.50 | echoes of aincrad dual wield | — |
| /guides/weapons-guide | 655 | 9 | 1.37% | 12.1 | 0.36% | 3.76 | echoes of aincrad classes | — |
| /guides/stats-attributes-guide | 609 | 8 | 1.31% | 8.2 | 1.44% | 0.91 | echoes of aincrad stats | — |
| /guides/golden-gate-bosses-guide | 505 | 16 | 3.17% | 4.7 | 1.44% | 2.20 | echoes of aincrad golden gates | — |
| /guides/greatsword-build | 465 | 17 | 3.66% | 12.1 | 0.36% | 10.02 | echoes of aincrad greatsword build | — |
| /guides/sword-skills | 434 | 7 | 1.61% | 9.8 | 1.44% | 1.12 | skillatt sword blade | — |
| /guides/elemental-damage-guide | 274 | 1 | 0.36% | 16.4 | 0.36% | 1.00 | elemental damage | — |
| /guides | 213 | 3 | 1.41% | 8.8 | 1.44% | 0.98 | aincrad | — |
| /guides/solo-play-guide | 171 | 2 | 1.17% | 6.4 | 1.44% | 0.81 | aincrad game | — |
| /guides/legendary-weapons | 137 | 5 | 3.65% | 6.6 | 1.44% | 2.54 | — | — |
| /guides/status-effects-guide | 136 | 2 | 1.47% | 8.9 | 1.44% | 1.02 | — | — |
| /guides/beginner-guide | 117 | 0 | 0.00% | 9.9 | 1.44% | 0.00 | early game | 改 title/description |
| /guides/speedrun-tips | 115 | 0 | 0.00% | 12.4 | 0.36% | 0.00 | speedrun route | 改 title/description |
| /guides/consumables-items-chart | 108 | 0 | 0.00% | 13.2 | 0.36% | 0.00 | energy potion aac | 改 title/description |

