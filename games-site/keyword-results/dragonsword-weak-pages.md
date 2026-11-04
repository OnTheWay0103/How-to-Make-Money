# DragonSword Wiki（dragonswordwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-10-06 → 2026-11-02（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/hero-builds-guide | 1213 | 53 | 4.37% | 6.4 | 3.79% | 1.15 | dragonsword awakening ryza build | — |
| /guides/leveling-guide | 1089 | 20 | 1.84% | 5.7 | 3.79% | 0.48 | dragonsword awakening max level | 改 title/description |
| /guides/endgame-guide | 963 | 31 | 3.22% | 5.2 | 3.79% | 0.85 | dragonsword awakening tower of trials | — |
| /guides/boss-guide | 501 | 22 | 4.39% | 4.9 | 3.79% | 1.16 | dragonsword awakening boss weakness | — |
| /guides/team-compositions | 328 | 22 | 6.71% | 6.6 | 3.79% | 1.77 | dragonsword ryza team | — |
| /guides/kalsion-guide | 180 | 5 | 2.78% | 5.9 | 3.79% | 0.73 | dragon sword awakening kalsion | — |
| /guides/beginner-guide | 176 | 2 | 1.14% | 12.1 | — | — | dragonsword awakening guide | 样本不足 |
| /guides/quest-guide | 174 | 8 | 4.60% | 7.6 | 3.79% | 1.21 | dragonsword awakening sudden missions | — |
| /guides/system-requirements | 132 | 0 | 0.00% | 7.2 | 3.79% | 0.00 | dragon sword awakening requirements | 改 title/description |

