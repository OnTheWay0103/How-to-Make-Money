# Mycopunk Wiki（mycopunkwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-26 → 2026-12-23（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/missions-guide | 2193 | 12 | 0.55% | 6.2 | 1.13% | 0.48 | mycopunk ouroboros extract | 改 title/description |
| /guides/builds-guide | 1798 | 43 | 2.39% | 7.7 | 1.13% | 2.11 | mycopunk builds | — |
| /guides/progression-guide | 1725 | 31 | 1.80% | 6.6 | 1.13% | 1.59 | mycopunk boundary incursion | — |
| /guides/coop-guide | 1686 | 16 | 0.95% | 6.8 | 1.13% | 0.84 | mycopunk crossplay | — |
| /guides/characters-guide | 1062 | 24 | 2.26% | 6.4 | 1.13% | 2.00 | mycopunk characters | — |
| / | 830 | 5 | 0.60% | 9.9 | 1.13% | 0.53 | mycopunk wiki | — |
| /guides | 686 | 5 | 0.73% | 11.1 | — | — | mycopunk upgrades | 样本不足 |
| /tier-list | 189 | 2 | 1.06% | 9.2 | 1.13% | 0.94 | mycopunk tier list | — |
| /guides/mycopunk-computer-codes | 166 | 2 | 1.20% | 7.6 | 1.13% | 1.06 | mycopunk computer code | — |

