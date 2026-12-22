# DragonSword Wiki（dragonswordwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-24 → 2026-12-21（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/team-compositions | 5840 | 216 | 3.70% | 6.4 | 1.87% | 1.98 | dragon sword awakening best team | — |
| /guides/hero-builds-guide | 2576 | 92 | 3.57% | 8.7 | 1.87% | 1.91 | dragonsword awakening build | — |
| /guides/endgame-guide | 1282 | 24 | 1.87% | 8.1 | 1.87% | 1.00 | dragonsword awakening endgame | — |
| /guides/leveling-guide | 1174 | 17 | 1.45% | 9.3 | 1.87% | 0.77 | dragonsword awakening max level | — |
| /guides/boss-guide | 1005 | 17 | 1.69% | 7.3 | 1.87% | 0.90 | dragonsword awakening bosses | — |
| /guides/quest-guide | 850 | 24 | 2.82% | 12.0 | 2.82% | 1.00 | dragonsword awakening walkthrough | — |
| /guides/system-requirements | 546 | 2 | 0.37% | 6.7 | 1.87% | 0.20 | dragonsword awakening system requirements | 改 title/description |
| /guides/beginner-guide | 545 | 5 | 0.92% | 21.4 | — | — | dragonsword awakening guide | 样本不足 |
| /guides/kalsion-guide | 478 | 15 | 3.14% | 5.1 | 1.87% | 1.68 | kalsion | — |
| /guides/cerese-guide | 374 | 7 | 1.87% | 5.0 | 1.87% | 1.00 | dragonsword awakening cerese | — |
| /guides/reina-guide | 293 | 12 | 4.10% | 6.6 | 1.87% | 2.19 | dragonsword awakening reina | — |
| /guides/skill-tree-guide | 183 | 7 | 3.83% | 12.3 | 2.82% | 1.35 | hero skills | — |
| / | 145 | 4 | 2.76% | 15.8 | 2.82% | 0.98 | dragonsword wiki | — |

