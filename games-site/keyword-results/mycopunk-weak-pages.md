# Mycopunk Wiki（mycopunkwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-03 → 2026-12-30（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **主判定表只用 GSC 的 CTR 口径**（批 1）；GA4 sessions / 参与率的联合判定见文末「GA4 落地页参与率」节（2027-01-01 起，批 2）——取不到 GA4 时不显示该节，MUST NOT 假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/missions-guide | 2447 | 12 | 0.49% | 6.1 | 1.01% | 0.48 | mycopunk ouroboros | 改 title/description |
| /guides/coop-guide | 1871 | 18 | 0.96% | 6.4 | 1.01% | 0.95 | mycopunk crossplay | — |
| /guides/builds-guide | 1816 | 37 | 2.04% | 7.9 | 1.01% | 2.01 | mycopunk builds | — |
| /guides/progression-guide | 1781 | 18 | 1.01% | 6.7 | 1.01% | 1.00 | mycopunk best way to level up | — |
| /guides/characters-guide | 1104 | 24 | 2.17% | 6.4 | 1.01% | 2.15 | mycopunk characters | — |
| /guides | 629 | 5 | 0.79% | 11.6 | — | — | mycopunk wiki | 样本不足 |
| /guides/mycopunk-computer-codes | 395 | 4 | 1.01% | 7.3 | 1.01% | 1.00 | mycopunk computer code | — |
| / | 346 | 3 | 0.87% | 12.4 | — | — | mycopunk wiki | 样本不足 |
| /tier-list | 235 | 3 | 1.28% | 9.7 | 1.01% | 1.26 | mycopunk tier list | — |

## GA4 落地页参与率（§4.2 批 2：词页不匹配，2027-01-01 加）

- 口径：GSC 弱页行 join GA4 topPages（pagePath，近 30 天）；sessions ≥ 20 且 engagementRate 比本站参与率中位数（30.6%）低 10 个百分点以上 → 判「词页不匹配」。
- 动作三选一：改首段直答 / 拆页（词跨两个意图）/ 补内容（词比页深）。sessions < 20 不服判定（样本不足）。
- 只 join 得到 GA4 topPages 里出现的页（每站 top 10 PV 页），不在 top 10 的弱页不显示。

| 落地页 | GSC CTR | GA4 sessions | GA4 参与率 | 差值 vs 中位数 | 判定 |
|---|---|---:|---:|---:|---|
| /guides/missions-guide | 0.49% | 14 | 28.57% | -2.0pt | 样本不足 |
| /guides/coop-guide | 0.96% | 16 | 62.50% | 31.9pt | 样本不足 |
| /guides/builds-guide | 2.04% | 36 | 30.56% | 0.0pt | — |
| /guides/progression-guide | 1.01% | 29 | 27.59% | -3.0pt | — |
| /guides/characters-guide | 2.17% | 25 | 48.00% | 17.4pt | — |
| /guides | 0.79% | 2 | 50.00% | 19.4pt | 样本不足 |
| /guides/mycopunk-computer-codes | 1.01% | 5 | 0.00% | -30.6pt | 样本不足 |
| / | 0.87% | 11 | 27.27% | -3.3pt | 样本不足 |
| /tier-list | 1.28% | 2 | 100.00% | 69.4pt | 样本不足 |

