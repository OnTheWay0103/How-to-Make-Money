# Expeditions: Samurai Wiki（expeditionssamuraiwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-24 → 2026-12-21（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/best-builds-guide | 754 | 41 | 5.44% | 6.5 | 3.96% | 1.37 | bows | — |
| /guides/romance-guide | 630 | 52 | 8.25% | 5.4 | 3.96% | 2.08 | expeditions samurai romance | — |
| /guides/classes-guide | 620 | 27 | 4.35% | 7.4 | 3.96% | 1.10 | expeditions rome classes | — |
| / | 531 | 23 | 4.33% | 9.5 | 3.96% | 1.09 | expeditions samurai | — |
| /guides | 347 | 9 | 2.59% | 8.5 | 3.96% | 0.65 | expeditions samurai wiki | — |
| /guides/walkthrough-act-one | 202 | 8 | 3.96% | 4.2 | 3.96% | 1.00 | does this matter | — |
| /tier-list | 179 | 13 | 7.26% | 9.4 | 3.96% | 1.83 | expeditions samurai companions | — |
| /guides/mistakes-to-avoid-guide | 169 | 3 | 1.78% | 7.3 | 3.96% | 0.45 | expeditions samurai classes | 改 title/description |
| /guides/beginner-guide | 168 | 5 | 2.98% | 9.0 | 3.96% | 0.75 | opening story | — |
| /guides/stealth-guide | 156 | 2 | 1.28% | 6.3 | 3.96% | 0.32 | how to sneak expedition | 改 title/description |
| /guides/coop-multiplayer-guide | 151 | 3 | 1.99% | 9.6 | 3.96% | 0.50 | what is cooperative samurai | — |

