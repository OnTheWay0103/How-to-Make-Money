# Aincrad Wiki（aincradwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-22 → 2026-12-19（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/builds-guide | 7437 | 208 | 2.80% | 5.6 | 1.39% | 2.01 | echoes of aincrad best build | — |
| /guides/multiplayer-coop-guide | 2855 | 12 | 0.42% | 6.9 | 1.39% | 0.30 | echoes of aincrad multiplayer | 改 title/description |
| /guides/leveling-guide | 2303 | 29 | 1.26% | 6.4 | 1.39% | 0.91 | max level in echoes of aincrad | — |
| /guides/progression-guide | 2021 | 13 | 0.64% | 6.6 | 1.39% | 0.46 | echoes of aincrad max level | 改 title/description |
| /guides/ex-mod-guide | 1933 | 39 | 2.02% | 7.1 | 1.39% | 1.45 | echoes of aincrad mods | — |
| /guides/dual-wield-build | 1195 | 21 | 1.76% | 7.7 | 1.39% | 1.27 | echoes of aincrad dual wield | — |
| /guides/stats-attributes-guide | 679 | 8 | 1.18% | 8.1 | 1.39% | 0.85 | echoes of aincrad stats | — |
| /guides/weapons-guide | 640 | 8 | 1.25% | 12.2 | 0.86% | 1.45 | echoes of aincrad classes | — |
| /guides/golden-gate-bosses-guide | 530 | 19 | 3.58% | 4.7 | 1.39% | 2.58 | echoes of aincrad golden gates | — |
| /guides/greatsword-build | 470 | 16 | 3.40% | 12.1 | 0.86% | 3.95 | echoes of aincrad best greatsword | — |
| /guides/sword-skills | 441 | 7 | 1.59% | 9.8 | 1.39% | 1.14 | skillatt sword blade | — |
| /guides/shield-build | 369 | 10 | 2.71% | 9.7 | 1.39% | 1.95 | shield build | — |
| /guides/elemental-damage-guide | 285 | 1 | 0.35% | 16.0 | 0.86% | 0.41 | elemental damage | 改 title/description |
| /guides | 234 | 3 | 1.28% | 8.6 | 1.39% | 0.92 | aincrad | — |
| /guides/solo-play-guide | 173 | 2 | 1.16% | 6.4 | 1.39% | 0.83 | aincrad game | — |
| /guides/status-effects-guide | 144 | 2 | 1.39% | 8.8 | 1.39% | 1.00 | — | — |
| /guides/legendary-weapons | 132 | 2 | 1.52% | 7.0 | 1.39% | 1.09 | — | — |
| /guides/speedrun-tips | 116 | 1 | 0.86% | 12.8 | 0.86% | 1.00 | speedrun route | — |
| /guides/beginner-guide | 114 | 1 | 0.88% | 9.6 | 1.39% | 0.63 | early game | — |
| /guides/consumables-items-chart | 104 | 0 | 0.00% | 12.8 | 0.86% | 0.00 | energy potion aac | 改 title/description |

