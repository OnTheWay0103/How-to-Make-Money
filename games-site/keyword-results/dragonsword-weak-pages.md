# DragonSword Wiki（dragonswordwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-22 → 2026-12-19（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/team-compositions | 4819 | 179 | 3.71% | 6.4 | 1.60% | 2.32 | dragon sword awakening best team | — |
| /guides/hero-builds-guide | 2384 | 89 | 3.73% | 8.8 | 1.60% | 2.33 | dragonsword awakening build | — |
| /guides/endgame-guide | 1127 | 17 | 1.51% | 8.6 | 1.60% | 0.94 | dragonsword awakening tower of trials | — |
| /guides/leveling-guide | 1024 | 15 | 1.46% | 9.9 | 1.60% | 0.91 | dragonsword awakening max level | — |
| /guides/boss-guide | 936 | 15 | 1.60% | 7.4 | 1.60% | 1.00 | dragonsword awakening bosses | — |
| /guides/quest-guide | 787 | 23 | 2.92% | 12.5 | 2.13% | 1.37 | dragonsword awakening walkthrough | — |
| /guides/system-requirements | 465 | 2 | 0.43% | 6.9 | 1.60% | 0.27 | dragonsword awakening system requirements | 改 title/description |
| /guides/beginner-guide | 457 | 2 | 0.44% | 24.9 | — | — | dragonsword awakening guide | 样本不足 |
| /guides/kalsion-guide | 437 | 12 | 2.75% | 5.2 | 1.60% | 1.71 | kalsion | — |
| /guides/cerese-guide | 288 | 4 | 1.39% | 5.1 | 1.60% | 0.87 | dragonsword awakening cerese | — |
| /guides/reina-guide | 214 | 9 | 4.21% | 7.3 | 1.60% | 2.62 | dragonsword awakening reina | — |
| /guides/skill-tree-guide | 145 | 3 | 2.07% | 14.5 | 2.13% | 0.97 | hero skills | — |
| / | 141 | 3 | 2.13% | 15.7 | 2.13% | 1.00 | dragonsword wiki | — |

