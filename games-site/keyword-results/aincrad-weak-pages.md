# Aincrad Wiki（aincradwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-23 → 2026-12-20（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/builds-guide | 8676 | 226 | 2.60% | 5.8 | 1.40% | 1.86 | echoes of aincrad best build | — |
| /guides/multiplayer-coop-guide | 2958 | 12 | 0.41% | 7.0 | 1.40% | 0.29 | echoes of aincrad multiplayer | 改 title/description |
| /guides/leveling-guide | 2327 | 26 | 1.12% | 6.4 | 1.40% | 0.80 | max level in echoes of aincrad | — |
| /guides/progression-guide | 2174 | 15 | 0.69% | 6.6 | 1.40% | 0.49 | echoes of aincrad max level | 改 title/description |
| /guides/ex-mod-guide | 2142 | 45 | 2.10% | 7.1 | 1.40% | 1.50 | echoes of aincrad mods | — |
| /guides/dual-wield-build | 1269 | 22 | 1.73% | 7.6 | 1.40% | 1.24 | echoes of aincrad dual wield | — |
| /guides/stats-attributes-guide | 762 | 10 | 1.31% | 7.6 | 1.40% | 0.94 | echoes of aincrad stats | — |
| /guides/weapons-guide | 709 | 10 | 1.41% | 12.0 | 1.13% | 1.25 | echoes of aincrad classes | — |
| /guides/golden-gate-bosses-guide | 574 | 23 | 4.01% | 4.6 | 1.40% | 2.86 | echoes of aincrad golden gates | — |
| /guides/rapier-build | 563 | 8 | 1.42% | 9.6 | 1.40% | 1.02 | echoes of aincrad rapier build | — |
| /guides/gear-farming-guide | 520 | 9 | 1.73% | 9.8 | 1.40% | 1.24 | gear farming | — |
| /guides/greatsword-build | 501 | 16 | 3.19% | 11.7 | 1.13% | 2.82 | echoes of aincrad best greatsword | — |
| /guides/sword-skills | 458 | 7 | 1.53% | 9.9 | 1.40% | 1.09 | skillatt sword blade | — |
| /guides/shield-build | 384 | 12 | 3.13% | 9.4 | 1.40% | 2.23 | shield build | — |
| /guides | 290 | 4 | 1.38% | 8.2 | 1.40% | 0.99 | aincrad | — |
| /guides/elemental-damage-guide | 276 | 1 | 0.36% | 15.9 | 1.13% | 0.32 | elemental damage | 改 title/description |
| /guides/solo-play-guide | 173 | 2 | 1.16% | 6.4 | 1.40% | 0.83 | aincrad game | — |
| /guides/status-effects-guide | 152 | 2 | 1.32% | 8.8 | 1.40% | 0.94 | — | — |
| /guides/legendary-weapons | 143 | 2 | 1.40% | 7.3 | 1.40% | 1.00 | echoes of aincrad legendary dagger | — |
| /guides/beginner-guide | 118 | 1 | 0.85% | 8.6 | 1.40% | 0.61 | early game | — |
| /guides/speedrun-tips | 117 | 1 | 0.85% | 12.8 | 1.13% | 0.75 | speedrun route | — |

