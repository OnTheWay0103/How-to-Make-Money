# Mycopunk Wiki（mycopunkwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-20 → 2026-12-17（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/missions-guide | 1972 | 17 | 0.86% | 6.3 | 1.29% | 0.67 | mycopunk incursion | — |
| /guides/builds-guide | 1798 | 46 | 2.56% | 7.7 | 1.29% | 1.98 | mycopunk builds | — |
| /guides/coop-guide | 1511 | 13 | 0.86% | 7.0 | 1.29% | 0.67 | mycopunk crossplay | — |
| /guides/progression-guide | 1431 | 30 | 2.10% | 6.6 | 1.29% | 1.62 | mycopunk boundary incursion | — |
| / | 946 | 6 | 0.63% | 9.7 | 1.29% | 0.49 | mycopunk wiki | 改 title/description |
| /guides/characters-guide | 923 | 22 | 2.38% | 6.7 | 1.29% | 1.85 | mycopunk characters | — |
| /tier-list | 155 | 2 | 1.29% | 9.1 | 1.29% | 1.00 | mycopunk tier list | — |

