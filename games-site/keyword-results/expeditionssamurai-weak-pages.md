# Expeditions: Samurai Wiki（expeditionssamuraiwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-16 → 2026-12-13（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/best-builds-guide | 637 | 37 | 5.81% | 6.6 | 4.64% | 1.25 | best abilities | — |
| /guides/classes-guide | 544 | 28 | 5.15% | 7.8 | 4.64% | 1.11 | expeditions rome classes | — |
| /guides/romance-guide | 527 | 50 | 9.49% | 5.3 | 4.64% | 2.04 | expeditions samurai romance | — |
| / | 513 | 22 | 4.29% | 9.6 | 4.64% | 0.92 | expeditions samurai | — |
| /guides | 298 | 7 | 2.35% | 9.1 | 4.64% | 0.51 | expeditions samurai wiki | — |
| /guides/beginner-guide | 162 | 4 | 2.47% | 8.8 | 4.64% | 0.53 | opening story | — |
| /tier-list | 158 | 9 | 5.70% | 9.8 | 4.64% | 1.23 | expeditions samurai companions | — |
| /guides/mistakes-to-avoid-guide | 152 | 4 | 2.63% | 7.3 | 4.64% | 0.57 | expeditions samurai classes | — |
| /guides/walkthrough-act-one | 140 | 7 | 5.00% | 4.5 | 4.64% | 1.08 | what is ikigai | — |
| /guides/stealth-guide | 132 | 1 | 0.76% | 6.8 | 4.64% | 0.16 | — | 改 title/description |

