# Expeditions: Samurai Wiki（expeditionssamuraiwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-27 → 2026-12-24（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/best-builds-guide | 741 | 37 | 4.99% | 6.6 | 3.96% | 1.26 | bows | — |
| /guides/classes-guide | 582 | 25 | 4.30% | 7.3 | 3.96% | 1.08 | expeditions samurai classes | — |
| /guides/romance-guide | 581 | 49 | 8.43% | 5.5 | 3.96% | 2.13 | expeditions samurai romance | — |
| / | 481 | 20 | 4.16% | 9.5 | 3.96% | 1.05 | expeditions samurai | — |
| /guides | 340 | 7 | 2.06% | 8.4 | 3.96% | 0.52 | expeditions samurai wiki | — |
| /guides/walkthrough-act-one | 227 | 9 | 3.96% | 4.2 | 3.96% | 1.00 | does this matter | — |
| /tier-list | 175 | 10 | 5.71% | 9.3 | 3.96% | 1.44 | expeditions samurai companions | — |
| /guides/mistakes-to-avoid-guide | 168 | 3 | 1.79% | 7.2 | 3.96% | 0.45 | expeditions samurai classes | 改 title/description |
| /guides/stealth-guide | 161 | 2 | 1.24% | 6.4 | 3.96% | 0.31 | how to sneak expedition | 改 title/description |
| /guides/beginner-guide | 153 | 4 | 2.61% | 9.2 | 3.96% | 0.66 | opening story | — |
| /guides/coop-multiplayer-guide | 152 | 2 | 1.32% | 9.6 | 3.96% | 0.33 | what is cooperative samurai | 改 title/description |

