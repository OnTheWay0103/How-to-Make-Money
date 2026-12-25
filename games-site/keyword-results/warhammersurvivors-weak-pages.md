# Warhammer Survivors Wiki（warhammersurvivorswiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-27 → 2026-12-24（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/warhammer-survivors-beginner-guide | 1384 | 18 | 1.30% | 7.0 | 1.43% | 0.91 | warhammer survivors walkthrough | — |
| /guides/warhammer-survivors-unlock-guide | 1255 | 10 | 0.80% | 8.2 | 1.43% | 0.56 | warhammer survivors mephiston not unlocking | — |
| /guides/warhammer-survivors-followers-squad | 634 | 13 | 2.05% | 7.0 | 1.43% | 1.43 | warhammer survivors 5 followers not working | — |
| /tier-list | 490 | 13 | 2.65% | 8.0 | 1.43% | 1.85 | warhammer survivors tier list | — |
| /guides/warhammer-survivors-stages-guide | 467 | 6 | 1.28% | 6.5 | 1.43% | 0.90 | warhammer survivors maps | — |
| / | 349 | 5 | 1.43% | 9.6 | 1.43% | 1.00 | warhammer survivors wiki | — |
| /guides/warhammer-survivors-release-date-platforms | 161 | 0 | 0.00% | 11.5 | — | — | warhammer survivors release date | 样本不足 |
| /guides/warhammer-survivors-demo | 130 | 3 | 2.31% | 6.4 | 1.43% | 1.61 | warhammer survivors demo | — |

