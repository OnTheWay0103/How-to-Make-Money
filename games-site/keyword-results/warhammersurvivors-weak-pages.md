# Warhammer Survivors Wiki（warhammersurvivorswiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-03 → 2026-12-30（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/warhammer-survivors-unlock-guide | 776 | 8 | 1.03% | 8.3 | 1.46% | 0.71 | warhammer survivors wiki | — |
| /guides/warhammer-survivors-beginner-guide | 637 | 12 | 1.88% | 7.3 | 1.46% | 1.29 | warhammer survivors how to play | — |
| /guides/warhammer-survivors-stages-guide | 636 | 7 | 1.10% | 6.7 | 1.46% | 0.76 | warhammer survivors eavy metal | — |
| /guides/warhammer-survivors-followers-squad | 378 | 8 | 2.12% | 7.1 | 1.46% | 1.45 | warhammer survivors have 5 followers bugged | — |
| / | 334 | 3 | 0.90% | 9.5 | 1.46% | 0.62 | warhammer survivors wiki | — |
| /tier-list | 276 | 5 | 1.81% | 8.5 | 1.46% | 1.24 | warhammer survivors tier list | — |

