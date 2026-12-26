# DragonSword Wiki（dragonswordwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-28 → 2026-12-25（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/team-compositions | 7322 | 253 | 3.46% | 6.4 | 1.85% | 1.87 | dragon sword awakening best team | — |
| /guides/hero-builds-guide | 3064 | 117 | 3.82% | 8.2 | 1.85% | 2.07 | dragonsword awakening build | — |
| /guides/endgame-guide | 1551 | 28 | 1.81% | 7.5 | 1.85% | 0.98 | dragonsword awakening endgame | — |
| /guides/leveling-guide | 1396 | 21 | 1.50% | 8.7 | 1.85% | 0.81 | dragonsword awakening max level | — |
| /guides/boss-guide | 1164 | 16 | 1.37% | 7.0 | 1.85% | 0.74 | dragonsword awakening bosses | — |
| /guides/quest-guide | 918 | 18 | 1.96% | 11.5 | 1.88% | 1.05 | dragonsword awakening walkthrough | — |
| /guides/beginner-guide | 665 | 5 | 0.75% | 18.9 | 1.88% | 0.40 | dragonsword awakening guide | 改 title/description |
| /guides/system-requirements | 649 | 2 | 0.31% | 6.5 | 1.85% | 0.17 | dragonsword awakening system requirements | 改 title/description |
| /guides/kalsion-guide | 542 | 19 | 3.51% | 5.1 | 1.85% | 1.90 | kalsion | — |
| /guides/cerese-guide | 541 | 10 | 1.85% | 4.9 | 1.85% | 1.00 | dragonsword awakening cerese | — |
| /guides/reina-guide | 461 | 19 | 4.12% | 5.9 | 1.85% | 2.23 | dragonsword awakening reina | — |
| / | 160 | 3 | 1.88% | 15.3 | 1.88% | 1.00 | dragonsword wiki | — |

