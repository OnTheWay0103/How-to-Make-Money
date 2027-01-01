# Warhammer Survivors Wiki（warhammersurvivorswiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-04 → 2026-12-31（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **主判定表只用 GSC 的 CTR 口径**（批 1）；GA4 sessions / 参与率的联合判定见文末「GA4 落地页参与率」节（2027-01-01 起，批 2）——取不到 GA4 时不显示该节，MUST NOT 假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/warhammer-survivors-unlock-guide | 776 | 8 | 1.03% | 8.3 | 1.46% | 0.71 | warhammer survivors wiki | — |
| /guides/warhammer-survivors-beginner-guide | 637 | 12 | 1.88% | 7.3 | 1.46% | 1.29 | warhammer survivors how to play | — |
| /guides/warhammer-survivors-stages-guide | 636 | 7 | 1.10% | 6.7 | 1.46% | 0.76 | warhammer survivors eavy metal | — |
| /guides/warhammer-survivors-followers-squad | 378 | 8 | 2.12% | 7.1 | 1.46% | 1.45 | warhammer survivors have 5 followers bugged | — |
| / | 334 | 3 | 0.90% | 9.5 | 1.46% | 0.62 | warhammer survivors wiki | — |
| /tier-list | 276 | 5 | 1.81% | 8.5 | 1.46% | 1.24 | warhammer survivors tier list | — |

## GA4 落地页参与率（§4.2 批 2：词页不匹配，2027-01-01 加）

- 口径：GSC 弱页行 join GA4 topPages（pagePath，近 30 天）；sessions ≥ 20 且 engagementRate 比本站参与率中位数（10.2%）低 10 个百分点以上 → 判「词页不匹配」。
- 动作三选一：改首段直答 / 拆页（词跨两个意图）/ 补内容（词比页深）。sessions < 20 不服判定（样本不足）。
- 只 join 得到 GA4 topPages 里出现的页（每站 top 10 PV 页），不在 top 10 的弱页不显示。

| 落地页 | GSC CTR | GA4 sessions | GA4 参与率 | 差值 vs 中位数 | 判定 |
|---|---|---:|---:|---:|---|
| /guides/warhammer-survivors-unlock-guide | 1.03% | 11 | 0.00% | -10.2pt | 样本不足 |
| /guides/warhammer-survivors-beginner-guide | 1.88% | 19 | 21.05% | 10.8pt | 样本不足 |
| /guides/warhammer-survivors-stages-guide | 1.10% | 13 | 46.15% | 35.9pt | 样本不足 |
| /guides/warhammer-survivors-followers-squad | 2.12% | 8 | 12.50% | 2.3pt | 样本不足 |
| / | 0.90% | 41 | 9.76% | -0.5pt | — |
| /tier-list | 1.81% | 28 | 10.71% | 0.5pt | — |

