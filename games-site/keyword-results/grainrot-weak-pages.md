# Grain Rot Wiki（grainrotwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-26 → 2026-12-23（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/how-to-repair-weapons-guide | 865 | 12 | 1.39% | 5.9 | — | — | grain rot how to repair weapons | 样本不足 |
| / | 814 | 14 | 1.72% | 15.3 | 0.92% | 1.86 | grain rot | — |
| /guides/game-mechanics-systems-guide | 722 | 4 | 0.55% | 14.5 | 0.92% | 0.60 | grain rot | — |
| /guides/beginner-guide | 307 | 0 | 0.00% | 37.0 | — | — | grain rot | 样本不足 |
| /guides/all-enemies-guide | 252 | 6 | 2.38% | 11.7 | 0.92% | 2.58 | grain rot enemies | — |
| /guides | 243 | 3 | 1.23% | 6.5 | — | — | grain rot wiki | 样本不足 |
| /guides/multiplayer-matchmaking-guide | 188 | 2 | 1.06% | 12.4 | 0.92% | 1.15 | grain rot how to invite friends | — |
| /guides/outpost-upgrade-guide | 181 | 2 | 1.10% | 11.4 | 0.92% | 1.20 | grain rot basement upgrade | — |
| /guides/solo-guide | 177 | 1 | 0.56% | 12.8 | 0.92% | 0.61 | grain rot guide | — |
| /guides/crafting-resources-guide | 162 | 1 | 0.62% | 18.9 | 0.92% | 0.67 | grain rot guide | — |
| /guides/co-op-guide | 128 | 1 | 0.78% | 16.8 | 0.92% | 0.85 | how many players is grain rot | — |

