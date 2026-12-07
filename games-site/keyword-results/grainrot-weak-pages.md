# Grain Rot Wiki（grainrotwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-09 → 2026-12-06（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| / | 555 | 13 | 2.34% | 11.0 | — | — | grain rot | 样本不足 |
| /guides/how-to-repair-weapons-guide | 426 | 7 | 1.64% | 5.6 | 1.64% | 1.00 | grain rot how to repair weapons | — |
| /guides/elevator-modifiers-fuse-guide | 301 | 6 | 1.99% | 8.1 | 1.64% | 1.21 | grain rot elevator symbol meaning | — |
| /guides/all-enemies-guide | 203 | 8 | 3.94% | 8.6 | 1.64% | 2.40 | grain rot enemies | — |
| /guides/beginner-guide | 165 | 1 | 0.61% | 25.2 | — | — | grain rot | 样本不足 |
| /guides/multiplayer-matchmaking-guide | 163 | 2 | 1.23% | 8.4 | 1.64% | 0.75 | grain rot player limit | — |
| /guides/outpost-upgrade-guide | 147 | 2 | 1.36% | 9.7 | 1.64% | 0.83 | upgrade outpost | — |
| /guides/solo-guide | 133 | 0 | 0.00% | 13.3 | — | — | grain rot solo | 样本不足 |

