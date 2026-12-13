# Grain Rot Wiki（grainrotwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-15 → 2026-12-12（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| / | 696 | 11 | 1.58% | 16.8 | 1.13% | 1.40 | grain rot | — |
| /guides/game-mechanics-systems-guide | 581 | 1 | 0.17% | 16.7 | 1.13% | 0.15 | grain rot | 改 title/description |
| /guides/how-to-repair-weapons-guide | 528 | 6 | 1.14% | 6.7 | — | — | grain rot how to repair weapons | 样本不足 |
| /guides/beginner-guide | 299 | 0 | 0.00% | 38.8 | — | — | grain rot | 样本不足 |
| /guides/elevator-modifiers-fuse-guide | 265 | 4 | 1.51% | 11.4 | 1.13% | 1.33 | grain rot elevator symbols | — |
| /guides/all-enemies-guide | 230 | 6 | 2.61% | 12.1 | 1.13% | 2.31 | grain rot enemies | — |
| /guides/multiplayer-matchmaking-guide | 165 | 1 | 0.61% | 13.7 | 1.13% | 0.54 | grain rot player limit | — |
| /guides/outpost-upgrade-guide | 147 | 2 | 1.36% | 12.5 | 1.13% | 1.20 | grain rot guide | — |
| /guides/solo-guide | 142 | 0 | 0.00% | 15.1 | 1.13% | 0.00 | grain rot guide | 改 title/description |
| /guides/crafting-resources-guide | 130 | 1 | 0.77% | 21.2 | — | — | grain rot guide | 样本不足 |
| /guides/co-op-guide | 111 | 1 | 0.90% | 16.3 | 1.13% | 0.80 | grain rot coop | — |

