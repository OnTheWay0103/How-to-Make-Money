# Mistfall Hunter Wiki（mistfallhunterwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-12 → 2026-12-09（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/economy-guide | 237 | 0 | 0.00% | 26.1 | 0.00% | — | what can i sell | — |
| /guides/sorcerer-build-guide | 219 | 1 | 0.46% | 25.9 | 0.00% | — | mistfall sorcerer build | — |
| /guides/weapons-guide | 212 | 0 | 0.00% | 25.7 | 0.00% | — | mistfall hunter weapons | — |
| /guides/shadowstrix-build-guide | 178 | 0 | 0.00% | 29.4 | 0.00% | — | shadowstrix build mistfall hunter | — |
| /guides/tier-list-guide | 170 | 0 | 0.00% | 36.5 | 0.00% | — | mistfall tier list | — |
| /guides/blackarrow-build-guide | 157 | 0 | 0.00% | 37.5 | 0.00% | — | best blackarrow build mistfall hunter | — |
| /guides/seer-guide | 149 | 0 | 0.00% | 26.8 | 0.00% | — | best seer | — |

