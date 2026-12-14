# DragonSword Wiki（dragonswordwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-16 → 2026-12-13（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/team-compositions | 3577 | 123 | 3.44% | 6.5 | 2.10% | 1.64 | dragon sword awakening best team | — |
| /guides/hero-builds-guide | 1994 | 71 | 3.56% | 9.2 | 2.10% | 1.70 | dragonsword awakening build | — |
| /guides/endgame-guide | 1023 | 18 | 1.76% | 9.1 | 2.10% | 0.84 | dragonsword awakening tower of trials | — |
| /guides/leveling-guide | 1000 | 21 | 2.10% | 9.9 | 2.10% | 1.00 | dragonsword awakening max level | — |
| /guides/boss-guide | 867 | 15 | 1.73% | 7.7 | 2.10% | 0.82 | dragonsword awakening ursula | — |
| /guides/quest-guide | 728 | 18 | 2.47% | 13.3 | 2.47% | 1.00 | dragonsword awakening walkthrough | — |
| /guides/kalsion-guide | 389 | 9 | 2.31% | 5.5 | 2.10% | 1.10 | kalsion | — |
| /guides/beginner-guide | 365 | 2 | 0.55% | 30.4 | — | — | dragonsword awakening beginner guide | 样本不足 |
| /guides/system-requirements | 310 | 1 | 0.32% | 7.1 | 2.10% | 0.15 | dragonsword awakening system requirements | 改 title/description |
| /guides/cerese-guide | 193 | 3 | 1.55% | 5.4 | 2.10% | 0.74 | dragonsword awakening cerese | — |
| /guides/skill-tree-guide | 131 | 3 | 2.29% | 15.5 | 2.47% | 0.93 | hero skills | — |
| /guides/reina-guide | 123 | 6 | 4.88% | 8.8 | 2.10% | 2.32 | dragonsword awakening reina | — |
| / | 117 | 3 | 2.56% | 16.9 | 2.47% | 1.04 | dragonsword wiki | — |

