# Mycopunk Wiki（mycopunkwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-01 → 2026-12-28（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/missions-guide | 2339 | 14 | 0.60% | 6.0 | 1.19% | 0.50 | mycopunk ouroboros | — |
| /guides/coop-guide | 1833 | 17 | 0.93% | 6.5 | 1.19% | 0.78 | mycopunk crossplay | — |
| /guides/progression-guide | 1768 | 21 | 1.19% | 6.6 | 1.19% | 1.00 | mycopunk best way to level up | — |
| /guides/builds-guide | 1693 | 35 | 2.07% | 7.8 | 1.19% | 1.74 | mycopunk builds | — |
| /guides/characters-guide | 1102 | 24 | 2.18% | 6.4 | 1.19% | 1.83 | mycopunk characters | — |
| /guides | 661 | 6 | 0.91% | 11.2 | — | — | mycopunk wiki | 样本不足 |
| / | 427 | 3 | 0.70% | 11.6 | — | — | mycopunk wiki | 样本不足 |
| /guides/mycopunk-computer-codes | 393 | 4 | 1.02% | 7.3 | 1.19% | 0.86 | mycopunk computer code | — |
| /tier-list | 214 | 3 | 1.40% | 9.4 | 1.19% | 1.18 | mycopunk tier list | — |

