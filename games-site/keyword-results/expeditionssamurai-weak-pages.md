# Expeditions: Samurai Wiki（expeditionssamuraiwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-03 → 2026-12-30（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/best-builds-guide | 633 | 28 | 4.42% | 6.8 | 3.25% | 1.36 | expeditions samurai character creation | — |
| /guides/romance-guide | 551 | 38 | 6.90% | 5.5 | 3.25% | 2.12 | expeditions samurai romance | — |
| /guides/classes-guide | 481 | 17 | 3.53% | 7.2 | 3.25% | 1.09 | expeditions samurai classes | — |
| / | 359 | 18 | 5.01% | 9.3 | 3.25% | 1.54 | expeditions samurai | — |
| /guides | 321 | 10 | 3.12% | 8.6 | 3.25% | 0.96 | expeditions samurai wiki | — |
| /guides/walkthrough-act-one | 246 | 11 | 4.47% | 4.3 | 3.25% | 1.37 | how to expedite samurai | — |
| /guides/stealth-guide | 164 | 2 | 1.22% | 5.6 | 3.25% | 0.38 | how to sneak expedition | 改 title/description |
| /tier-list | 148 | 8 | 5.41% | 9.9 | 3.25% | 1.66 | expeditions samurai companions | — |
| /guides/mistakes-to-avoid-guide | 146 | 1 | 0.68% | 6.7 | 3.25% | 0.21 | expeditions samurai classes | 改 title/description |
| /guides/coop-multiplayer-guide | 141 | 1 | 0.71% | 9.4 | 3.25% | 0.22 | what is cooperative samurai | 改 title/description |
| /guides/progression-skills-guide | 124 | 3 | 2.42% | 5.4 | 3.25% | 0.74 | how to expand samurai | — |
| /guides/beginner-guide | 123 | 4 | 3.25% | 9.4 | 3.25% | 1.00 | opening story | — |
| /guides/tips-and-tricks | 118 | 1 | 0.85% | 9.0 | 3.25% | 0.26 | how to expedite samurai | 改 title/description |

