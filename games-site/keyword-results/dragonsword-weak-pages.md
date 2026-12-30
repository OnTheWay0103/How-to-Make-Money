# DragonSword Wiki（dragonswordwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-02 → 2026-12-29（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/team-compositions | 8620 | 285 | 3.31% | 6.5 | 2.03% | 1.63 | dragon sword awakening best team | — |
| /guides/hero-builds-guide | 3418 | 137 | 4.01% | 7.8 | 2.03% | 1.98 | dragonsword awakening build | — |
| /guides/endgame-guide | 1752 | 34 | 1.94% | 7.1 | 2.03% | 0.96 | dragonsword awakening endgame | — |
| /guides/leveling-guide | 1654 | 26 | 1.57% | 8.1 | 2.03% | 0.78 | dragonsword awakening max level | — |
| /guides/boss-guide | 1228 | 21 | 1.71% | 6.9 | 2.03% | 0.84 | dragonsword awakening bosses | — |
| /guides/quest-guide | 947 | 18 | 1.90% | 11.4 | 1.27% | 1.50 | dragonsword awakening walkthrough | — |
| /guides/beginner-guide | 755 | 5 | 0.66% | 17.7 | 1.27% | 0.52 | dragonsword awakening tips | — |
| /guides/system-requirements | 722 | 2 | 0.28% | 6.6 | 2.03% | 0.14 | dragonsword awakening system requirements | 改 title/description |
| /guides/cerese-guide | 663 | 14 | 2.11% | 4.9 | 2.03% | 1.04 | dragonsword awakening cerese | — |
| /guides/reina-guide | 631 | 20 | 3.17% | 5.8 | 2.03% | 1.56 | dragonsword awakening reina | — |
| /guides/kalsion-guide | 596 | 21 | 3.52% | 5.1 | 2.03% | 1.74 | dragonsword awakening kalsion | — |
| /guides/skill-tree-guide | 258 | 9 | 3.49% | 9.1 | 2.03% | 1.72 | — | — |
| /guides/faq | 191 | 0 | 0.00% | 8.7 | 2.03% | 0.00 | dragonsword : awakening wiki | 改 title/description |
| / | 158 | 2 | 1.27% | 15.7 | 1.27% | 1.00 | dragonsword wiki | — |
| /guides/hero-unlock-guide | 130 | 1 | 0.77% | 6.5 | 2.03% | 0.38 | dragonsword awakening how to unlock ryza | 改 title/description |

