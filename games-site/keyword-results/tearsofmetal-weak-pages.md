# Tears of Metal Wiki（tearsofmetalwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-04 → 2026-12-31（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **主判定表只用 GSC 的 CTR 口径**（批 1）；GA4 sessions / 参与率的联合判定见文末「GA4 落地页参与率」节（2027-01-01 起，批 2）——取不到 GA4 时不显示该节，MUST NOT 假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/character-unlock-guide | 1106 | 21 | 1.90% | 9.3 | 2.12% | 0.89 | tears of metal how to unlock characters | — |
| /guides/best-builds | 1092 | 24 | 2.20% | 9.4 | 2.12% | 1.03 | tears of metal best build | — |
| /guides/brienne-build-guide | 723 | 22 | 3.04% | 5.9 | 2.12% | 1.43 | tears of metal brienne build | — |
| /guides/ruadh-build-guide | 456 | 16 | 3.51% | 6.7 | 2.12% | 1.65 | tears of metal ruadh build | — |
| /guides/heroes-tier-list | 450 | 27 | 6.00% | 11.1 | 1.28% | 4.68 | tears of metal tier list | — |
| /guides/boss-guide | 447 | 4 | 0.89% | 7.8 | 2.12% | 0.42 | tears of metal bosses | 改 title/description |
| /guides/beginner-guide | 395 | 2 | 0.51% | 16.6 | 1.28% | 0.39 | tears of metal wiki | 改 title/description |
| /tier-list | 312 | 4 | 1.28% | 13.6 | 1.28% | 1.00 | tears of metal wiki | — |
| /guides/village-upgrade-guide | 248 | 4 | 1.61% | 8.6 | 2.12% | 0.76 | tears of metal wiki | — |
| /guides/multiplayer-connection-fix-guide | 244 | 5 | 2.05% | 6.8 | 2.12% | 0.97 | tears of metal crossplay | — |
| /guides/save-system-guide | 167 | 5 | 2.99% | 7.2 | 2.12% | 1.41 | how to save metal | — |

## GA4 落地页参与率（§4.2 批 2：词页不匹配，2027-01-01 加）

- 口径：GSC 弱页行 join GA4 topPages（pagePath，近 30 天）；sessions ≥ 20 且 engagementRate 比本站参与率中位数（46.8%）低 10 个百分点以上 → 判「词页不匹配」。
- 动作三选一：改首段直答 / 拆页（词跨两个意图）/ 补内容（词比页深）。sessions < 20 不服判定（样本不足）。
- 只 join 得到 GA4 topPages 里出现的页（每站 top 10 PV 页），不在 top 10 的弱页不显示。

| 落地页 | GSC CTR | GA4 sessions | GA4 参与率 | 差值 vs 中位数 | 判定 |
|---|---|---:|---:|---:|---|
| /guides/character-unlock-guide | 1.90% | 28 | 39.29% | -7.5pt | — |
| /guides/best-builds | 2.20% | 47 | 46.81% | 0.0pt | — |
| /guides/brienne-build-guide | 3.04% | 46 | 30.43% | -16.4pt | 词页不匹配：改首段直答 / 补内容 |
| /guides/ruadh-build-guide | 3.51% | 21 | 52.38% | 5.6pt | — |
| /guides/heroes-tier-list | 6.00% | 38 | 63.16% | 16.3pt | — |
| /guides/beginner-guide | 0.51% | 11 | 72.73% | 25.9pt | 样本不足 |
| /guides/village-upgrade-guide | 1.61% | 23 | 17.39% | -29.4pt | 词页不匹配：改首段直答 / 补内容 |

