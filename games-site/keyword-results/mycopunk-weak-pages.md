# Mycopunk Wiki（mycopunkwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-03 → 2026-12-30（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/missions-guide | 2447 | 12 | 0.49% | 6.1 | 1.01% | 0.48 | mycopunk ouroboros | 改 title/description |
| /guides/coop-guide | 1871 | 18 | 0.96% | 6.4 | 1.01% | 0.95 | mycopunk crossplay | — |
| /guides/builds-guide | 1816 | 37 | 2.04% | 7.9 | 1.01% | 2.01 | mycopunk builds | — |
| /guides/progression-guide | 1781 | 18 | 1.01% | 6.7 | 1.01% | 1.00 | mycopunk best way to level up | — |
| /guides/characters-guide | 1104 | 24 | 2.17% | 6.4 | 1.01% | 2.15 | mycopunk characters | — |
| /guides | 629 | 5 | 0.79% | 11.6 | — | — | mycopunk wiki | 样本不足 |
| /guides/mycopunk-computer-codes | 395 | 4 | 1.01% | 7.3 | 1.01% | 1.00 | mycopunk computer code | — |
| / | 346 | 3 | 0.87% | 12.4 | — | — | mycopunk wiki | 样本不足 |
| /tier-list | 235 | 3 | 1.28% | 9.7 | 1.01% | 1.26 | mycopunk tier list | — |

