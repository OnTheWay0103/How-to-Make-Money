# Warhammer Survivors Wiki（warhammersurvivorswiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-10 → 2026-12-07（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/warhammer-survivors-beginner-guide | 2032 | 26 | 1.28% | 7.7 | 1.46% | 0.88 | warhammer survivors walkthrough | — |
| /guides/warhammer-survivors-unlock-guide | 1611 | 11 | 0.68% | 8.7 | 1.46% | 0.47 | warhammer survivors gold farm | 改 title/description |
| /guides/warhammer-survivors-followers-squad | 915 | 15 | 1.64% | 7.8 | 1.46% | 1.12 | warhammer survivors 5 followers not working | — |
| /tier-list | 611 | 21 | 3.44% | 8.2 | 1.46% | 2.36 | warhammer survivors tier list | — |
| /guides/warhammer-survivors-release-date-platforms | 197 | 0 | 0.00% | 9.6 | 1.46% | 0.00 | warhammer survivors release date | 改 title/description |
| /guides/warhammer-survivors-demo | 111 | 5 | 4.50% | 6.6 | 1.46% | 3.09 | warhammer survivors demo | — |

