# Mycopunk Wiki（mycopunkwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-10 → 2026-12-07（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/missions-guide | 1426 | 12 | 0.84% | 6.6 | 1.57% | 0.53 | mycopunk ouroboros extract | — |
| /guides/builds-guide | 1378 | 37 | 2.69% | 7.5 | 1.57% | 1.71 | mycopunk builds | — |
| /guides/coop-guide | 1003 | 9 | 0.90% | 7.2 | 1.57% | 0.57 | mycopunk crossplay | — |
| /guides/progression-guide | 978 | 22 | 2.25% | 6.9 | 1.57% | 1.43 | mycopunk boundary incursion | — |
| / | 854 | 5 | 0.59% | 9.4 | 1.57% | 0.37 | mycopunk wiki | 改 title/description |
| /guides/characters-guide | 659 | 19 | 2.88% | 6.7 | 1.57% | 1.83 | mycopunk characters | — |

