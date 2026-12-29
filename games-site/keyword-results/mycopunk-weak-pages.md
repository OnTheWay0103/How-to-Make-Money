# Mycopunk Wiki（mycopunkwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-01 → 2026-12-28（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/missions-guide | 2254 | 12 | 0.53% | 6.0 | 1.21% | 0.44 | mycopunk ouroboros | 改 title/description |
| /guides/coop-guide | 1779 | 18 | 1.01% | 6.5 | 1.21% | 0.83 | mycopunk crossplay | — |
| /guides/progression-guide | 1730 | 21 | 1.21% | 6.6 | 1.21% | 1.00 | mycopunk best way to level up | — |
| /guides/builds-guide | 1718 | 36 | 2.10% | 7.7 | 1.21% | 1.73 | mycopunk builds | — |
| /guides/characters-guide | 1080 | 24 | 2.22% | 6.3 | 1.21% | 1.83 | mycopunk characters | — |
| /guides | 668 | 5 | 0.75% | 11.1 | — | — | mycopunk wiki | 样本不足 |
| / | 494 | 4 | 0.81% | 11.1 | — | — | mycopunk wiki | 样本不足 |
| /guides/mycopunk-computer-codes | 391 | 4 | 1.02% | 7.3 | 1.21% | 0.84 | mycopunk computer code | — |
| /tier-list | 208 | 3 | 1.44% | 9.3 | 1.21% | 1.19 | mycopunk tier list | — |

