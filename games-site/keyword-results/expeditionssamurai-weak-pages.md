# Expeditions: Samurai Wiki（expeditionssamuraiwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-28 → 2026-12-25（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/best-builds-guide | 717 | 34 | 4.74% | 6.6 | 3.82% | 1.24 | bows | — |
| /guides/romance-guide | 565 | 46 | 8.14% | 5.5 | 3.82% | 2.13 | expeditions samurai romance | — |
| /guides/classes-guide | 564 | 22 | 3.90% | 7.3 | 3.82% | 1.02 | expeditions samurai classes | — |
| / | 462 | 23 | 4.98% | 9.4 | 3.82% | 1.30 | expeditions samurai | — |
| /guides | 343 | 8 | 2.33% | 8.3 | 3.82% | 0.61 | expeditions samurai wiki | — |
| /guides/walkthrough-act-one | 235 | 10 | 4.26% | 4.3 | 3.82% | 1.11 | does this matter | — |
| /tier-list | 170 | 7 | 4.12% | 9.3 | 3.82% | 1.08 | expeditions samurai companions | — |
| /guides/stealth-guide | 170 | 2 | 1.18% | 6.5 | 3.82% | 0.31 | how to sneak expedition | 改 title/description |
| /guides/mistakes-to-avoid-guide | 164 | 2 | 1.22% | 7.4 | 3.82% | 0.32 | expeditions samurai classes | 改 title/description |
| /guides/beginner-guide | 150 | 5 | 3.33% | 9.0 | 3.82% | 0.87 | opening story | — |
| /guides/coop-multiplayer-guide | 145 | 1 | 0.69% | 9.8 | 3.82% | 0.18 | what is cooperative samurai | 改 title/description |
| /guides/progression-skills-guide | 107 | 4 | 3.74% | 5.5 | 3.82% | 0.98 | how to expand samurai | — |

