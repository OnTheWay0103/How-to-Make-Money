# DragonSword Wiki（dragonswordwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-18 → 2026-12-15（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/team-compositions | 3923 | 134 | 3.42% | 6.4 | 2.25% | 1.52 | dragon sword awakening best team | — |
| /guides/hero-builds-guide | 2044 | 79 | 3.86% | 9.2 | 2.25% | 1.72 | dragonsword awakening build | — |
| /guides/endgame-guide | 1033 | 16 | 1.55% | 9.0 | 2.25% | 0.69 | dragonsword awakening tower of trials | — |
| /guides/boss-guide | 891 | 16 | 1.80% | 7.6 | 2.25% | 0.80 | dragonsword awakening ursula | — |
| /guides/quest-guide | 746 | 21 | 2.82% | 12.9 | 2.50% | 1.13 | dragonsword awakening walkthrough | — |
| /guides/kalsion-guide | 407 | 11 | 2.70% | 5.4 | 2.25% | 1.20 | kalsion | — |
| /guides/beginner-guide | 370 | 2 | 0.54% | 29.3 | — | — | dragonsword awakening beginner guide | 样本不足 |
| /guides/system-requirements | 347 | 2 | 0.58% | 7.3 | 2.25% | 0.26 | dragonsword awakening system requirements | 改 title/description |
| /guides/cerese-guide | 210 | 3 | 1.43% | 5.3 | 2.25% | 0.64 | dragonsword awakening cerese | — |
| /guides/reina-guide | 137 | 6 | 4.38% | 8.5 | 2.25% | 1.95 | reina dragonsword | — |
| /guides/skill-tree-guide | 134 | 3 | 2.24% | 15.0 | 2.50% | 0.90 | hero skills | — |
| / | 120 | 3 | 2.50% | 17.1 | 2.50% | 1.00 | dragonsword wiki | — |

