# Aincrad Wiki（aincradwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-17 → 2026-12-14（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/builds-guide | 6601 | 175 | 2.65% | 5.5 | 1.44% | 1.85 | echoes of aincrad best build | — |
| /guides/multiplayer-coop-guide | 2616 | 11 | 0.42% | 6.7 | 1.44% | 0.29 | echoes of aincrad multiplayer | 改 title/description |
| /guides/leveling-guide | 2066 | 28 | 1.36% | 6.4 | 1.44% | 0.94 | max level in echoes of aincrad | — |
| /guides/progression-guide | 1884 | 15 | 0.80% | 6.6 | 1.44% | 0.55 | echoes of aincrad max level | — |
| /guides/ex-mod-guide | 1683 | 29 | 1.72% | 7.1 | 1.44% | 1.20 | echoes of aincrad mods | — |
| /guides/dual-wield-build | 1124 | 24 | 2.14% | 7.7 | 1.44% | 1.49 | echoes of aincrad dual wield | — |
| /guides/weapons-guide | 649 | 8 | 1.23% | 12.1 | 0.90% | 1.37 | echoes of aincrad classes | — |
| /guides/stats-attributes-guide | 571 | 8 | 1.40% | 8.7 | 1.44% | 0.98 | echoes of aincrad stats | — |
| /guides/golden-gate-bosses-guide | 494 | 16 | 3.24% | 4.7 | 1.44% | 2.26 | echoes of aincrad golden gates | — |
| /guides/greatsword-build | 464 | 16 | 3.45% | 12.1 | 0.90% | 3.83 | echoes of aincrad greatsword build | — |
| /guides/sword-skills | 448 | 6 | 1.34% | 9.7 | 1.44% | 0.93 | skillatt sword blade | — |
| /guides/elemental-damage-guide | 273 | 1 | 0.37% | 15.9 | 0.90% | 0.41 | elemental damage | 改 title/description |
| /guides | 204 | 3 | 1.47% | 8.8 | 1.44% | 1.02 | aincrad | — |
| /guides/solo-play-guide | 152 | 2 | 1.32% | 6.4 | 1.44% | 0.92 | aincrad game | — |
| /guides/legendary-weapons | 135 | 6 | 4.44% | 6.7 | 1.44% | 3.10 | — | — |
| /guides/status-effects-guide | 133 | 2 | 1.50% | 9.1 | 1.44% | 1.05 | — | — |
| /guides/beginner-guide | 119 | 0 | 0.00% | 9.8 | 1.44% | 0.00 | early game | 改 title/description |
| /guides/consumables-items-chart | 111 | 1 | 0.90% | 12.7 | 0.90% | 1.00 | energy potion aac | — |
| /guides/speedrun-tips | 110 | 0 | 0.00% | 11.8 | 0.90% | 0.00 | speedrun route | 改 title/description |

