# Aincrad Wiki（aincradwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-28 → 2026-12-25（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/builds-guide | 11371 | 281 | 2.47% | 5.9 | 1.44% | 1.72 | echoes of aincrad best build | — |
| /guides/multiplayer-coop-guide | 3181 | 11 | 0.35% | 7.1 | 1.44% | 0.24 | echoes of aincrad multiplayer | 改 title/description |
| /guides/progression-guide | 2652 | 24 | 0.90% | 6.3 | 1.44% | 0.63 | echoes of aincrad max level | — |
| /guides/leveling-guide | 2598 | 29 | 1.12% | 6.2 | 1.44% | 0.78 | max level in echoes of aincrad | — |
| /guides/ex-mod-guide | 2538 | 50 | 1.97% | 7.1 | 1.44% | 1.37 | echoes of aincrad mods | — |
| /guides/dual-wield-build | 1460 | 24 | 1.64% | 7.4 | 1.44% | 1.14 | echoes of aincrad dual wield | — |
| /guides/stats-attributes-guide | 982 | 13 | 1.32% | 6.8 | 1.44% | 0.92 | echoes of aincrad stats | — |
| /guides/weapons-guide | 943 | 11 | 1.17% | 11.2 | 0.58% | 2.02 | echoes of aincrad classes | — |
| /guides/rapier-build | 725 | 14 | 1.93% | 8.5 | 1.44% | 1.34 | echoes of aincrad rapier build | — |
| /guides/golden-gate-bosses-guide | 723 | 37 | 5.12% | 4.6 | 1.44% | 3.56 | echoes of aincrad golden gates | — |
| /guides/gear-farming-guide | 640 | 9 | 1.41% | 9.3 | 1.44% | 0.98 | aincrad gear | — |
| /guides/sword-skills | 510 | 9 | 1.76% | 9.7 | 1.44% | 1.23 | best weapon | — |
| /guides/shield-build | 398 | 17 | 4.27% | 8.6 | 1.44% | 2.98 | shield build | — |
| /guides | 363 | 4 | 1.10% | 7.7 | 1.44% | 0.77 | echoes of aincrad curved sword | — |
| /guides/elemental-damage-guide | 275 | 1 | 0.36% | 15.6 | 0.58% | 0.63 | elemental damage | — |
| /guides/pc-mods-guide | 273 | 4 | 1.47% | 6.2 | 1.44% | 1.02 | echoes of aincrad mods | — |
| /guides/legendary-weapons | 258 | 9 | 3.49% | 6.6 | 1.44% | 2.43 | echoes of aincrad legendary weapons | — |
| /guides/solo-play-guide | 206 | 2 | 0.97% | 5.6 | 1.44% | 0.68 | echoes of aincrad | — |
| /guides/status-effects-guide | 181 | 1 | 0.55% | 8.3 | 1.44% | 0.38 | chained echoes status effects | 改 title/description |
| /guides/beginner-guide | 133 | 1 | 0.75% | 8.7 | 1.44% | 0.52 | early game | — |
| /guides/speedrun-tips | 126 | 1 | 0.79% | 11.3 | 0.58% | 1.37 | speedrun route | — |
| /guides/consumables-items-chart | 108 | 0 | 0.00% | 11.2 | 0.58% | 0.00 | healing potion aac | 改 title/description |

