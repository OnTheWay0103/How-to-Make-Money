# Mycopunk Wiki（mycopunkwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-27 → 2026-12-24（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/missions-guide | 2195 | 11 | 0.50% | 6.1 | 1.35% | 0.37 | mycopunk ouroboros | 改 title/description |
| /guides/builds-guide | 1789 | 38 | 2.12% | 7.7 | 1.35% | 1.57 | mycopunk builds | — |
| /guides/progression-guide | 1752 | 31 | 1.77% | 6.6 | 1.35% | 1.31 | mycopunk best way to level up | — |
| /guides/coop-guide | 1718 | 17 | 0.99% | 6.6 | 1.35% | 0.73 | mycopunk crossplay | — |
| /guides/characters-guide | 1082 | 25 | 2.31% | 6.4 | 1.35% | 1.71 | mycopunk characters | — |
| / | 785 | 5 | 0.64% | 9.9 | 1.35% | 0.47 | mycopunk wiki | 改 title/description |
| /guides | 672 | 5 | 0.74% | 11.0 | — | — | mycopunk upgrades | 样本不足 |
| /guides/mycopunk-computer-codes | 256 | 3 | 1.17% | 7.5 | 1.35% | 0.87 | mycopunk computer code | — |
| /tier-list | 196 | 3 | 1.53% | 9.2 | 1.35% | 1.13 | mycopunk tier list | — |

