# DragonSword Wiki（dragonswordwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-26 → 2026-12-23（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/team-compositions | 6264 | 228 | 3.64% | 6.3 | 2.14% | 1.70 | dragon sword awakening best team | — |
| /guides/hero-builds-guide | 2724 | 101 | 3.71% | 8.5 | 2.14% | 1.73 | dragonsword awakening build | — |
| /guides/endgame-guide | 1371 | 25 | 1.82% | 7.8 | 2.14% | 0.85 | dragonsword awakening endgame | — |
| /guides/leveling-guide | 1233 | 22 | 1.78% | 9.1 | 2.14% | 0.83 | dragonsword awakening max level | — |
| /guides/boss-guide | 1057 | 17 | 1.61% | 7.2 | 2.14% | 0.75 | dragonsword awakening bosses | — |
| /guides/quest-guide | 862 | 23 | 2.67% | 11.8 | 2.68% | 0.99 | dragonsword awakening walkthrough | — |
| /guides/system-requirements | 570 | 2 | 0.35% | 6.6 | 2.14% | 0.16 | dragonsword awakening system requirements | 改 title/description |
| /guides/kalsion-guide | 499 | 18 | 3.61% | 5.1 | 2.14% | 1.68 | kalsion | — |
| /guides/cerese-guide | 420 | 9 | 2.14% | 4.9 | 2.14% | 1.00 | dragonsword awakening cerese | — |
| /guides/reina-guide | 327 | 13 | 3.98% | 6.3 | 2.14% | 1.86 | dragonsword awakening reina | — |
| /guides/skill-tree-guide | 187 | 7 | 3.74% | 11.6 | 2.68% | 1.39 | hero skills | — |
| / | 149 | 4 | 2.68% | 15.5 | 2.68% | 1.00 | dragonsword wiki | — |

