# Aincrad Wiki（aincradwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-13 → 2026-12-10（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/builds-guide | 6813 | 169 | 2.48% | 5.5 | 1.62% | 1.53 | echoes of aincrad best build | — |
| /guides/multiplayer-coop-guide | 2435 | 11 | 0.45% | 6.7 | 1.62% | 0.28 | echoes of aincrad multiplayer | 改 title/description |
| /guides/leveling-guide | 2085 | 36 | 1.73% | 6.2 | 1.62% | 1.07 | echoes of aincrad xp farm | — |
| /guides/progression-guide | 1954 | 18 | 0.92% | 6.6 | 1.62% | 0.57 | echoes of aincrad max level | — |
| /guides/ex-mod-guide | 1658 | 34 | 2.05% | 7.0 | 1.62% | 1.27 | echoes of aincrad mods | — |
| /guides/dual-wield-build | 1080 | 24 | 2.22% | 7.5 | 1.62% | 1.37 | echoes of aincrad dual wield | — |
| /guides/weapons-guide | 652 | 7 | 1.07% | 12.0 | 1.07% | 1.00 | echoes of aincrad classes | — |
| /guides/stats-attributes-guide | 543 | 9 | 1.66% | 8.8 | 1.62% | 1.02 | echoes of aincrad stats | — |
| /guides/golden-gate-bosses-guide | 498 | 17 | 3.41% | 4.8 | 1.62% | 2.11 | echoes of aincrad golden gates | — |
| /guides/sword-skills | 488 | 7 | 1.43% | 9.7 | 1.62% | 0.89 | skillatt sword blade | — |
| /guides/gear-farming-guide | 454 | 6 | 1.32% | 9.7 | 1.62% | 0.82 | aincrad gear | — |
| /guides/greatsword-build | 433 | 17 | 3.93% | 12.3 | 1.07% | 3.66 | echoes of aincrad greatsword build | — |
| /guides/elemental-damage-guide | 253 | 1 | 0.40% | 14.2 | 1.07% | 0.37 | elemental damage | 改 title/description |
| /guides | 190 | 3 | 1.58% | 9.2 | 1.62% | 0.98 | aincrad | — |
| /guides/legendary-weapons | 148 | 8 | 5.41% | 6.3 | 1.62% | 3.34 | — | — |
| /guides/solo-play-guide | 144 | 2 | 1.39% | 6.5 | 1.62% | 0.86 | aincrad game | — |
| /guides/status-effects-guide | 139 | 2 | 1.44% | 8.7 | 1.62% | 0.89 | — | — |

