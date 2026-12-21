# Lunarium Wiki（lunariumwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-23 → 2026-12-20（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| / | 1299 | 9 | 0.69% | 9.6 | 2.03% | 0.34 | lunarium | 改 title/description |
| /guides/archipelago-walkthrough | 540 | 18 | 3.33% | 6.0 | 2.03% | 1.64 | lunarium walkthrough | — |
| /guides/skill-tree-guide | 402 | 9 | 2.24% | 8.7 | 2.03% | 1.10 | lunarium map | — |
| /guides/equipment-guide | 277 | 6 | 2.17% | 8.1 | 2.03% | 1.07 | any outfits | — |
| /guides/faq | 256 | 0 | 0.00% | 14.7 | — | — | lunarium | 样本不足 |
| /guides/tier-list | 211 | 4 | 1.90% | 8.4 | 2.03% | 0.93 | lunarium mods | — |
| /guides/lune-guide | 122 | 0 | 0.00% | 9.4 | 2.03% | 0.00 | lunarium | 改 title/description |

