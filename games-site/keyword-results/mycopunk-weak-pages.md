# Mycopunk Wiki（mycopunkwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-23 → 2026-12-20（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/missions-guide | 2149 | 14 | 0.65% | 6.2 | 1.10% | 0.59 | mycopunk ouroboros extract | — |
| /guides/builds-guide | 1816 | 43 | 2.37% | 7.8 | 1.10% | 2.15 | mycopunk builds | — |
| /guides/progression-guide | 1629 | 32 | 1.96% | 6.6 | 1.10% | 1.79 | mycopunk boundary incursion | — |
| /guides/coop-guide | 1624 | 15 | 0.92% | 6.9 | 1.10% | 0.84 | mycopunk crossplay | — |
| /guides/characters-guide | 1008 | 24 | 2.38% | 6.4 | 1.10% | 2.17 | mycopunk characters | — |
| / | 859 | 5 | 0.58% | 9.9 | 1.10% | 0.53 | mycopunk wiki | — |
| /guides | 683 | 4 | 0.59% | 11.1 | — | — | mycopunk upgrades | 样本不足 |
| /tier-list | 182 | 2 | 1.10% | 9.3 | 1.10% | 1.00 | mycopunk tier list | — |

