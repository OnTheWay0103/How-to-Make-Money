# DragonSword Wiki（dragonswordwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-17 → 2026-12-14（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/team-compositions | 3801 | 130 | 3.42% | 6.4 | 2.11% | 1.62 | dragon sword awakening best team | — |
| /guides/hero-builds-guide | 2038 | 78 | 3.83% | 9.2 | 2.11% | 1.81 | dragonsword awakening build | — |
| /guides/endgame-guide | 1036 | 16 | 1.54% | 8.9 | 2.11% | 0.73 | dragonsword awakening tower of trials | — |
| /guides/leveling-guide | 994 | 21 | 2.11% | 10.0 | 2.11% | 1.00 | dragonsword awakening max level | — |
| /guides/boss-guide | 873 | 15 | 1.72% | 7.7 | 2.11% | 0.81 | dragonsword awakening ursula | — |
| /guides/quest-guide | 739 | 19 | 2.57% | 13.0 | 2.56% | 1.00 | dragonsword awakening walkthrough | — |
| /guides/kalsion-guide | 399 | 9 | 2.26% | 5.5 | 2.11% | 1.07 | kalsion | — |
| /guides/beginner-guide | 374 | 2 | 0.53% | 29.1 | — | — | dragonsword awakening beginner guide | 样本不足 |
| /guides/system-requirements | 333 | 1 | 0.30% | 7.2 | 2.11% | 0.14 | dragonsword awakening system requirements | 改 title/description |
| /guides/cerese-guide | 204 | 3 | 1.47% | 5.4 | 2.11% | 0.70 | dragonsword awakening cerese | — |
| /guides/skill-tree-guide | 129 | 3 | 2.33% | 15.7 | 2.56% | 0.91 | hero skills | — |
| /guides/reina-guide | 128 | 6 | 4.69% | 8.7 | 2.11% | 2.22 | reina dragonsword | — |
| / | 117 | 3 | 2.56% | 17.3 | 2.56% | 1.00 | dragonsword wiki | — |

