# Expeditions: Samurai Wiki（expeditionssamuraiwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-11 → 2026-12-08（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/best-builds-guide | 586 | 27 | 4.61% | 6.6 | 4.18% | 1.10 | best abilities | — |
| /guides/classes-guide | 520 | 27 | 5.19% | 7.7 | 4.18% | 1.24 | expeditions rome classes | — |
| / | 478 | 20 | 4.18% | 9.4 | 4.18% | 1.00 | expeditions samurai | — |
| /guides/romance-guide | 412 | 43 | 10.44% | 5.8 | 4.18% | 2.49 | expeditions samurai romance | — |
| /guides | 259 | 6 | 2.32% | 8.5 | 4.18% | 0.55 | expeditions samurai wiki | — |
| /guides/beginner-guide | 150 | 4 | 2.67% | 8.3 | 4.18% | 0.64 | samurai how to start | — |
| /guides/mistakes-to-avoid-guide | 137 | 4 | 2.92% | 7.0 | 4.18% | 0.70 | expeditions samurai classes | — |
| /tier-list | 133 | 7 | 5.26% | 9.1 | 4.18% | 1.26 | expeditions samurai companions | — |
| /guides/coop-multiplayer-guide | 123 | 2 | 1.63% | 9.9 | 4.18% | 0.39 | expeditions samurai classes | 改 title/description |
| /guides/stealth-guide | 121 | 0 | 0.00% | 7.1 | 4.18% | 0.00 | stealth samurai | 改 title/description |
| /guides/walkthrough-act-one | 104 | 5 | 4.81% | 4.7 | 4.18% | 1.15 | what is ikigai | — |

