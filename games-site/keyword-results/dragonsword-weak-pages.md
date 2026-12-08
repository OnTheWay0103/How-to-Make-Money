# DragonSword Wiki（dragonswordwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-10 → 2026-12-07（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/team-compositions | 2397 | 104 | 4.34% | 6.1 | 2.46% | 1.76 | dragon sword awakening best team | — |
| /guides/hero-builds-guide | 1558 | 60 | 3.85% | 7.0 | 2.46% | 1.57 | dragonsword awakening ryza build | — |
| /guides/endgame-guide | 848 | 20 | 2.36% | 6.6 | 2.46% | 0.96 | dragonsword awakening tower of trials | — |
| /guides/leveling-guide | 847 | 17 | 2.01% | 6.9 | 2.46% | 0.82 | dragonsword awakening max level | — |
| /guides/boss-guide | 664 | 17 | 2.56% | 6.2 | 2.46% | 1.04 | dragonsword awakening ursula | — |
| /guides/quest-guide | 535 | 17 | 3.18% | 9.8 | 2.46% | 1.29 | dragonsword awakening walkthrough | — |
| /guides/kalsion-guide | 381 | 8 | 2.10% | 5.2 | 2.46% | 0.85 | kalsion | — |
| /guides/system-requirements | 183 | 0 | 0.00% | 6.2 | 2.46% | 0.00 | dragonsword awakening system requirements | 改 title/description |
| /guides/cerese-guide | 168 | 3 | 1.79% | 5.4 | 2.46% | 0.73 | dragonsword awakening cerese | — |
| /guides/reina-guide | 101 | 5 | 4.95% | 8.3 | 2.46% | 2.01 | reina dragonsword | — |

