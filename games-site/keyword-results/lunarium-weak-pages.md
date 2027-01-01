# Lunarium Wiki（lunariumwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-03 → 2026-12-30（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **主判定表只用 GSC 的 CTR 口径**（批 1）；GA4 sessions / 参与率的联合判定见文末「GA4 落地页参与率」节（2027-01-01 起，批 2）——取不到 GA4 时不显示该节，MUST NOT 假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| / | 925 | 7 | 0.76% | 9.8 | 2.06% | 0.37 | lunarium | 改 title/description |
| /guides/archipelago-walkthrough | 437 | 9 | 2.06% | 6.1 | 2.06% | 1.00 | lunarium walkthrough | — |
| /guides/skill-tree-guide | 380 | 10 | 2.63% | 7.9 | 2.06% | 1.28 | lunar academy | — |
| /guides/beginner-guide | 268 | 2 | 0.75% | 8.5 | 2.06% | 0.36 | lunarium | 改 title/description |
| /guides/equipment-guide | 266 | 6 | 2.26% | 7.4 | 2.06% | 1.10 | any outfits | — |
| /guides/faq | 232 | 0 | 0.00% | 12.7 | — | — | lunarium | 样本不足 |
| /guides/tier-list | 200 | 5 | 2.50% | 8.4 | 2.06% | 1.21 | lunarium mods | — |
| /guides/lune-guide | 123 | 0 | 0.00% | 7.8 | 2.06% | 0.00 | lunarium | 改 title/description |

## GA4 落地页参与率（§4.2 批 2：词页不匹配，2027-01-01 加）

- 口径：GSC 弱页行 join GA4 topPages（pagePath，近 30 天）；sessions ≥ 20 且 engagementRate 比本站参与率中位数（—）低 10 个百分点以上 → 判「词页不匹配」。
- 动作三选一：改首段直答 / 拆页（词跨两个意图）/ 补内容（词比页深）。sessions < 20 不服判定（样本不足）。
- 只 join 得到 GA4 topPages 里出现的页（每站 top 10 PV 页），不在 top 10 的弱页不显示。

| 落地页 | GSC CTR | GA4 sessions | GA4 参与率 | 差值 vs 中位数 | 判定 |
|---|---|---:|---:|---:|---|
| / | 0.76% | 12 | 58.33% | — | 样本不足 |
| /guides/archipelago-walkthrough | 2.06% | 9 | 44.44% | — | 样本不足 |
| /guides/skill-tree-guide | 2.63% | 18 | 61.11% | — | 样本不足 |
| /guides/beginner-guide | 0.75% | 3 | 66.67% | — | 样本不足 |
| /guides/equipment-guide | 2.26% | 9 | 44.44% | — | 样本不足 |
| /guides/tier-list | 2.50% | 6 | 83.33% | — | 样本不足 |

