# Expeditions: Samurai Wiki（expeditionssamuraiwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-20 → 2026-12-17（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/best-builds-guide | 728 | 43 | 5.91% | 6.5 | 3.94% | 1.50 | best abilities | — |
| /guides/classes-guide | 620 | 28 | 4.52% | 7.5 | 3.94% | 1.15 | expeditions rome classes | — |
| /guides/romance-guide | 598 | 52 | 8.70% | 5.6 | 3.94% | 2.21 | expeditions samurai romance | — |
| / | 533 | 21 | 3.94% | 9.5 | 3.94% | 1.00 | expeditions samurai | — |
| /guides | 329 | 10 | 3.04% | 8.8 | 3.94% | 0.77 | expeditions samurai wiki | — |
| /guides/beginner-guide | 181 | 5 | 2.76% | 8.6 | 3.94% | 0.70 | opening story | — |
| /tier-list | 174 | 12 | 6.90% | 9.6 | 3.94% | 1.75 | expeditions samurai companions | — |
| /guides/walkthrough-act-one | 173 | 8 | 4.62% | 4.5 | 3.94% | 1.17 | does this matter | — |
| /guides/mistakes-to-avoid-guide | 171 | 4 | 2.34% | 7.2 | 3.94% | 0.59 | expeditions samurai classes | — |
| /guides/coop-multiplayer-guide | 147 | 2 | 1.36% | 9.6 | 3.94% | 0.35 | expedition 33 co op | 改 title/description |
| /guides/stealth-guide | 144 | 1 | 0.69% | 6.5 | 3.94% | 0.18 | — | 改 title/description |

