# DragonSword Wiki（dragonswordwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-24 → 2026-12-21（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/team-compositions | 5285 | 199 | 3.77% | 6.4 | 1.67% | 2.26 | dragon sword awakening best team | — |
| /guides/hero-builds-guide | 2473 | 91 | 3.68% | 8.8 | 1.67% | 2.21 | dragonsword awakening build | — |
| /guides/endgame-guide | 1214 | 20 | 1.65% | 8.3 | 1.67% | 0.99 | dragonsword awakening endgame | — |
| /guides/leveling-guide | 1087 | 13 | 1.20% | 9.7 | 1.67% | 0.72 | dragonsword awakening max level | — |
| /guides/boss-guide | 959 | 16 | 1.67% | 7.4 | 1.67% | 1.00 | dragonsword awakening bosses | — |
| /guides/quest-guide | 818 | 24 | 2.93% | 12.2 | 2.93% | 1.00 | dragonsword awakening walkthrough | — |
| /guides/system-requirements | 511 | 2 | 0.39% | 6.8 | 1.67% | 0.23 | dragonsword awakening system requirements | 改 title/description |
| /guides/beginner-guide | 502 | 4 | 0.80% | 22.7 | — | — | dragonsword awakening guide | 样本不足 |
| /guides/kalsion-guide | 452 | 14 | 3.10% | 5.2 | 1.67% | 1.86 | kalsion | — |
| /guides/cerese-guide | 322 | 4 | 1.24% | 5.1 | 1.67% | 0.74 | dragonsword awakening cerese | — |
| /guides/reina-guide | 242 | 10 | 4.13% | 7.0 | 1.67% | 2.48 | dragonsword awakening reina | — |
| /guides/skill-tree-guide | 164 | 5 | 3.05% | 13.1 | 2.93% | 1.04 | hero skills | — |
| / | 145 | 4 | 2.76% | 15.5 | 2.93% | 0.94 | dragonsword wiki | — |

