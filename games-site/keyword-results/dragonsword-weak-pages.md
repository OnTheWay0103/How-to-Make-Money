# DragonSword Wiki（dragonswordwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-12 → 2026-12-09（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/team-compositions | 2921 | 110 | 3.77% | 6.7 | 1.88% | 2.01 | dragon sword awakening best team | — |
| /guides/hero-builds-guide | 1937 | 66 | 3.41% | 9.1 | 1.88% | 1.82 | dragonsword awakening ryza build | — |
| /guides/leveling-guide | 968 | 18 | 1.86% | 9.9 | 1.88% | 0.99 | dragonsword awakening max level | — |
| /guides/endgame-guide | 959 | 18 | 1.88% | 9.2 | 1.88% | 1.00 | dragonsword awakening tower of trials | — |
| /guides/boss-guide | 792 | 15 | 1.89% | 7.7 | 1.88% | 1.01 | dragonsword awakening ursula | — |
| /guides/quest-guide | 667 | 18 | 2.70% | 13.8 | 2.70% | 1.00 | dragonsword awakening walkthrough | — |
| /guides/kalsion-guide | 385 | 7 | 1.82% | 5.7 | 1.88% | 0.97 | kalsion | — |
| /guides/beginner-guide | 329 | 1 | 0.30% | 31.9 | — | — | dragonsword awakening beginner guide | 样本不足 |
| /guides/system-requirements | 216 | 0 | 0.00% | 6.7 | 1.88% | 0.00 | dragonsword awakening system requirements | 改 title/description |
| /guides/cerese-guide | 190 | 3 | 1.58% | 5.5 | 1.88% | 0.84 | dragonsword awakening cerese | — |
| /guides/reina-guide | 122 | 5 | 4.10% | 9.4 | 1.88% | 2.18 | reina dragonsword | — |
| /guides/skill-tree-guide | 118 | 3 | 2.54% | 17.3 | 2.70% | 0.94 | hero skills | — |
| / | 102 | 3 | 2.94% | 17.0 | 2.70% | 1.09 | dragonsword wiki | — |

