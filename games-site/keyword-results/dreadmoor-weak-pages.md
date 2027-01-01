# DREADMOOR Wiki（dreadmoorwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-04 → 2026-12-31（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **主判定表只用 GSC 的 CTR 口径**（批 1）；GA4 sessions / 参与率的联合判定见文末「GA4 落地页参与率」节（2027-01-01 起，批 2）——取不到 GA4 时不显示该节，MUST NOT 假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| / | 888 | 27 | 3.04% | 8.5 | 1.89% | 1.61 | dreadmoor wiki | — |
| /guides/beginner-guide | 543 | 8 | 1.47% | 7.1 | 1.89% | 0.78 | dreadmoor wiki | — |
| /guides/boat-upgrades-guide | 528 | 10 | 1.89% | 6.3 | 1.89% | 1.00 | dreadmoor upgrade tree | — |
| /guides/fish-species-guide | 503 | 7 | 1.39% | 6.5 | 1.89% | 0.73 | dreadmoor fish | — |
| /guides/early-access-roadmap | 210 | 17 | 8.10% | 6.8 | 1.89% | 4.27 | dreadmoor roadmap | — |

## GA4 落地页参与率（§4.2 批 2：词页不匹配，2027-01-01 加）

- 口径：GSC 弱页行 join GA4 topPages（pagePath，近 30 天）；sessions ≥ 20 且 engagementRate 比本站参与率中位数（—）低 10 个百分点以上 → 判「词页不匹配」。
- 动作三选一：改首段直答 / 拆页（词跨两个意图）/ 补内容（词比页深）。sessions < 20 不服判定（样本不足）。
- 只 join 得到 GA4 topPages 里出现的页（每站 top 10 PV 页），不在 top 10 的弱页不显示。

| 落地页 | GSC CTR | GA4 sessions | GA4 参与率 | 差值 vs 中位数 | 判定 |
|---|---|---:|---:|---:|---|
| / | 3.04% | 12 | 25.00% | — | 样本不足 |
| /guides/beginner-guide | 1.47% | 4 | 50.00% | — | 样本不足 |
| /guides/boat-upgrades-guide | 1.89% | 7 | 28.57% | — | 样本不足 |
| /guides/fish-species-guide | 1.39% | 4 | 25.00% | — | 样本不足 |
| /guides/early-access-roadmap | 8.10% | 7 | 42.86% | — | 样本不足 |

