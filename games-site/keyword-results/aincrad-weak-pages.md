# Aincrad Wiki（aincradwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-12 → 2026-12-09（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/builds-guide | 6758 | 173 | 2.56% | 5.5 | 1.68% | 1.53 | echoes of aincrad best build | — |
| /guides/multiplayer-coop-guide | 2364 | 10 | 0.42% | 6.7 | 1.68% | 0.25 | echoes of aincrad multiplayer | 改 title/description |
| /guides/leveling-guide | 2099 | 38 | 1.81% | 6.1 | 1.68% | 1.08 | echoes of aincrad xp farm | — |
| /guides/progression-guide | 1949 | 19 | 0.97% | 6.4 | 1.68% | 0.58 | echoes of aincrad max level | — |
| /guides/ex-mod-guide | 1663 | 34 | 2.04% | 7.0 | 1.68% | 1.22 | echoes of aincrad mods | — |
| /guides/dual-wield-build | 1080 | 22 | 2.04% | 7.5 | 1.68% | 1.22 | echoes of aincrad dual wield | — |
| /guides/weapons-guide | 668 | 7 | 1.05% | 11.7 | 1.05% | 1.00 | echoes of aincrad classes | — |
| /guides/stats-attributes-guide | 537 | 9 | 1.68% | 8.8 | 1.68% | 1.00 | echoes of aincrad stats | — |
| /guides/golden-gate-bosses-guide | 504 | 17 | 3.37% | 4.8 | 1.68% | 2.01 | echoes of aincrad golden gates | — |
| /guides/sword-skills | 487 | 7 | 1.44% | 9.3 | 1.68% | 0.86 | skillatt sword blade | — |
| /guides/gear-farming-guide | 467 | 6 | 1.28% | 9.4 | 1.68% | 0.77 | aincrad gear | — |
| /guides/greatsword-build | 432 | 17 | 3.94% | 11.9 | 1.05% | 3.76 | echoes of aincrad greatsword build | — |
| /guides/elemental-damage-guide | 254 | 1 | 0.39% | 14.3 | 1.05% | 0.38 | elemental damage | 改 title/description |
| /guides | 186 | 3 | 1.61% | 9.2 | 1.68% | 0.96 | aincrad | — |
| /guides/legendary-weapons | 157 | 8 | 5.10% | 6.2 | 1.68% | 3.04 | — | — |
| /guides/solo-play-guide | 142 | 3 | 2.11% | 6.5 | 1.68% | 1.26 | aincrad game | — |
| /guides/status-effects-guide | 141 | 2 | 1.42% | 8.6 | 1.68% | 0.85 | — | — |
| /guides/consumables-items-chart | 102 | 1 | 0.98% | 9.2 | 1.68% | 0.58 | energy potion aac | — |

