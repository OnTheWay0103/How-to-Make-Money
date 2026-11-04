# ReStory Wiki（restorywiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-10-06 → 2026-11-02（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/walkthrough-guide | 1259 | 43 | 3.42% | 5.9 | 1.54% | 2.21 | restory story | — |
| /guides/repair-process-guide | 1201 | 21 | 1.75% | 5.2 | 1.54% | 1.13 | restory soldering iron | — |
| / | 471 | 5 | 1.06% | 7.4 | 1.54% | 0.69 | restory wiki | — |
| /guides/characters-guide | 374 | 18 | 4.81% | 5.2 | 1.54% | 3.12 | restory characters | — |
| /guides/game-length-guide | 368 | 2 | 0.54% | 6.0 | 1.54% | 0.35 | restory how long to beat | 改 title/description |
| /guides/cleaning-guide | 138 | 2 | 1.45% | 5.8 | 1.54% | 0.94 | restory how to clean shop | — |
| /guides/reprogramming-guide | 122 | 2 | 1.64% | 5.4 | 1.54% | 1.06 | hacking program restory | — |
| /faq | 118 | 1 | 0.85% | 6.5 | 1.54% | 0.55 | restory time limit | — |

