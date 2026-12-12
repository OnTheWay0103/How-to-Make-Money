# DragonSword Wiki（dragonswordwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-14 → 2026-12-11（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/team-compositions | 3293 | 114 | 3.46% | 6.5 | 2.08% | 1.67 | dragon sword awakening best team | — |
| /guides/hero-builds-guide | 1984 | 71 | 3.58% | 9.1 | 2.08% | 1.72 | dragonsword awakening ryza build | — |
| /guides/endgame-guide | 994 | 18 | 1.81% | 9.2 | 2.08% | 0.87 | dragonsword awakening tower of trials | — |
| /guides/boss-guide | 824 | 15 | 1.82% | 7.8 | 2.08% | 0.88 | dragonsword awakening ursula | — |
| /guides/quest-guide | 685 | 17 | 2.48% | 13.9 | 2.48% | 1.00 | dragonsword awakening walkthrough | — |
| /guides/kalsion-guide | 373 | 8 | 2.14% | 5.5 | 2.08% | 1.03 | kalsion | — |
| /guides/beginner-guide | 337 | 1 | 0.30% | 31.8 | — | — | dragonsword awakening beginner guide | 样本不足 |
| /guides/system-requirements | 241 | 1 | 0.41% | 7.2 | 2.08% | 0.20 | dragonsword awakening system requirements | 改 title/description |
| /guides/cerese-guide | 199 | 4 | 2.01% | 5.4 | 2.08% | 0.97 | dragonsword awakening cerese | — |
| /guides/skill-tree-guide | 128 | 3 | 2.34% | 16.2 | 2.48% | 0.94 | hero skills | — |
| /guides/reina-guide | 126 | 6 | 4.76% | 9.2 | 2.08% | 2.29 | dragonsword awakening reina | — |
| / | 108 | 3 | 2.78% | 16.2 | 2.48% | 1.12 | dragonsword wiki | — |

