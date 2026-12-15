# Grain Rot Wiki（grainrotwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-17 → 2026-12-14（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| / | 740 | 11 | 1.49% | 16.2 | 0.69% | 2.16 | grain rot | — |
| /guides/how-to-repair-weapons-guide | 640 | 8 | 1.25% | 6.4 | — | — | grain rot how to repair weapons | 样本不足 |
| /guides/game-mechanics-systems-guide | 607 | 1 | 0.16% | 16.1 | 0.69% | 0.24 | grain rot | 改 title/description |
| /guides/beginner-guide | 307 | 0 | 0.00% | 37.6 | — | — | grain rot | 样本不足 |
| /guides/all-enemies-guide | 234 | 6 | 2.56% | 12.1 | 0.69% | 3.72 | grain rot enemies | — |
| /guides/multiplayer-matchmaking-guide | 171 | 1 | 0.58% | 13.4 | 0.69% | 0.85 | grain rot player limit | — |
| /guides/solo-guide | 149 | 0 | 0.00% | 14.2 | 0.69% | 0.00 | grain rot solo | 改 title/description |
| /guides/crafting-resources-guide | 145 | 1 | 0.69% | 19.7 | 0.69% | 1.00 | grain rot guide | — |
| /guides/outpost-upgrade-guide | 145 | 1 | 0.69% | 12.7 | 0.69% | 1.00 | grain rot basement upgrade | — |
| /guides | 124 | 1 | 0.81% | 6.3 | — | — | grain rot wiki | 样本不足 |
| /guides/co-op-guide | 113 | 1 | 0.88% | 16.1 | 0.69% | 1.28 | grain rot coop | — |

