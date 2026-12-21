# Grain Rot Wiki（grainrotwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-23 → 2026-12-20（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| / | 807 | 14 | 1.73% | 15.5 | 0.71% | 2.45 | grain rot | — |
| /guides/how-to-repair-weapons-guide | 804 | 12 | 1.49% | 6.1 | — | — | grain rot how to repair weapons | 样本不足 |
| /guides/game-mechanics-systems-guide | 687 | 4 | 0.58% | 15.0 | 0.71% | 0.82 | grain rot | — |
| /guides/beginner-guide | 312 | 0 | 0.00% | 36.6 | — | — | grain rot | 样本不足 |
| /guides/all-enemies-guide | 258 | 7 | 2.71% | 11.7 | 0.71% | 3.83 | grain rot enemies | — |
| /guides | 218 | 1 | 0.46% | 6.5 | — | — | grain rot wiki | 样本不足 |
| /guides/multiplayer-matchmaking-guide | 175 | 2 | 1.14% | 12.9 | 0.71% | 1.61 | grain rot how to invite friends | — |
| /guides/outpost-upgrade-guide | 174 | 1 | 0.57% | 11.7 | 0.71% | 0.81 | grain rot basement upgrade | — |
| /guides/solo-guide | 167 | 0 | 0.00% | 13.2 | 0.71% | 0.00 | grain rot guide | 改 title/description |
| /guides/crafting-resources-guide | 157 | 1 | 0.64% | 19.4 | 0.71% | 0.90 | grain rot guide | — |
| /guides/co-op-guide | 128 | 1 | 0.78% | 16.9 | 0.71% | 1.10 | how many players is grain rot | — |

