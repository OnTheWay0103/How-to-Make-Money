# Expeditions: Samurai Wiki（expeditionssamuraiwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-30 → 2026-12-27（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/best-builds-guide | 672 | 30 | 4.46% | 6.6 | 3.28% | 1.36 | bows | — |
| /guides/romance-guide | 547 | 40 | 7.31% | 5.4 | 3.28% | 2.23 | expeditions samurai romance | — |
| /guides/classes-guide | 530 | 20 | 3.77% | 7.3 | 3.28% | 1.15 | expeditions samurai classes | — |
| / | 408 | 21 | 5.15% | 9.1 | 3.28% | 1.57 | expeditions samurai | — |
| /guides | 334 | 8 | 2.40% | 8.5 | 3.28% | 0.73 | expeditions samurai wiki | — |
| /guides/walkthrough-act-one | 246 | 9 | 3.66% | 4.3 | 3.28% | 1.12 | does this matter | — |
| /guides/stealth-guide | 171 | 2 | 1.17% | 6.4 | 3.28% | 0.36 | how to sneak expedition | 改 title/description |
| /tier-list | 163 | 8 | 4.91% | 9.4 | 3.28% | 1.50 | expeditions samurai companions | — |
| /guides/mistakes-to-avoid-guide | 160 | 2 | 1.25% | 7.4 | 3.28% | 0.38 | expeditions samurai classes | 改 title/description |
| /guides/coop-multiplayer-guide | 143 | 1 | 0.70% | 9.5 | 3.28% | 0.21 | what is cooperative samurai | 改 title/description |
| /guides/beginner-guide | 131 | 4 | 3.05% | 9.2 | 3.28% | 0.93 | opening story | — |
| /guides/progression-skills-guide | 122 | 4 | 3.28% | 5.3 | 3.28% | 1.00 | how to expand samurai | — |
| /guides/tips-and-tricks | 111 | 1 | 0.90% | 9.2 | 3.28% | 0.27 | how to expedite samurai | 改 title/description |

