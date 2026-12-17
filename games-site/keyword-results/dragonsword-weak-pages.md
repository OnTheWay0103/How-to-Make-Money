# DragonSword Wiki（dragonswordwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-19 → 2026-12-16（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/team-compositions | 4079 | 136 | 3.33% | 6.5 | 2.11% | 1.58 | dragon sword awakening best team | — |
| /guides/hero-builds-guide | 2071 | 77 | 3.72% | 9.2 | 2.11% | 1.76 | dragonsword awakening build | — |
| /guides/endgame-guide | 1042 | 17 | 1.63% | 9.0 | 2.11% | 0.77 | dragonsword awakening tower of trials | — |
| /guides/boss-guide | 898 | 16 | 1.78% | 7.6 | 2.11% | 0.84 | dragonsword awakening ursula | — |
| /guides/quest-guide | 751 | 20 | 2.66% | 12.9 | 2.29% | 1.16 | dragonsword awakening walkthrough | — |
| /guides/kalsion-guide | 409 | 10 | 2.44% | 5.4 | 2.11% | 1.16 | kalsion | — |
| /guides/beginner-guide | 378 | 2 | 0.53% | 29.1 | — | — | dragonsword awakening beginner guide | 样本不足 |
| /guides/system-requirements | 357 | 2 | 0.56% | 7.3 | 2.11% | 0.27 | dragonsword awakening system requirements | 改 title/description |
| /guides/cerese-guide | 214 | 3 | 1.40% | 5.3 | 2.11% | 0.66 | dragonsword awakening cerese | — |
| /guides/reina-guide | 145 | 6 | 4.14% | 8.7 | 2.11% | 1.96 | dragonsword awakening reina | — |
| /guides/skill-tree-guide | 132 | 3 | 2.27% | 15.7 | 2.29% | 0.99 | hero skills | — |
| / | 131 | 3 | 2.29% | 16.4 | 2.29% | 1.00 | dragonsword wiki | — |

