# DragonSword Wiki（dragonswordwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-11 → 2026-12-08（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/team-compositions | 2691 | 108 | 4.01% | 6.6 | 2.07% | 1.94 | dragon sword awakening best team | — |
| /guides/hero-builds-guide | 1795 | 63 | 3.51% | 8.4 | 2.07% | 1.69 | dragonsword awakening ryza build | — |
| /guides/leveling-guide | 921 | 17 | 1.85% | 9.2 | 2.07% | 0.89 | dragonsword awakening max level | — |
| /guides/endgame-guide | 917 | 19 | 2.07% | 8.5 | 2.07% | 1.00 | dragonsword awakening tower of trials | — |
| /guides/boss-guide | 756 | 18 | 2.38% | 6.8 | 2.07% | 1.15 | dragonsword awakening ursula | — |
| /guides/quest-guide | 621 | 16 | 2.58% | 12.5 | — | — | dragonsword awakening walkthrough | 样本不足 |
| /guides/kalsion-guide | 403 | 6 | 1.49% | 5.5 | 2.07% | 0.72 | kalsion | — |
| /guides/beginner-guide | 285 | 1 | 0.35% | 29.7 | — | — | dragon sword awakening equipment guide | 样本不足 |
| /guides/system-requirements | 198 | 0 | 0.00% | 6.5 | 2.07% | 0.00 | dragonsword awakening system requirements | 改 title/description |
| /guides/cerese-guide | 180 | 3 | 1.67% | 5.5 | 2.07% | 0.80 | dragonsword awakening cerese | — |
| /guides/reina-guide | 116 | 5 | 4.31% | 8.6 | 2.07% | 2.08 | reina dragonsword | — |
| /guides/skill-tree-guide | 107 | 3 | 2.80% | 16.1 | — | — | hero skills | 样本不足 |

