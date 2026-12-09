# Expeditions: Samurai Wiki（expeditionssamuraiwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-11 → 2026-12-08（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/best-builds-guide | 556 | 26 | 4.68% | 6.2 | 3.65% | 1.28 | best abilities | — |
| /guides/classes-guide | 497 | 27 | 5.43% | 6.9 | 3.65% | 1.49 | expeditions rome classes | — |
| / | 448 | 19 | 4.24% | 8.1 | 3.65% | 1.16 | expeditions samurai | — |
| /guides/romance-guide | 403 | 42 | 10.42% | 5.1 | 3.65% | 2.86 | expeditions samurai romance | — |
| /guides | 236 | 6 | 2.54% | 6.2 | 3.65% | 0.70 | expeditions samurai wiki | — |
| /guides/beginner-guide | 139 | 4 | 2.88% | 6.3 | 3.65% | 0.79 | samurai how to start | — |
| /guides/mistakes-to-avoid-guide | 131 | 4 | 3.05% | 6.5 | 3.65% | 0.84 | expeditions samurai reddit | — |
| /tier-list | 119 | 7 | 5.88% | 6.1 | 3.65% | 1.61 | expeditions samurai companions | — |
| /guides/coop-multiplayer-guide | 119 | 2 | 1.68% | 6.8 | 3.65% | 0.46 | how to start coop | 改 title/description |
| /guides/stealth-guide | 114 | 0 | 0.00% | 7.1 | 3.65% | 0.00 | stealth samurai | 改 title/description |

