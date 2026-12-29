# ZED ZONE Wiki（zedzonewiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-01 → 2026-12-28（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/zed-zone-base-building | 2851 | 69 | 2.42% | 5.4 | 2.42% | 1.00 | zed zone base building | — |
| /guides/zed-zone-best-build | 2144 | 56 | 2.61% | 6.9 | 2.42% | 1.08 | zed zone best weapon | — |
| /guides/zed-zone-beginner-guide | 1602 | 20 | 1.25% | 6.5 | 2.42% | 0.52 | zed zone does loot respawn | — |
| / | 938 | 25 | 2.67% | 9.1 | 2.42% | 1.10 | zed zone wiki | — |
| /guides/zed-zone-multiplayer | 733 | 11 | 1.50% | 6.4 | 2.42% | 0.62 | zed zone dedicated server | — |

