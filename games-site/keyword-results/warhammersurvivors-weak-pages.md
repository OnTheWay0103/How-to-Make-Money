# Warhammer Survivors Wiki（warhammersurvivorswiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-19 → 2026-12-16（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/warhammer-survivors-beginner-guide | 2025 | 29 | 1.43% | 7.5 | 2.05% | 0.70 | warhammer survivors walkthrough | — |
| /guides/warhammer-survivors-unlock-guide | 1843 | 14 | 0.76% | 8.5 | 2.05% | 0.37 | warhammer survivors gold farm | 改 title/description |
| /guides/warhammer-survivors-followers-squad | 961 | 16 | 1.66% | 7.7 | 2.05% | 0.81 | warhammer survivors 5 followers not working | — |
| /tier-list | 693 | 24 | 3.46% | 8.3 | 2.05% | 1.69 | warhammer survivors tier list | — |
| /guides/warhammer-survivors-stages-guide | 206 | 5 | 2.43% | 5.5 | 2.05% | 1.19 | warhammer survivors 40k levels | — |
| /guides/warhammer-survivors-demo | 157 | 5 | 3.18% | 6.7 | 2.05% | 1.56 | warhammer survivors demo | — |

