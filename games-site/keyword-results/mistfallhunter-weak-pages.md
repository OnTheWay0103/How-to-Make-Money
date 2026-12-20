# Mistfall Hunter Wiki（mistfallhunterwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-22 → 2026-12-19（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/team-composition-guide | 298 | 1 | 0.34% | 11.7 | — | — | mistfall hunter duos | 样本不足 |
| /guides/economy-guide | 216 | 0 | 0.00% | 28.4 | 0.00% | — | mistfall hunter gold | — |
| /guides/sorcerer-build-guide | 202 | 1 | 0.50% | 28.8 | 0.00% | — | mistfall hunter best sorcerer build | — |
| /guides/weapons-guide | 201 | 0 | 0.00% | 27.1 | 0.00% | — | mistfall hunter best weapons | — |
| /guides/tier-list-guide | 195 | 0 | 0.00% | 35.7 | 0.00% | — | mistfall hunter best class | — |
| /guides/shadowstrix-build-guide | 178 | 0 | 0.00% | 30.3 | 0.00% | — | shadowstrix build mistfall hunter | — |
| /guides/blackarrow-build-guide | 153 | 0 | 0.00% | 39.4 | 0.00% | — | best blackarrow build mistfall hunter | — |
| /guides/multiplayer-guide | 145 | 0 | 0.00% | 16.5 | — | — | mistfall hunter coop | 样本不足 |
| /guides/seer-guide | 134 | 0 | 0.00% | 29.3 | 0.00% | — | — | — |

