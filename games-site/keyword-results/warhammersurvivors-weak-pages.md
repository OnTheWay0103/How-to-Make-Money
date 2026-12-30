# Warhammer Survivors Wiki（warhammersurvivorswiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-02 → 2026-12-29（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/warhammer-survivors-unlock-guide | 876 | 8 | 0.91% | 8.3 | 1.19% | 0.77 | warhammer survivors wiki | — |
| /guides/warhammer-survivors-beginner-guide | 814 | 13 | 1.60% | 7.1 | 1.19% | 1.35 | warhammer survivors how to play | — |
| /guides/warhammer-survivors-stages-guide | 590 | 7 | 1.19% | 6.7 | 1.19% | 1.00 | warhammer survivors eavy metal | — |
| /guides/warhammer-survivors-followers-squad | 441 | 8 | 1.81% | 7.1 | 1.19% | 1.53 | warhammer survivors 5 followers not working | — |
| /tier-list | 341 | 7 | 2.05% | 8.4 | 1.19% | 1.73 | warhammer survivors tier list | — |
| / | 341 | 3 | 0.88% | 9.6 | 1.19% | 0.74 | warhammer survivors wiki | — |
| /guides/warhammer-survivors-demo | 100 | 0 | 0.00% | 6.9 | 1.19% | 0.00 | warhammer survivors demo | 改 title/description |

