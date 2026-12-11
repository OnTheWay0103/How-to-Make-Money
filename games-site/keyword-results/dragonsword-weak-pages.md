# DragonSword Wiki（dragonswordwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-13 → 2026-12-10（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/team-compositions | 3133 | 112 | 3.57% | 6.6 | 1.93% | 1.85 | dragon sword awakening best team | — |
| /guides/hero-builds-guide | 1940 | 68 | 3.51% | 9.1 | 1.93% | 1.81 | dragonsword awakening ryza build | — |
| /guides/leveling-guide | 983 | 19 | 1.93% | 9.8 | 1.93% | 1.00 | dragonsword awakening max level | — |
| /guides/endgame-guide | 975 | 18 | 1.85% | 9.2 | 1.93% | 0.96 | dragonsword awakening tower of trials | — |
| /guides/boss-guide | 801 | 15 | 1.87% | 7.8 | 1.93% | 0.97 | dragonsword awakening ursula | — |
| /guides/quest-guide | 680 | 18 | 2.65% | 13.8 | 2.65% | 1.00 | dragonsword awakening walkthrough | — |
| /guides/kalsion-guide | 379 | 8 | 2.11% | 5.6 | 1.93% | 1.09 | kalsion | — |
| /guides/beginner-guide | 334 | 1 | 0.30% | 31.6 | — | — | dragonsword awakening beginner guide | 样本不足 |
| /guides/system-requirements | 235 | 0 | 0.00% | 7.0 | 1.93% | 0.00 | dragonsword awakening system requirements | 改 title/description |
| /guides/cerese-guide | 188 | 3 | 1.60% | 5.5 | 1.93% | 0.83 | dragonsword awakening cerese | — |
| /guides/reina-guide | 126 | 6 | 4.76% | 9.2 | 1.93% | 2.46 | reina dragonsword | — |
| /guides/skill-tree-guide | 126 | 3 | 2.38% | 16.3 | 2.65% | 0.90 | hero skills | — |
| / | 104 | 3 | 2.88% | 16.6 | 2.65% | 1.09 | dragonsword wiki | — |

