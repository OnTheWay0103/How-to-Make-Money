# DragonSword Wiki（dragonswordwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-22 → 2026-12-19（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/team-compositions | 4493 | 163 | 3.63% | 6.4 | 2.26% | 1.60 | dragon sword awakening best team | — |
| /guides/hero-builds-guide | 2265 | 87 | 3.84% | 8.9 | 2.26% | 1.70 | dragonsword awakening build | — |
| /guides/endgame-guide | 1090 | 16 | 1.47% | 8.8 | 2.26% | 0.65 | dragonsword awakening tower of trials | — |
| /guides/boss-guide | 916 | 15 | 1.64% | 7.5 | 2.26% | 0.72 | dragonsword awakening ursula | — |
| /guides/quest-guide | 764 | 23 | 3.01% | 12.7 | 2.19% | 1.37 | dragonsword awakening walkthrough | — |
| /guides/beginner-guide | 428 | 2 | 0.47% | 26.4 | — | — | dragonsword awakening guide | 样本不足 |
| /guides/kalsion-guide | 415 | 12 | 2.89% | 5.4 | 2.26% | 1.28 | kalsion | — |
| /guides/system-requirements | 404 | 2 | 0.50% | 7.1 | 2.26% | 0.22 | dragonsword awakening system requirements | 改 title/description |
| /guides/cerese-guide | 254 | 3 | 1.18% | 5.2 | 2.26% | 0.52 | dragonsword awakening cerese | — |
| /guides/reina-guide | 184 | 9 | 4.89% | 7.8 | 2.26% | 2.16 | dragonsword awakening reina | — |
| /guides/skill-tree-guide | 140 | 3 | 2.14% | 15.3 | 2.19% | 0.98 | hero skills | — |
| / | 137 | 3 | 2.19% | 16.0 | 2.19% | 1.00 | dragonsword wiki | — |

