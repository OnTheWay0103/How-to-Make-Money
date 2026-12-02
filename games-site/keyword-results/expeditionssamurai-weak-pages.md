# Expeditions: Samurai Wiki（expeditionssamuraiwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-04 → 2026-12-01（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/classes-guide | 343 | 18 | 5.25% | 6.6 | 4.26% | 1.23 | expeditions rome classes | — |
| / | 306 | 10 | 3.27% | 7.9 | 4.26% | 0.77 | expeditions samurai | — |
| /guides/romance-guide | 294 | 31 | 10.54% | 5.3 | 4.26% | 2.48 | expeditions conquistador romance | — |
| /guides/best-builds-guide | 291 | 16 | 5.50% | 6.2 | 4.26% | 1.29 | expeditions samurai wiki | — |
| /guides | 106 | 2 | 1.89% | 7.9 | 4.26% | 0.44 | expeditions samurai wiki | 改 title/description |
| /guides/coop-multiplayer-guide | 104 | 0 | 0.00% | 7.7 | 4.26% | 0.00 | samurai coop | 改 title/description |

