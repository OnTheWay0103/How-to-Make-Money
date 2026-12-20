# Expeditions: Samurai Wiki（expeditionssamuraiwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-22 → 2026-12-19（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/best-builds-guide | 738 | 43 | 5.83% | 6.5 | 4.15% | 1.40 | best abilities | — |
| /guides/classes-guide | 625 | 28 | 4.48% | 7.5 | 4.15% | 1.08 | expeditions rome classes | — |
| /guides/romance-guide | 598 | 52 | 8.70% | 5.5 | 4.15% | 2.09 | expeditions samurai romance | — |
| / | 530 | 22 | 4.15% | 9.5 | 4.15% | 1.00 | expeditions samurai | — |
| /guides | 334 | 10 | 2.99% | 8.8 | 4.15% | 0.72 | expeditions samurai wiki | — |
| /guides/beginner-guide | 180 | 5 | 2.78% | 8.6 | 4.15% | 0.67 | opening story | — |
| /guides/walkthrough-act-one | 179 | 8 | 4.47% | 4.5 | 4.15% | 1.08 | does this matter | — |
| /tier-list | 176 | 12 | 6.82% | 9.5 | 4.15% | 1.64 | expeditions samurai companions | — |
| /guides/mistakes-to-avoid-guide | 174 | 4 | 2.30% | 7.1 | 4.15% | 0.55 | expeditions samurai classes | — |
| /guides/stealth-guide | 152 | 2 | 1.32% | 6.5 | 4.15% | 0.32 | — | 改 title/description |
| /guides/coop-multiplayer-guide | 147 | 2 | 1.36% | 9.4 | 4.15% | 0.33 | expedition 33 co op | 改 title/description |

