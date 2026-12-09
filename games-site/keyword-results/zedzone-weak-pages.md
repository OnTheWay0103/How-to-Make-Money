# ZED ZONE Wiki（zedzonewiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-11 → 2026-12-08（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/zed-zone-base-building | 3612 | 137 | 3.79% | 6.1 | 2.76% | 1.37 | zed zone base building | — |
| /guides/zed-zone-best-build | 2787 | 117 | 4.20% | 6.8 | 2.76% | 1.52 | zed zone best traits | — |
| / | 1960 | 57 | 2.91% | 9.1 | 2.76% | 1.05 | zed zone wiki | — |
| /guides/zed-zone-beginner-guide | 1138 | 21 | 1.85% | 7.8 | 2.76% | 0.67 | zed zone does loot respawn | — |
| /guides/zed-zone-multiplayer | 1018 | 22 | 2.16% | 6.8 | 2.76% | 0.78 | zed zone dedicated server | — |
| /guides/zed-zone-survival-guide | 267 | 7 | 2.62% | 4.3 | 2.76% | 0.95 | zed zone radiation | — |
| /about | 126 | 3 | 2.38% | 11.8 | — | — | zed zone wiki | 样本不足 |

