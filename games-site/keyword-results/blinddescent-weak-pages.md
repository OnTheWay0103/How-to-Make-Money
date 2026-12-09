# Blind Descent Wiki（blinddescentwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-11 → 2026-12-08（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| / | 669 | 37 | 5.53% | 7.8 | 3.56% | 1.55 | blind descent wiki | — |
| /guides/blind-descent-base-building-guide | 350 | 39 | 11.14% | 4.6 | 3.56% | 3.13 | blind descent crafting | — |
| /guides/blind-descent-platforms-system-requirements | 208 | 1 | 0.48% | 7.5 | 3.56% | 0.13 | blind descent steam deck | 改 title/description |
| /guides/blind-descent-coop-multiplayer-guide | 188 | 3 | 1.60% | 7.3 | 3.56% | 0.45 | blind descent crossplay | 改 title/description |

