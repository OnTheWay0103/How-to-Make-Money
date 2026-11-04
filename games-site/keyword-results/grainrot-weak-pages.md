# Grain Rot Wiki（grainrotwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-10-06 → 2026-11-02（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| / | 2312 | 24 | 1.04% | 8.2 | 1.26% | 0.82 | grain rot | — |
| /guides/outpost-upgrade-guide | 650 | 7 | 1.08% | 7.5 | 1.26% | 0.85 | grain rot upgrades | — |
| /guides/game-mechanics-systems-guide | 453 | 5 | 1.10% | 8.7 | 1.26% | 0.87 | grain rot | — |
| /guides/elevator-modifiers-fuse-guide | 337 | 4 | 1.19% | 7.4 | 1.26% | 0.94 | grain rot elevator symbol meaning | — |
| /guides/all-enemies-guide | 322 | 9 | 2.80% | 7.7 | 1.26% | 2.21 | grain rot enemies | — |
| /guides/solo-guide | 224 | 3 | 1.34% | 8.1 | 1.26% | 1.06 | grain rot solo | — |
| /guides/beginner-guide | 222 | 1 | 0.45% | 15.4 | — | — | grain rot | 样本不足 |
| /guides/weapons-tools-guide | 168 | 4 | 2.38% | 7.5 | 1.26% | 1.88 | grain rot constructs | — |
| /guides/how-to-repair-weapons-guide | 140 | 2 | 1.43% | 5.6 | 1.26% | 1.13 | grain rot repair items | — |
| /guides/crafting-resources-guide | 128 | 2 | 1.56% | 8.0 | 1.26% | 1.24 | grain rot furniture | — |
| /guides/multiplayer-matchmaking-guide | 127 | 1 | 0.79% | 7.3 | 1.26% | 0.62 | how many people can play grain rot | — |

