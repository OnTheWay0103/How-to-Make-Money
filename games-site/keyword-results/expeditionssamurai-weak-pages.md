# Expeditions: Samurai Wiki（expeditionssamuraiwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-14 → 2026-12-11（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/best-builds-guide | 602 | 31 | 5.15% | 6.8 | 4.69% | 1.10 | best abilities | — |
| /guides/classes-guide | 508 | 25 | 4.92% | 8.1 | 4.69% | 1.05 | expeditions rome classes | — |
| / | 503 | 23 | 4.57% | 9.5 | 4.69% | 0.98 | expeditions samurai | — |
| /guides/romance-guide | 472 | 44 | 9.32% | 5.5 | 4.69% | 1.99 | expeditions samurai romance | — |
| /guides | 280 | 7 | 2.50% | 9.3 | 4.69% | 0.53 | expeditions samurai wiki | — |
| /guides/beginner-guide | 153 | 4 | 2.61% | 9.0 | 4.69% | 0.56 | samurai how to start | — |
| /tier-list | 144 | 8 | 5.56% | 10.0 | 4.69% | 1.19 | expeditions samurai companions | — |
| /guides/mistakes-to-avoid-guide | 140 | 3 | 2.14% | 7.3 | 4.69% | 0.46 | expeditions samurai classes | 改 title/description |
| /guides/walkthrough-act-one | 125 | 6 | 4.80% | 4.6 | 4.69% | 1.02 | what is ikigai | — |
| /guides/stealth-guide | 121 | 0 | 0.00% | 7.0 | 4.69% | 0.00 | stealth samurai | 改 title/description |

