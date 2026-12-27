# Expeditions: Samurai Wiki（expeditionssamuraiwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-29 → 2026-12-26（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/best-builds-guide | 677 | 31 | 4.58% | 6.6 | 3.73% | 1.23 | bows | — |
| /guides/romance-guide | 564 | 43 | 7.62% | 5.4 | 3.73% | 2.04 | expeditions samurai romance | — |
| /guides/classes-guide | 545 | 22 | 4.04% | 7.3 | 3.73% | 1.08 | expeditions samurai classes | — |
| / | 448 | 21 | 4.69% | 9.4 | 3.73% | 1.26 | expeditions samurai | — |
| /guides | 339 | 7 | 2.06% | 8.3 | 3.73% | 0.55 | expeditions samurai wiki | — |
| /guides/walkthrough-act-one | 249 | 10 | 4.02% | 4.2 | 3.73% | 1.08 | does this matter | — |
| /guides/stealth-guide | 170 | 2 | 1.18% | 6.5 | 3.73% | 0.32 | how to sneak expedition | 改 title/description |
| /tier-list | 168 | 7 | 4.17% | 9.3 | 3.73% | 1.12 | expeditions samurai companions | — |
| /guides/mistakes-to-avoid-guide | 159 | 2 | 1.26% | 7.4 | 3.73% | 0.34 | expeditions samurai classes | 改 title/description |
| /guides/beginner-guide | 145 | 5 | 3.45% | 9.0 | 3.73% | 0.92 | opening story | — |
| /guides/coop-multiplayer-guide | 142 | 1 | 0.70% | 9.8 | 3.73% | 0.19 | what is cooperative samurai | 改 title/description |
| /guides/progression-skills-guide | 111 | 3 | 2.70% | 5.4 | 3.73% | 0.72 | how to expand samurai | — |

