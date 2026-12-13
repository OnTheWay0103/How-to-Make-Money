# DragonSword Wiki（dragonswordwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-15 → 2026-12-12（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/team-compositions | 3410 | 119 | 3.49% | 6.5 | 2.20% | 1.59 | dragon sword awakening best team | — |
| /guides/hero-builds-guide | 1996 | 69 | 3.46% | 9.2 | 2.20% | 1.57 | dragonsword awakening build | — |
| /guides/endgame-guide | 992 | 19 | 1.92% | 9.2 | 2.20% | 0.87 | dragonsword awakening tower of trials | — |
| /guides/boss-guide | 849 | 15 | 1.77% | 7.8 | 2.20% | 0.80 | dragonsword awakening ursula | — |
| /guides/quest-guide | 694 | 17 | 2.45% | 13.7 | 2.34% | 1.05 | dragonsword awakening walkthrough | — |
| /guides/kalsion-guide | 372 | 7 | 1.88% | 5.5 | 2.20% | 0.86 | kalsion | — |
| /guides/beginner-guide | 350 | 1 | 0.29% | 31.4 | — | — | dragonsword awakening beginner guide | 样本不足 |
| /guides/system-requirements | 261 | 1 | 0.38% | 7.2 | 2.20% | 0.17 | dragonsword awakening system requirements | 改 title/description |
| /guides/cerese-guide | 202 | 5 | 2.48% | 5.4 | 2.20% | 1.13 | dragonsword awakening cerese | — |
| /guides/reina-guide | 129 | 6 | 4.65% | 9.1 | 2.20% | 2.12 | dragonsword awakening reina | — |
| /guides/skill-tree-guide | 128 | 3 | 2.34% | 16.0 | 2.34% | 1.00 | hero skills | — |
| / | 110 | 2 | 1.82% | 16.1 | 2.34% | 0.78 | dragonsword wiki | — |

