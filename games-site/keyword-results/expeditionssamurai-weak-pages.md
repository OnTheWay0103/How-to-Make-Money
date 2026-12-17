# Expeditions: Samurai Wiki（expeditionssamuraiwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-19 → 2026-12-16（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/best-builds-guide | 701 | 40 | 5.71% | 6.6 | 3.95% | 1.45 | best abilities | — |
| /guides/classes-guide | 611 | 28 | 4.58% | 7.6 | 3.95% | 1.16 | expeditions rome classes | — |
| /guides/romance-guide | 572 | 52 | 9.09% | 5.4 | 3.95% | 2.30 | expeditions samurai romance | — |
| / | 532 | 21 | 3.95% | 9.5 | 3.95% | 1.00 | expeditions samurai | — |
| /guides | 311 | 10 | 3.22% | 8.9 | 3.95% | 0.81 | expeditions samurai wiki | — |
| /guides/beginner-guide | 177 | 4 | 2.26% | 8.7 | 3.95% | 0.57 | opening story | — |
| /tier-list | 172 | 11 | 6.40% | 9.6 | 3.95% | 1.62 | expeditions samurai companions | — |
| /guides/mistakes-to-avoid-guide | 166 | 4 | 2.41% | 7.2 | 3.95% | 0.61 | expeditions samurai classes | — |
| /guides/walkthrough-act-one | 163 | 7 | 4.29% | 4.5 | 3.95% | 1.09 | does this matter | — |
| /guides/stealth-guide | 143 | 1 | 0.70% | 6.5 | 3.95% | 0.18 | — | 改 title/description |
| /guides/coop-multiplayer-guide | 141 | 2 | 1.42% | 9.7 | 3.95% | 0.36 | expedition 33 co op | 改 title/description |

