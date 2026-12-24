# Mycopunk Wiki（mycopunkwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-26 → 2026-12-23（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/missions-guide | 2155 | 11 | 0.51% | 6.1 | 1.50% | 0.34 | mycopunk ouroboros | 改 title/description |
| /guides/builds-guide | 1802 | 41 | 2.28% | 7.7 | 1.50% | 1.52 | mycopunk builds | — |
| /guides/progression-guide | 1710 | 30 | 1.75% | 6.6 | 1.50% | 1.17 | mycopunk best way to level up | — |
| /guides/coop-guide | 1692 | 17 | 1.00% | 6.7 | 1.50% | 0.67 | mycopunk crossplay | — |
| /guides/characters-guide | 1065 | 25 | 2.35% | 6.4 | 1.50% | 1.57 | mycopunk characters | — |
| / | 809 | 5 | 0.62% | 9.9 | 1.50% | 0.41 | mycopunk wiki | 改 title/description |
| /guides | 680 | 5 | 0.74% | 11.0 | — | — | mycopunk upgrades | 样本不足 |
| /guides/mycopunk-computer-codes | 210 | 3 | 1.43% | 7.6 | 1.50% | 0.95 | mycopunk 2fa code | — |
| /tier-list | 191 | 3 | 1.57% | 9.1 | 1.50% | 1.05 | mycopunk tier list | — |

