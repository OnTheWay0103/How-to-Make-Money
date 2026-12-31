# DragonSword Wiki（dragonswordwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-03 → 2026-12-30（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/team-compositions | 9145 | 303 | 3.31% | 6.4 | 2.10% | 1.58 | dragon sword awakening best team | — |
| /guides/hero-builds-guide | 3569 | 146 | 4.09% | 7.5 | 2.10% | 1.95 | dragonsword awakening ryza build | — |
| /guides/endgame-guide | 1878 | 39 | 2.08% | 6.5 | 2.10% | 0.99 | dragonsword awakening endgame | — |
| /guides/leveling-guide | 1794 | 38 | 2.12% | 7.4 | 2.10% | 1.01 | dragonsword awakening max level | — |
| /guides/boss-guide | 1295 | 22 | 1.70% | 6.6 | 2.10% | 0.81 | dragonsword awakening bosses | — |
| /guides/beginner-guide | 793 | 5 | 0.63% | 16.1 | — | — | dragonsword awakening tips | 样本不足 |
| /guides/system-requirements | 764 | 2 | 0.26% | 6.5 | 2.10% | 0.12 | dragonsword awakening system requirements | 改 title/description |
| /guides/cerese-guide | 739 | 15 | 2.03% | 4.9 | 2.10% | 0.97 | dragonsword awakening cerese | — |
| /guides/reina-guide | 730 | 24 | 3.29% | 5.8 | 2.10% | 1.57 | dragonsword awakening reina | — |
| /guides/kalsion-guide | 619 | 24 | 3.88% | 5.1 | 2.10% | 1.85 | dragonsword awakening kalsion | — |
| /guides/skill-tree-guide | 274 | 10 | 3.65% | 8.8 | 2.10% | 1.74 | — | — |
| /guides/hero-unlock-guide | 237 | 2 | 0.84% | 6.6 | 2.10% | 0.40 | dragonsword awakening how to unlock ryza | 改 title/description |
| /guides/faq | 203 | 0 | 0.00% | 8.8 | 2.10% | 0.00 | dragonsword : awakening wiki | 改 title/description |
| / | 149 | 3 | 2.01% | 14.9 | — | — | dragonsword wiki | 样本不足 |

