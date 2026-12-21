# Mycopunk Wiki（mycopunkwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-23 → 2026-12-20（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/missions-guide | 2269 | 14 | 0.62% | 6.2 | 1.35% | 0.46 | mycopunk ouroboros extract | 改 title/description |
| /guides/builds-guide | 1855 | 45 | 2.43% | 7.8 | 1.35% | 1.80 | mycopunk builds | — |
| /guides/progression-guide | 1709 | 32 | 1.87% | 6.6 | 1.35% | 1.39 | mycopunk boundary incursion | — |
| /guides/coop-guide | 1704 | 16 | 0.94% | 6.9 | 1.35% | 0.70 | mycopunk crossplay | — |
| /guides/characters-guide | 1056 | 24 | 2.27% | 6.4 | 1.35% | 1.69 | mycopunk characters | — |
| / | 873 | 5 | 0.57% | 9.9 | 1.35% | 0.43 | mycopunk wiki | 改 title/description |
| /guides | 698 | 4 | 0.57% | 11.1 | — | — | mycopunk upgrades | 样本不足 |
| /tier-list | 190 | 2 | 1.05% | 9.2 | 1.35% | 0.78 | mycopunk tier list | — |
| /guides/mycopunk-computer-codes | 122 | 2 | 1.64% | 7.4 | 1.35% | 1.22 | mycopunk 2fa code | — |

