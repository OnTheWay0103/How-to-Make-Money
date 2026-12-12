# Expeditions: Samurai Wiki（expeditionssamuraiwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-14 → 2026-12-11（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/best-builds-guide | 600 | 31 | 5.17% | 6.8 | 4.38% | 1.18 | best abilities | — |
| /guides/classes-guide | 504 | 26 | 5.16% | 7.9 | 4.38% | 1.18 | expeditions rome classes | — |
| / | 495 | 22 | 4.44% | 9.6 | 4.38% | 1.02 | expeditions samurai | — |
| /guides/romance-guide | 435 | 43 | 9.89% | 5.7 | 4.38% | 2.26 | expeditions samurai romance | — |
| /guides | 273 | 6 | 2.20% | 9.2 | 4.38% | 0.50 | expeditions samurai wiki | — |
| /guides/beginner-guide | 151 | 4 | 2.65% | 9.1 | 4.38% | 0.61 | samurai how to start | — |
| /tier-list | 140 | 8 | 5.71% | 9.9 | 4.38% | 1.31 | expeditions samurai companions | — |
| /guides/mistakes-to-avoid-guide | 136 | 3 | 2.21% | 7.4 | 4.38% | 0.50 | expeditions samurai classes | — |
| /guides/stealth-guide | 120 | 0 | 0.00% | 7.0 | 4.38% | 0.00 | stealth samurai | 改 title/description |
| /guides/walkthrough-act-one | 116 | 5 | 4.31% | 4.6 | 4.38% | 0.98 | what is ikigai | — |

