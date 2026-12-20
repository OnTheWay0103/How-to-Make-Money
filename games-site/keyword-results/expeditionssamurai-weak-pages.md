# Expeditions: Samurai Wiki（expeditionssamuraiwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-22 → 2026-12-19（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/best-builds-guide | 758 | 42 | 5.54% | 6.4 | 4.29% | 1.29 | best abilities | — |
| /guides/classes-guide | 625 | 27 | 4.32% | 7.4 | 4.29% | 1.01 | expeditions rome classes | — |
| /guides/romance-guide | 613 | 54 | 8.81% | 5.4 | 4.29% | 2.05 | expeditions samurai romance | — |
| / | 536 | 23 | 4.29% | 9.4 | 4.29% | 1.00 | expeditions samurai | — |
| /guides | 339 | 10 | 2.95% | 8.7 | 4.29% | 0.69 | expeditions samurai wiki | — |
| /guides/walkthrough-act-one | 185 | 8 | 4.32% | 4.3 | 4.29% | 1.01 | does this matter | — |
| /tier-list | 182 | 13 | 7.14% | 9.3 | 4.29% | 1.66 | expeditions samurai companions | — |
| /guides/mistakes-to-avoid-guide | 180 | 4 | 2.22% | 7.0 | 4.29% | 0.52 | expeditions samurai classes | — |
| /guides/beginner-guide | 179 | 5 | 2.79% | 8.6 | 4.29% | 0.65 | opening story | — |
| /guides/stealth-guide | 157 | 2 | 1.27% | 6.4 | 4.29% | 0.30 | — | 改 title/description |
| /guides/coop-multiplayer-guide | 150 | 3 | 2.00% | 9.4 | 4.29% | 0.47 | expedition 33 co op | 改 title/description |

