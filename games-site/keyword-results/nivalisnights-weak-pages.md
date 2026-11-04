# Nivalis Nights Wiki（nivalisnightswiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-10-06 → 2026-11-02（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/beginner-guide | 5787 | 29 | 0.50% | 7.3 | 1.35% | 0.37 | nivalis nights thaddeus retirement | 改 title/description |
| /guides | 4062 | 35 | 0.86% | 7.3 | 1.35% | 0.64 | how long to beat nivalis nights | — |
| /guides/day-night-cycle-guide | 4016 | 71 | 1.77% | 5.1 | 1.35% | 1.31 | nivalis nights rush hours | — |
| / | 3263 | 32 | 0.98% | 8.3 | 1.35% | 0.72 | nivalis nights | — |
| /guides/cloudpunk-comparison-guide | 2513 | 12 | 0.48% | 6.2 | 1.35% | 0.35 | how long to beat cloudpunk | 改 title/description |
| /guides/best-business-guide | 1819 | 28 | 1.54% | 6.3 | 1.35% | 1.14 | nivalis nights how to get more customers | — |
| /guides/how-long-to-beat-guide | 857 | 16 | 1.87% | 5.3 | 1.35% | 1.38 | nivalis nights how long to beat | — |
| /guides/hidden-locations-guide | 714 | 15 | 2.10% | 7.0 | 1.35% | 1.55 | nivalis nights hide and seek | — |
| /guides/greenhouse-guide | 600 | 7 | 1.17% | 7.0 | 1.35% | 0.86 | nivalis nights greenhouse | — |
| /guides/npc-relationships-guide | 557 | 13 | 2.33% | 7.6 | 1.35% | 1.73 | nivalis nights romance | — |
| /guides/chess-tournament-guide | 486 | 31 | 6.38% | 4.9 | 1.35% | 4.71 | nivalis nights chess | — |
| /tier-list | 471 | 19 | 4.03% | 5.9 | 1.35% | 2.98 | nivalis nights money | — |
| /guides/character-customization-guide | 283 | 0 | 0.00% | 6.4 | 1.35% | 0.00 | play nivalis nights character creator? | 改 title/description |
| /guides/apartment-customization-guide | 149 | 1 | 0.67% | 7.3 | 1.35% | 0.50 | nivalis nights apartments | 改 title/description |

