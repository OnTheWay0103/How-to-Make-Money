# Aincrad Wiki（aincradwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-14 → 2026-12-11（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/builds-guide | 6797 | 172 | 2.53% | 5.5 | 1.58% | 1.60 | echoes of aincrad best build | — |
| /guides/multiplayer-coop-guide | 2483 | 11 | 0.44% | 6.7 | 1.58% | 0.28 | echoes of aincrad multiplayer | 改 title/description |
| /guides/leveling-guide | 2090 | 33 | 1.58% | 6.3 | 1.58% | 1.00 | echoes of aincrad xp farm | — |
| /guides/progression-guide | 1949 | 16 | 0.82% | 6.6 | 1.58% | 0.52 | echoes of aincrad max level | — |
| /guides/ex-mod-guide | 1680 | 31 | 1.85% | 7.1 | 1.58% | 1.17 | echoes of aincrad mods | — |
| /guides/dual-wield-build | 1101 | 26 | 2.36% | 7.5 | 1.58% | 1.50 | echoes of aincrad dual wield | — |
| /guides/weapons-guide | 649 | 7 | 1.08% | 12.2 | 0.89% | 1.21 | echoes of aincrad classes | — |
| /guides/stats-attributes-guide | 559 | 8 | 1.43% | 8.8 | 1.58% | 0.91 | echoes of aincrad stats | — |
| /guides/golden-gate-bosses-guide | 487 | 15 | 3.08% | 4.7 | 1.58% | 1.95 | echoes of aincrad golden gates | — |
| /guides/sword-skills | 464 | 7 | 1.51% | 9.8 | 1.58% | 0.96 | skillatt sword blade | — |
| /guides/greatsword-build | 436 | 15 | 3.44% | 12.4 | 0.89% | 3.85 | echoes of aincrad greatsword build | — |
| /guides/elemental-damage-guide | 260 | 1 | 0.38% | 14.9 | 0.89% | 0.43 | elemental damage | 改 title/description |
| /guides | 190 | 3 | 1.58% | 9.2 | 1.58% | 1.00 | aincrad | — |
| /guides/solo-play-guide | 147 | 2 | 1.36% | 6.5 | 1.58% | 0.86 | aincrad game | — |
| /guides/legendary-weapons | 142 | 8 | 5.63% | 6.3 | 1.58% | 3.57 | — | — |
| /guides/status-effects-guide | 139 | 2 | 1.44% | 8.9 | 1.58% | 0.91 | — | — |
| /guides/consumables-items-chart | 112 | 1 | 0.89% | 12.2 | 0.89% | 1.00 | energy potion aac | — |
| /guides/speedrun-tips | 101 | 0 | 0.00% | 12.0 | 0.89% | 0.00 | speedrun | 改 title/description |

