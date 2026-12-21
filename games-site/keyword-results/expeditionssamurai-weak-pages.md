# Expeditions: Samurai Wiki（expeditionssamuraiwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-23 → 2026-12-20（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/best-builds-guide | 756 | 41 | 5.42% | 6.5 | 3.59% | 1.51 | best abilities | — |
| /guides/classes-guide | 619 | 27 | 4.36% | 7.4 | 3.59% | 1.22 | expeditions rome classes | — |
| /guides/romance-guide | 615 | 54 | 8.78% | 5.4 | 3.59% | 2.45 | expeditions samurai romance | — |
| / | 533 | 23 | 4.32% | 9.5 | 3.59% | 1.20 | expeditions samurai | — |
| /guides | 336 | 10 | 2.98% | 8.7 | 3.59% | 0.83 | expeditions samurai wiki | — |
| /guides/walkthrough-act-one | 195 | 7 | 3.59% | 4.3 | 3.59% | 1.00 | does this matter | — |
| /tier-list | 181 | 13 | 7.18% | 9.3 | 3.59% | 2.00 | expeditions samurai companions | — |
| /guides/beginner-guide | 174 | 5 | 2.87% | 8.7 | 3.59% | 0.80 | opening story | — |
| /guides/mistakes-to-avoid-guide | 170 | 3 | 1.76% | 7.1 | 3.59% | 0.49 | expeditions samurai classes | 改 title/description |
| /guides/stealth-guide | 152 | 2 | 1.32% | 6.4 | 3.59% | 0.37 | how to sneak expedition | 改 title/description |
| /guides/coop-multiplayer-guide | 151 | 3 | 1.99% | 9.5 | 3.59% | 0.55 | what is cooperative samurai | — |

