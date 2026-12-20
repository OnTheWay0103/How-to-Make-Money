# Mycopunk Wiki（mycopunkwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-22 → 2026-12-19（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/missions-guide | 2088 | 15 | 0.72% | 6.2 | 1.20% | 0.60 | mycopunk ouroboros extract | — |
| /guides/builds-guide | 1840 | 45 | 2.45% | 7.7 | 1.20% | 2.03 | mycopunk builds | — |
| /guides/coop-guide | 1581 | 15 | 0.95% | 6.9 | 1.20% | 0.79 | mycopunk crossplay | — |
| /guides/progression-guide | 1555 | 31 | 1.99% | 6.6 | 1.20% | 1.65 | mycopunk boundary incursion | — |
| /guides/characters-guide | 994 | 26 | 2.62% | 6.5 | 1.20% | 2.17 | mycopunk characters | — |
| / | 869 | 6 | 0.69% | 9.8 | 1.20% | 0.57 | mycopunk wiki | — |
| /guides | 682 | 4 | 0.59% | 11.0 | — | — | mycopunk upgrades | 样本不足 |
| /tier-list | 166 | 2 | 1.20% | 9.3 | 1.20% | 1.00 | mycopunk tier list | — |

