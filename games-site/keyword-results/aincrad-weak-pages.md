# Aincrad Wiki（aincradwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-10-06 → 2026-11-02（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/builds-guide | 5860 | 138 | 2.35% | 5.1 | 1.92% | 1.23 | echoes of aincrad best build | — |
| /guides/multiplayer-coop-guide | 2018 | 15 | 0.74% | 6.0 | 1.92% | 0.39 | echoes of aincrad multiplayer | 改 title/description |
| /guides/progression-guide | 1701 | 22 | 1.29% | 5.8 | 1.92% | 0.67 | echoes of aincrad cardinal rank | — |
| /guides/leveling-guide | 1665 | 32 | 1.92% | 5.9 | 1.92% | 1.00 | echoes of aincrad level up fast | — |
| /guides/ex-mod-guide | 1210 | 43 | 3.55% | 5.9 | 1.92% | 1.85 | echoes of aincrad mods | — |
| /guides/rapier-build | 939 | 12 | 1.28% | 6.7 | 1.92% | 0.66 | echoes of aincrad rapier build | — |
| /guides/dual-wield-build | 805 | 17 | 2.11% | 7.1 | 1.92% | 1.10 | echoes of aincrad dual wield | — |
| /guides/greatsword-build | 675 | 13 | 1.93% | 7.5 | 1.92% | 1.00 | echoes of aincrad greatsword build | — |
| /guides/gear-farming-guide | 602 | 6 | 1.00% | 7.5 | 1.92% | 0.52 | aincrad gear | — |
| /guides/golden-gate-bosses-guide | 451 | 25 | 5.54% | 4.7 | 1.92% | 2.88 | echoes of aincrad golden gates | — |
| /guides/weapons-guide | 413 | 8 | 1.94% | 13.0 | — | — | echoes of aincrad classes | 样本不足 |
| /guides/stats-attributes-guide | 342 | 10 | 2.92% | 7.9 | 1.92% | 1.52 | best stats | — |
| /guides/legendary-weapons | 227 | 3 | 1.32% | 6.9 | 1.92% | 0.69 | — | — |
| /guides/shield-build | 183 | 4 | 2.19% | 8.0 | 1.92% | 1.14 | echoes of aincrad best build | — |
| /guides/beginner-guide | 148 | 5 | 3.38% | 5.9 | 1.92% | 1.76 | echoes of aincrad weapons tier list | — |
| /guides/status-effects-guide | 136 | 1 | 0.74% | 7.7 | 1.92% | 0.38 | — | 改 title/description |
| /guides/mage-build | 114 | 0 | 0.00% | 7.2 | 1.92% | 0.00 | — | 改 title/description |
| /guides/sword-skills | 112 | 0 | 0.00% | 7.8 | 1.92% | 0.00 | — | 改 title/description |

