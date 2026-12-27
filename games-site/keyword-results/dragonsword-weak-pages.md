# DragonSword Wiki（dragonswordwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-29 → 2026-12-26（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/team-compositions | 7656 | 260 | 3.40% | 6.4 | 2.75% | 1.24 | dragon sword awakening best team | — |
| /guides/hero-builds-guide | 3131 | 124 | 3.96% | 8.2 | 2.75% | 1.44 | dragonsword awakening build | — |
| /guides/endgame-guide | 1614 | 29 | 1.80% | 7.4 | 2.75% | 0.65 | dragonsword awakening endgame | — |
| /guides/leveling-guide | 1484 | 23 | 1.55% | 8.4 | 2.75% | 0.56 | dragonsword awakening max level | — |
| /guides/boss-guide | 1202 | 20 | 1.66% | 7.0 | 2.75% | 0.61 | dragonsword awakening bosses | — |
| /guides/quest-guide | 925 | 18 | 1.95% | 11.5 | 1.26% | 1.55 | dragonsword awakening walkthrough | — |
| /guides/beginner-guide | 671 | 5 | 0.75% | 18.8 | 1.26% | 0.59 | dragonsword awakening guide | — |
| /guides/system-requirements | 670 | 2 | 0.30% | 6.6 | 2.75% | 0.11 | dragonsword awakening system requirements | 改 title/description |
| /guides/cerese-guide | 572 | 12 | 2.10% | 4.9 | 2.75% | 0.76 | dragonsword awakening cerese | — |
| /guides/kalsion-guide | 555 | 20 | 3.60% | 5.1 | 2.75% | 1.31 | kalsion | — |
| /guides/reina-guide | 522 | 19 | 3.64% | 5.9 | 2.75% | 1.33 | dragonsword awakening reina | — |
| /guides/skill-tree-guide | 229 | 8 | 3.49% | 9.9 | 2.75% | 1.27 | — | — |
| / | 159 | 2 | 1.26% | 15.4 | 1.26% | 1.00 | dragonsword wiki | — |

