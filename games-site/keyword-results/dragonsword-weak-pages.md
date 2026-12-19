# DragonSword Wiki（dragonswordwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-21 → 2026-12-18（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/team-compositions | 4206 | 145 | 3.45% | 6.5 | 2.07% | 1.67 | dragon sword awakening best team | — |
| /guides/hero-builds-guide | 2129 | 79 | 3.71% | 9.1 | 2.07% | 1.79 | dragonsword awakening build | — |
| /guides/endgame-guide | 1060 | 17 | 1.60% | 8.9 | 2.07% | 0.78 | dragonsword awakening tower of trials | — |
| /guides/boss-guide | 889 | 15 | 1.69% | 7.6 | 2.07% | 0.82 | dragonsword awakening ursula | — |
| /guides/quest-guide | 756 | 21 | 2.78% | 12.8 | 2.29% | 1.21 | dragonsword awakening walkthrough | — |
| /guides/kalsion-guide | 408 | 10 | 2.45% | 5.4 | 2.07% | 1.18 | kalsion | — |
| /guides/beginner-guide | 393 | 2 | 0.51% | 28.2 | — | — | dragonsword awakening tips | 样本不足 |
| /guides/system-requirements | 367 | 2 | 0.54% | 7.2 | 2.07% | 0.26 | dragonsword awakening system requirements | 改 title/description |
| /guides/cerese-guide | 219 | 3 | 1.37% | 5.3 | 2.07% | 0.66 | dragonsword awakening cerese | — |
| /guides/reina-guide | 157 | 7 | 4.46% | 8.4 | 2.07% | 2.15 | dragonsword awakening reina | — |
| /guides/skill-tree-guide | 135 | 3 | 2.22% | 15.7 | 2.29% | 0.97 | hero skills | — |
| / | 131 | 3 | 2.29% | 16.5 | 2.29% | 1.00 | dragonsword wiki | — |

