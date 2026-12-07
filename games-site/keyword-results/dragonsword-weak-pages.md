# DragonSword Wiki（dragonswordwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-09 → 2026-12-06（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/team-compositions | 2001 | 89 | 4.45% | 6.2 | 2.71% | 1.64 | dragon sword awakening best team | — |
| /guides/hero-builds-guide | 1430 | 54 | 3.78% | 6.7 | 2.71% | 1.39 | dragonsword awakening ryza build | — |
| /guides/endgame-guide | 848 | 23 | 2.71% | 6.3 | 2.71% | 1.00 | dragonsword awakening tower of trials | — |
| /guides/leveling-guide | 841 | 16 | 1.90% | 6.4 | 2.71% | 0.70 | dragonsword awakening max level | — |
| /guides/boss-guide | 608 | 17 | 2.80% | 5.5 | 2.71% | 1.03 | dragonsword awakening ursula | — |
| /guides/quest-guide | 499 | 15 | 3.01% | 9.5 | 2.71% | 1.11 | dragonsword awakening walkthrough | — |
| /guides/kalsion-guide | 377 | 9 | 2.39% | 5.2 | 2.71% | 0.88 | kalsion | — |
| /guides/beginner-guide | 171 | 1 | 0.58% | 18.9 | — | — | a sword summoned for a friend dragonsword awakening | 样本不足 |
| /guides/system-requirements | 160 | 0 | 0.00% | 6.0 | 2.71% | 0.00 | dragonsword awakening system requirements | 改 title/description |
| /guides/cerese-guide | 153 | 3 | 1.96% | 5.5 | 2.71% | 0.72 | dragonsword awakening cerese | — |

