# Expeditions: Samurai Wiki（expeditionssamuraiwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-18 → 2026-12-15（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/best-builds-guide | 675 | 39 | 5.78% | 6.6 | 4.11% | 1.41 | best abilities | — |
| /guides/classes-guide | 583 | 28 | 4.80% | 7.6 | 4.11% | 1.17 | expeditions rome classes | — |
| /guides/romance-guide | 561 | 50 | 8.91% | 5.4 | 4.11% | 2.17 | expeditions samurai romance | — |
| / | 535 | 22 | 4.11% | 9.5 | 4.11% | 1.00 | expeditions samurai | — |
| /guides | 301 | 8 | 2.66% | 9.1 | 4.11% | 0.65 | expeditions samurai wiki | — |
| /guides/beginner-guide | 167 | 4 | 2.40% | 8.7 | 4.11% | 0.58 | opening story | — |
| /tier-list | 166 | 11 | 6.63% | 9.7 | 4.11% | 1.61 | expeditions samurai companions | — |
| /guides/mistakes-to-avoid-guide | 161 | 4 | 2.48% | 7.2 | 4.11% | 0.60 | expeditions samurai classes | — |
| /guides/walkthrough-act-one | 154 | 7 | 4.55% | 4.5 | 4.11% | 1.11 | does this matter | — |
| /guides/stealth-guide | 139 | 1 | 0.72% | 6.6 | 4.11% | 0.17 | — | 改 title/description |
| /guides/coop-multiplayer-guide | 132 | 2 | 1.52% | 10.0 | 4.11% | 0.37 | expedition 33 co op | 改 title/description |

