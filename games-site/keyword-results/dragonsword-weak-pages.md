# DragonSword Wiki（dragonswordwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-26 → 2026-12-23（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/team-compositions | 6667 | 241 | 3.61% | 6.4 | 1.92% | 1.88 | dragon sword awakening best team | — |
| /guides/hero-builds-guide | 2839 | 107 | 3.77% | 8.4 | 1.92% | 1.96 | dragonsword awakening build | — |
| /guides/endgame-guide | 1415 | 25 | 1.77% | 7.8 | 1.92% | 0.92 | dragonsword awakening endgame | — |
| /guides/leveling-guide | 1285 | 21 | 1.63% | 9.0 | 1.92% | 0.85 | dragonsword awakening max level | — |
| /guides/boss-guide | 1111 | 19 | 1.71% | 7.1 | 1.92% | 0.89 | dragonsword awakening bosses | — |
| /guides/quest-guide | 883 | 21 | 2.38% | 11.7 | 2.18% | 1.09 | dragonsword awakening walkthrough | — |
| /guides/beginner-guide | 610 | 5 | 0.82% | 19.8 | 2.18% | 0.38 | dragonsword awakening guide | 改 title/description |
| /guides/system-requirements | 585 | 2 | 0.34% | 6.6 | 1.92% | 0.18 | dragonsword awakening system requirements | 改 title/description |
| /guides/kalsion-guide | 510 | 18 | 3.53% | 5.1 | 1.92% | 1.84 | kalsion dragonsword awakening | — |
| /guides/cerese-guide | 469 | 9 | 1.92% | 4.8 | 1.92% | 1.00 | dragonsword awakening cerese | — |
| /guides/reina-guide | 375 | 16 | 4.27% | 6.1 | 1.92% | 2.22 | dragonsword awakening reina | — |
| /guides/skill-tree-guide | 199 | 7 | 3.52% | 11.2 | 2.18% | 1.61 | hero skills | — |
| / | 151 | 3 | 1.99% | 15.5 | 2.18% | 0.91 | dragonsword wiki | — |

