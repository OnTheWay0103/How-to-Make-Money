# Grain Rot Wiki（grainrotwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-20 → 2026-12-17（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| / | 822 | 16 | 1.95% | 15.5 | 0.74% | 2.64 | grain rot | — |
| /guides/how-to-repair-weapons-guide | 718 | 11 | 1.53% | 6.2 | — | — | grain rot how to repair weapons | 样本不足 |
| /guides/game-mechanics-systems-guide | 678 | 2 | 0.29% | 15.1 | 0.74% | 0.40 | grain rot | 改 title/description |
| /guides/beginner-guide | 319 | 0 | 0.00% | 36.5 | — | — | grain rot | 样本不足 |
| /guides/all-enemies-guide | 263 | 6 | 2.28% | 11.4 | 0.74% | 3.09 | grain rot enemies | — |
| /guides | 189 | 1 | 0.53% | 6.5 | — | — | grain rot wiki | 样本不足 |
| /guides/multiplayer-matchmaking-guide | 177 | 3 | 1.69% | 13.1 | 0.74% | 2.30 | grain rot player limit | — |
| /guides/outpost-upgrade-guide | 166 | 1 | 0.60% | 12.0 | 0.74% | 0.82 | grain rot basement upgrade | — |
| /guides/solo-guide | 165 | 0 | 0.00% | 13.6 | 0.74% | 0.00 | grain rot guide | 改 title/description |
| /guides/crafting-resources-guide | 154 | 1 | 0.65% | 19.8 | 0.74% | 0.88 | grain rot guide | — |
| /guides/co-op-guide | 121 | 1 | 0.83% | 15.5 | 0.74% | 1.12 | grain rot coop | — |

