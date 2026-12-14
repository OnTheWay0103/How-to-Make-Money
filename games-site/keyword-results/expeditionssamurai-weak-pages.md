# Expeditions: Samurai Wiki（expeditionssamuraiwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-16 → 2026-12-13（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/best-builds-guide | 618 | 36 | 5.83% | 6.7 | 4.58% | 1.27 | best abilities | — |
| /guides/classes-guide | 521 | 26 | 4.99% | 8.0 | 4.58% | 1.09 | expeditions rome classes | — |
| / | 504 | 21 | 4.17% | 9.7 | 4.58% | 0.91 | expeditions samurai | — |
| /guides/romance-guide | 485 | 44 | 9.07% | 5.4 | 4.58% | 1.98 | expeditions samurai romance | — |
| /guides | 288 | 7 | 2.43% | 9.2 | 4.58% | 0.53 | expeditions samurai wiki | — |
| /guides/beginner-guide | 158 | 4 | 2.53% | 8.9 | 4.58% | 0.55 | opening story | — |
| /tier-list | 149 | 8 | 5.37% | 9.9 | 4.58% | 1.17 | expeditions samurai companions | — |
| /guides/mistakes-to-avoid-guide | 147 | 4 | 2.72% | 7.4 | 4.58% | 0.59 | expeditions samurai classes | — |
| /guides/walkthrough-act-one | 133 | 7 | 5.26% | 4.5 | 4.58% | 1.15 | what is ikigai | — |
| /guides/stealth-guide | 129 | 1 | 0.78% | 6.8 | 4.58% | 0.17 | — | 改 title/description |

