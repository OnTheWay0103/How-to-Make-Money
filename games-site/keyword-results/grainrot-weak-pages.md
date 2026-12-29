# Grain Rot Wiki（grainrotwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-01 → 2026-12-28（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/how-to-repair-weapons-guide | 1007 | 10 | 0.99% | 5.9 | 1.05% | 0.95 | grain rot how to repair weapons | — |
| / | 824 | 18 | 2.18% | 14.8 | 1.01% | 2.16 | grain rot | — |
| /guides/game-mechanics-systems-guide | 752 | 5 | 0.66% | 13.9 | 1.01% | 0.66 | grain rot | — |
| /guides/elevator-modifiers-fuse-guide | 404 | 17 | 4.21% | 10.0 | 1.05% | 4.03 | grain rot elevator symbols | — |
| /guides/beginner-guide | 291 | 0 | 0.00% | 37.0 | — | — | grain rot | 样本不足 |
| /guides | 287 | 3 | 1.05% | 6.8 | 1.05% | 1.00 | grain rot wiki | — |
| /guides/all-enemies-guide | 255 | 5 | 1.96% | 11.9 | 1.01% | 1.94 | grain rot enemies | — |
| /guides/crafting-resources-guide | 166 | 1 | 0.60% | 17.2 | 1.01% | 0.60 | grain rot guide | — |
| /guides/solo-guide | 162 | 2 | 1.23% | 12.0 | 1.01% | 1.22 | grain rot solo | — |
| /guides/co-op-guide | 127 | 1 | 0.79% | 16.9 | 1.01% | 0.78 | how many players is grain rot | — |

