# ZED ZONE Wiki（zedzonewiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-29 → 2026-12-26（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/zed-zone-base-building | 2859 | 80 | 2.80% | 5.5 | 2.51% | 1.12 | zed zone base building | — |
| /guides/zed-zone-best-build | 2277 | 66 | 2.90% | 6.9 | 2.51% | 1.16 | zed zone best weapon | — |
| /guides/zed-zone-beginner-guide | 1506 | 23 | 1.53% | 6.6 | 2.51% | 0.61 | zed zone does loot respawn | — |
| / | 957 | 24 | 2.51% | 9.1 | 2.51% | 1.00 | zed zone wiki | — |
| /guides/zed-zone-multiplayer | 759 | 12 | 1.58% | 6.6 | 2.51% | 0.63 | zed zone dedicated server | — |

