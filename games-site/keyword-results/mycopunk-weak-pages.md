# Mycopunk Wiki（mycopunkwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-13 → 2026-12-10（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/missions-guide | 1670 | 15 | 0.90% | 6.4 | 0.95% | 0.94 | mycopunk ouroboros extract | — |
| /guides/builds-guide | 1557 | 39 | 2.50% | 7.7 | 0.95% | 2.62 | mycopunk builds | — |
| /guides/progression-guide | 1183 | 27 | 2.28% | 6.7 | 0.95% | 2.39 | mycopunk boundary incursion | — |
| /guides/coop-guide | 1152 | 11 | 0.95% | 7.1 | 0.95% | 1.00 | mycopunk crossplay | — |
| / | 887 | 6 | 0.68% | 9.4 | 0.95% | 0.71 | mycopunk wiki | — |
| /guides/characters-guide | 773 | 21 | 2.72% | 6.6 | 0.95% | 2.85 | mycopunk characters | — |
| /tier-list | 116 | 1 | 0.86% | 8.9 | 0.95% | 0.90 | mycopunk tier list | — |

