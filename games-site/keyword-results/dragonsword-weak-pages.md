# DragonSword Wiki（dragonswordwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-01 → 2026-12-28（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/team-compositions | 8118 | 274 | 3.38% | 6.4 | 2.31% | 1.46 | dragon sword awakening best team | — |
| /guides/hero-builds-guide | 3265 | 134 | 4.10% | 8.0 | 2.31% | 1.78 | dragonsword awakening build | — |
| /guides/endgame-guide | 1682 | 30 | 1.78% | 7.3 | 2.31% | 0.77 | dragonsword awakening endgame | — |
| /guides/leveling-guide | 1560 | 24 | 1.54% | 8.3 | 2.31% | 0.67 | dragonsword awakening max level | — |
| /guides/boss-guide | 1209 | 22 | 1.82% | 6.9 | 2.31% | 0.79 | dragonsword awakening bosses | — |
| /guides/quest-guide | 942 | 19 | 2.02% | 11.5 | 1.29% | 1.56 | dragonsword awakening walkthrough | — |
| /guides/beginner-guide | 715 | 5 | 0.70% | 18.1 | 1.29% | 0.54 | dragonsword awakening tips | — |
| /guides/system-requirements | 692 | 2 | 0.29% | 6.6 | 2.31% | 0.13 | dragonsword awakening system requirements | 改 title/description |
| /guides/cerese-guide | 606 | 14 | 2.31% | 4.9 | 2.31% | 1.00 | dragonsword awakening cerese | — |
| /guides/kalsion-guide | 576 | 20 | 3.47% | 5.1 | 2.31% | 1.50 | dragonsword awakening kalsion | — |
| /guides/reina-guide | 572 | 22 | 3.85% | 5.9 | 2.31% | 1.66 | dragonsword awakening reina | — |
| /guides/skill-tree-guide | 239 | 6 | 2.51% | 9.7 | 2.31% | 1.09 | — | — |
| / | 155 | 2 | 1.29% | 15.5 | 1.29% | 1.00 | dragonsword wiki | — |
| /guides/faq | 141 | 0 | 0.00% | 8.0 | 2.31% | 0.00 | dragon sword awakening wiki | 改 title/description |

