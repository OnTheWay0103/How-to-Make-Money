# Lunarium Wiki（lunariumwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-28 → 2026-12-25（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| / | 1080 | 7 | 0.65% | 9.6 | 1.94% | 0.33 | lunarium | 改 title/description |
| /guides/archipelago-walkthrough | 497 | 14 | 2.82% | 5.9 | 1.94% | 1.45 | lunarium walkthrough | — |
| /guides/skill-tree-guide | 403 | 11 | 2.73% | 8.7 | 1.94% | 1.41 | lunar academy | — |
| /guides/beginner-guide | 275 | 3 | 1.09% | 9.3 | 1.94% | 0.56 | lunarium | — |
| /guides/equipment-guide | 257 | 6 | 2.33% | 8.1 | 1.94% | 1.20 | any outfits | — |
| /guides/faq | 243 | 0 | 0.00% | 13.4 | — | — | lunarium | 样本不足 |
| /guides/tier-list | 206 | 4 | 1.94% | 8.1 | 1.94% | 1.00 | lunarium mods | — |
| /guides/lune-guide | 117 | 0 | 0.00% | 8.8 | 1.94% | 0.00 | lunarium | 改 title/description |

