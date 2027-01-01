# Aincrad Wiki（aincradwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-04 → 2026-12-31（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **主判定表只用 GSC 的 CTR 口径**（批 1）；GA4 sessions / 参与率的联合判定见文末「GA4 落地页参与率」节（2027-01-01 起，批 2）——取不到 GA4 时不显示该节，MUST NOT 假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/builds-guide | 14469 | 361 | 2.49% | 5.6 | 1.54% | 1.62 | echoes of aincrad best build | — |
| /guides/multiplayer-coop-guide | 3525 | 10 | 0.28% | 7.2 | 1.54% | 0.18 | echoes of aincrad multiplayer | 改 title/description |
| /guides/progression-guide | 3208 | 30 | 0.94% | 6.1 | 1.54% | 0.61 | echoes of aincrad max level | — |
| /guides/leveling-guide | 2918 | 44 | 1.51% | 5.7 | 1.54% | 0.98 | max level in echoes of aincrad | — |
| /guides/ex-mod-guide | 2720 | 78 | 2.87% | 6.7 | 1.54% | 1.87 | echoes of aincrad mods | — |
| /guides/dual-wield-build | 1721 | 29 | 1.69% | 6.6 | 1.54% | 1.10 | echoes of aincrad dual wield | — |
| /guides/stats-attributes-guide | 1188 | 15 | 1.26% | 6.4 | 1.54% | 0.82 | echoes of aincrad stats | — |
| /guides/weapons-guide | 1182 | 15 | 1.27% | 9.8 | 1.54% | 0.83 | echoes of aincrad weapons | — |
| /guides/rapier-build | 937 | 28 | 2.99% | 6.8 | 1.54% | 1.94 | echoes of aincrad rapier build | — |
| /guides/golden-gate-bosses-guide | 866 | 44 | 5.08% | 4.6 | 1.54% | 3.30 | echoes of aincrad golden gates | — |
| /guides/pc-mods-guide | 785 | 12 | 1.53% | 6.5 | 1.54% | 0.99 | echoes of aincrad mods | — |
| /guides/greatsword-build | 720 | 21 | 2.92% | 8.0 | 1.54% | 1.90 | echoes of aincrad best greatsword | — |
| /guides/gear-farming-guide | 683 | 10 | 1.46% | 8.1 | 1.54% | 0.95 | aincrad gear | — |
| /guides/sword-skills | 605 | 9 | 1.49% | 8.2 | 1.54% | 0.97 | best weapon | — |
| /guides/legendary-weapons | 437 | 25 | 5.72% | 5.7 | 1.54% | 3.72 | echoes of aincrad legendary weapons | — |
| /guides | 424 | 10 | 2.36% | 7.4 | 1.54% | 1.53 | aincrad wiki | — |
| /guides/shield-build | 404 | 17 | 4.21% | 7.5 | 1.54% | 2.74 | echoes of aincrad sword and shield build | — |
| /guides/elemental-damage-guide | 258 | 1 | 0.39% | 14.3 | — | — | elemental damage | 样本不足 |
| /guides/solo-play-guide | 248 | 1 | 0.40% | 5.4 | 1.54% | 0.26 | echoes of aincrad | 改 title/description |
| /guides/status-effects-guide | 239 | 2 | 0.84% | 7.5 | 1.54% | 0.54 | chained echoes status effects | — |
| /guides/beginner-guide | 194 | 3 | 1.55% | 8.5 | 1.54% | 1.01 | best way to survive death game anicard difficulty | — |

## GA4 落地页参与率（§4.2 批 2：词页不匹配，2027-01-01 加）

- 口径：GSC 弱页行 join GA4 topPages（pagePath，近 30 天）；sessions ≥ 20 且 engagementRate 比本站参与率中位数（31.6%）低 10 个百分点以上 → 判「词页不匹配」。
- 动作三选一：改首段直答 / 拆页（词跨两个意图）/ 补内容（词比页深）。sessions < 20 不服判定（样本不足）。
- 只 join 得到 GA4 topPages 里出现的页（每站 top 10 PV 页），不在 top 10 的弱页不显示。

| 落地页 | GSC CTR | GA4 sessions | GA4 参与率 | 差值 vs 中位数 | 判定 |
|---|---|---:|---:|---:|---|
| /guides/beginner-guide | 1.55% | 8 | 62.50% | 30.9pt | 样本不足 |

