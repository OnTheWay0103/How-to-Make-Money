# Lunarium Wiki（lunariumwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-10-06 → 2026-11-02（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| / | 1732 | 15 | 0.87% | 7.9 | 1.54% | 0.56 | lunarium | — |
| /guides/skill-tree-guide | 459 | 13 | 2.83% | 5.6 | 1.54% | 1.84 | lunarium map | — |
| /guides/faq | 387 | 4 | 1.03% | 7.4 | 1.54% | 0.67 | lunarium | — |
| /guides/archipelago-walkthrough | 331 | 14 | 4.23% | 4.8 | 1.54% | 2.75 | lunarium walkthrough | — |
| /guides/equipment-guide | 241 | 21 | 8.71% | 4.6 | 1.54% | 5.67 | lunarium | — |
| /guides/beginner-guide | 186 | 1 | 0.54% | 6.0 | 1.54% | 0.35 | lunarium | 改 title/description |
| /guides/lune-guide | 171 | 1 | 0.58% | 7.2 | 1.54% | 0.38 | lunarium walkthrough | 改 title/description |
| /guides/tier-list | 147 | 3 | 2.04% | 4.7 | 1.54% | 1.33 | character designs | — |

