# Aincrad Wiki（aincradwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-10 → 2026-12-07（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/builds-guide | 7056 | 176 | 2.49% | 5.4 | 1.49% | 1.67 | echoes of aincrad best build | — |
| /guides/multiplayer-coop-guide | 2325 | 9 | 0.39% | 6.6 | 1.49% | 0.26 | echoes of aincrad multiplayer | 改 title/description |
| /guides/leveling-guide | 2128 | 39 | 1.83% | 5.9 | 1.49% | 1.23 | echoes of aincrad xp farm | — |
| /guides/progression-guide | 1977 | 19 | 0.96% | 6.1 | 1.49% | 0.64 | echoes of aincrad max level | — |
| /guides/ex-mod-guide | 1654 | 36 | 2.18% | 6.7 | 1.49% | 1.46 | echoes of aincrad mods | — |
| /guides/dual-wield-build | 1102 | 24 | 2.18% | 7.4 | 1.49% | 1.46 | echoes of aincrad dual wield | — |
| /guides/stats-attributes-guide | 551 | 8 | 1.45% | 8.4 | 1.49% | 0.97 | echoes of aincrad stats | — |
| /guides/golden-gate-bosses-guide | 520 | 18 | 3.46% | 4.6 | 1.49% | 2.32 | echoes of aincrad golden gates | — |
| /guides/sword-skills | 510 | 6 | 1.18% | 9.2 | 1.49% | 0.79 | skillatt sword blade | — |
| /guides/rapier-build | 508 | 7 | 1.38% | 9.7 | 1.49% | 0.92 | echoes of aincrad rapier build | — |
| /guides/gear-farming-guide | 469 | 6 | 1.28% | 9.2 | 1.49% | 0.86 | aincrad gear | — |
| /guides/greatsword-build | 429 | 16 | 3.73% | 11.1 | — | — | echoes of aincrad greatsword build | 样本不足 |
| /guides/shield-build | 354 | 6 | 1.69% | 9.8 | 1.49% | 1.14 | shield build | — |
| /guides/elemental-damage-guide | 262 | 1 | 0.38% | 13.8 | — | — | elemental damage | 样本不足 |
| /guides | 180 | 4 | 2.22% | 9.7 | 1.49% | 1.49 | aincrad | — |
| /guides/legendary-weapons | 168 | 8 | 4.76% | 5.6 | 1.49% | 3.19 | — | — |
| /guides/status-effects-guide | 144 | 1 | 0.69% | 8.3 | 1.49% | 0.47 | — | 改 title/description |
| /guides/solo-play-guide | 134 | 2 | 1.49% | 5.7 | 1.49% | 1.00 | can you play solo | — |
| /guides/consumables-items-chart | 106 | 1 | 0.94% | 9.1 | 1.49% | 0.63 | energy potion aac | — |

