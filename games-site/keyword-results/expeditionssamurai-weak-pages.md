# Expeditions: Samurai Wiki（expeditionssamuraiwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-13 → 2026-12-10（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/best-builds-guide | 594 | 29 | 4.88% | 6.8 | 4.29% | 1.14 | best abilities | — |
| /guides/classes-guide | 521 | 26 | 4.99% | 7.8 | 4.29% | 1.16 | expeditions rome classes | — |
| / | 487 | 20 | 4.11% | 9.6 | 4.29% | 0.96 | expeditions samurai | — |
| /guides/romance-guide | 423 | 42 | 9.93% | 5.7 | 4.29% | 2.32 | expeditions samurai romance | — |
| /guides | 270 | 6 | 2.22% | 9.2 | 4.29% | 0.52 | expeditions samurai wiki | — |
| /guides/beginner-guide | 152 | 4 | 2.63% | 9.0 | 4.29% | 0.61 | samurai how to start | — |
| /guides/mistakes-to-avoid-guide | 141 | 4 | 2.84% | 7.0 | 4.29% | 0.66 | expeditions samurai classes | — |
| /tier-list | 136 | 7 | 5.15% | 10.0 | 4.29% | 1.20 | expeditions samurai companions | — |
| /guides/stealth-guide | 121 | 0 | 0.00% | 7.0 | 4.29% | 0.00 | stealth samurai | 改 title/description |
| /guides/walkthrough-act-one | 112 | 5 | 4.46% | 4.6 | 4.29% | 1.04 | what is ikigai | — |

