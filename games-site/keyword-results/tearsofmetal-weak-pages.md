# Tears of Metal Wiki（tearsofmetalwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-04 → 2026-12-31（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **主判定表只用 GSC 的 CTR 口径**（批 1）；GA4 sessions / 参与率的联合判定见文末「GA4 落地页参与率」节（2027-01-01 起，批 2）——取不到 GA4 时不显示该节，MUST NOT 假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/character-unlock-guide | 1065 | 21 | 1.97% | 9.3 | 2.56% | 0.77 | tears of metal how to unlock characters | — |
| /guides/best-builds | 1060 | 23 | 2.17% | 9.1 | 2.56% | 0.85 | tears of metal best build | — |
| /guides/brienne-build-guide | 736 | 23 | 3.13% | 5.6 | 2.56% | 1.22 | tears of metal brienne build | — |
| /guides/ruadh-build-guide | 455 | 15 | 3.30% | 6.8 | 2.56% | 1.29 | tears of metal ruadh | — |
| /guides/boss-guide | 424 | 3 | 0.71% | 8.1 | 2.56% | 0.28 | tears of metal bosses | 改 title/description |
| /guides/beginner-guide | 361 | 2 | 0.55% | 16.7 | — | — | tears of metal wiki | 样本不足 |
| /tier-list | 272 | 4 | 1.47% | 13.3 | — | — | tears of metal tier list | 样本不足 |
| /guides/village-upgrade-guide | 242 | 4 | 1.65% | 8.6 | 2.56% | 0.64 | tears of metal wiki | — |
| /guides/equipment-guide | 236 | 12 | 5.08% | 9.5 | 2.56% | 1.98 | tears of metal wiki | — |
| /guides/multiplayer-connection-fix-guide | 234 | 6 | 2.56% | 7.0 | 2.56% | 1.00 | tears of metal crossplay | — |
| /guides/save-system-guide | 150 | 4 | 2.67% | 7.0 | 2.56% | 1.04 | how to save metal | — |

## GA4 落地页参与率（§4.2 批 2：词页不匹配，2027-01-01 加）

- 口径：GSC 弱页行 join GA4 topPages（pagePath，近 30 天）；sessions ≥ 20 且 engagementRate 比本站参与率中位数（46.8%）低 10 个百分点以上 → 判「词页不匹配」。
- 动作三选一：改首段直答 / 拆页（词跨两个意图）/ 补内容（词比页深）。sessions < 20 不服判定（样本不足）。
- 只 join 得到 GA4 topPages 里出现的页（每站 top 10 PV 页），不在 top 10 的弱页不显示。

| 落地页 | GSC CTR | GA4 sessions | GA4 参与率 | 差值 vs 中位数 | 判定 |
|---|---|---:|---:|---:|---|
| /guides/character-unlock-guide | 1.97% | 28 | 39.29% | -7.5pt | — |
| /guides/best-builds | 2.17% | 47 | 46.81% | 0.0pt | — |
| /guides/brienne-build-guide | 3.13% | 46 | 30.43% | -16.4pt | 词页不匹配：改首段直答 / 补内容 |
| /guides/ruadh-build-guide | 3.30% | 21 | 52.38% | 5.6pt | — |
| /guides/beginner-guide | 0.55% | 11 | 72.73% | 25.9pt | 样本不足 |
| /guides/village-upgrade-guide | 1.65% | 24 | 16.67% | -30.1pt | 词页不匹配：改首段直答 / 补内容 |
| /guides/equipment-guide | 5.08% | 12 | 33.33% | -13.5pt | 样本不足 |

