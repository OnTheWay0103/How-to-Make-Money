# Aincrad Wiki（aincradwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-18 → 2026-12-15（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/builds-guide | 7019 | 188 | 2.68% | 5.5 | 1.44% | 1.86 | echoes of aincrad best build | — |
| /guides/multiplayer-coop-guide | 2657 | 11 | 0.41% | 6.7 | 1.44% | 0.29 | echoes of aincrad multiplayer | 改 title/description |
| /guides/leveling-guide | 2142 | 27 | 1.26% | 6.3 | 1.44% | 0.88 | max level in echoes of aincrad | — |
| /guides/progression-guide | 1883 | 14 | 0.74% | 6.7 | 1.44% | 0.52 | echoes of aincrad max level | — |
| /guides/ex-mod-guide | 1739 | 32 | 1.84% | 7.1 | 1.44% | 1.28 | echoes of aincrad mods | — |
| /guides/dual-wield-build | 1160 | 25 | 2.16% | 7.6 | 1.44% | 1.50 | echoes of aincrad dual wield | — |
| /guides/weapons-guide | 657 | 8 | 1.22% | 12.1 | 0.90% | 1.35 | echoes of aincrad classes | — |
| /guides/stats-attributes-guide | 594 | 8 | 1.35% | 8.6 | 1.44% | 0.94 | echoes of aincrad stats | — |
| /guides/golden-gate-bosses-guide | 502 | 16 | 3.19% | 4.7 | 1.44% | 2.22 | echoes of aincrad golden gates | — |
| /guides/greatsword-build | 466 | 17 | 3.65% | 12.1 | 0.90% | 4.05 | echoes of aincrad greatsword build | — |
| /guides/sword-skills | 444 | 7 | 1.58% | 9.7 | 1.44% | 1.10 | skillatt sword blade | — |
| /guides/elemental-damage-guide | 276 | 1 | 0.36% | 16.4 | 0.90% | 0.40 | elemental damage | 改 title/description |
| /guides | 212 | 3 | 1.42% | 8.7 | 1.44% | 0.98 | aincrad | — |
| /guides/solo-play-guide | 168 | 2 | 1.19% | 6.5 | 1.44% | 0.83 | aincrad game | — |
| /guides/legendary-weapons | 137 | 6 | 4.38% | 6.6 | 1.44% | 3.05 | — | — |
| /guides/status-effects-guide | 137 | 2 | 1.46% | 9.1 | 1.44% | 1.02 | — | — |
| /guides/beginner-guide | 121 | 0 | 0.00% | 9.8 | 1.44% | 0.00 | early game | 改 title/description |
| /guides/speedrun-tips | 116 | 0 | 0.00% | 12.3 | 0.90% | 0.00 | speedrun route | 改 title/description |
| /guides/consumables-items-chart | 111 | 1 | 0.90% | 13.1 | 0.90% | 1.00 | energy potion aac | — |

