# Aincrad Wiki（aincradwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-08 → 2026-12-05（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/builds-guide | 7328 | 191 | 2.61% | 4.9 | 2.04% | 1.27 | echoes of aincrad best build | — |
| /guides/multiplayer-coop-guide | 2393 | 11 | 0.46% | 6.4 | 2.04% | 0.22 | echoes of aincrad multiplayer | 改 title/description |
| /guides/leveling-guide | 2154 | 41 | 1.90% | 5.6 | 2.04% | 0.93 | echoes of aincrad xp farm | — |
| /guides/progression-guide | 1944 | 23 | 1.18% | 5.9 | 2.04% | 0.58 | echoes of aincrad max level | — |
| /guides/ex-mod-guide | 1637 | 41 | 2.50% | 6.6 | 2.04% | 1.22 | echoes of aincrad mods | — |
| /guides/dual-wield-build | 1125 | 28 | 2.49% | 6.9 | 2.04% | 1.22 | echoes of aincrad dual wield | — |
| /guides/weapons-guide | 630 | 6 | 0.95% | 9.0 | 2.04% | 0.47 | echoes of aincrad classes | 改 title/description |
| /guides/sword-skills | 567 | 6 | 1.06% | 8.2 | 2.04% | 0.52 | skillatt sword blade | — |
| /guides/stats-attributes-guide | 538 | 11 | 2.04% | 7.8 | 2.04% | 1.00 | echoes of aincrad stats | — |
| /guides/rapier-build | 533 | 8 | 1.50% | 8.3 | 2.04% | 0.73 | echoes of aincrad rapier build | — |
| /guides/golden-gate-bosses-guide | 494 | 22 | 4.45% | 4.6 | 2.04% | 2.18 | echoes of aincrad golden gates | — |
| /guides/gear-farming-guide | 484 | 6 | 1.24% | 7.9 | 2.04% | 0.61 | aincrad gear | — |
| /guides/greatsword-build | 468 | 16 | 3.42% | 8.9 | 2.04% | 1.67 | echoes of aincrad greatsword build | — |
| /guides/shield-build | 349 | 7 | 2.01% | 8.3 | 2.04% | 0.98 | shield build | — |
| /guides/elemental-damage-guide | 230 | 1 | 0.43% | 12.1 | — | — | elemental damage | 样本不足 |
| /guides/legendary-weapons | 179 | 8 | 4.47% | 5.2 | 2.04% | 2.19 | — | — |
| /guides | 170 | 6 | 3.53% | 8.5 | 2.04% | 1.73 | aincrad | — |
| /guides/solo-play-guide | 144 | 3 | 2.08% | 5.3 | 2.04% | 1.02 | is echoes of aincrad singleplayer? | — |
| /guides/status-effects-guide | 121 | 3 | 2.48% | 7.7 | 2.04% | 1.21 | — | — |
| /guides/beginner-guide | 113 | 1 | 0.88% | 8.6 | 2.04% | 0.43 | early game | 改 title/description |

