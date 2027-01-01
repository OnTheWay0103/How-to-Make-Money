# The Mound Wiki（themoundwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-03 → 2026-12-30（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **主判定表只用 GSC 的 CTR 口径**（批 1）；GA4 sessions / 参与率的联合判定见文末「GA4 落地页参与率」节（2027-01-01 起，批 2）——取不到 GA4 时不显示该节，MUST NOT 假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/beginner-guide | 5878 | 14 | 0.24% | 6.3 | 0.90% | 0.26 | the mound tips and tricks | 改 title/description |
| /guides/enemy-bestiary | 3477 | 119 | 3.42% | 5.4 | 0.90% | 3.80 | the mound creatures | — |
| /guides/coop-strategy-guide | 2587 | 7 | 0.27% | 6.2 | 0.90% | 0.30 | the mound omen of cthulhu local co op | 改 title/description |
| /guides/weapons-guide | 2212 | 27 | 1.22% | 5.7 | 0.90% | 1.35 | the mound omen of cthulhu weapons | — |
| /guides/maps-locations-guide | 2200 | 49 | 2.23% | 6.9 | 0.90% | 2.47 | the mound omen of cthulhu map | — |
| /guides/money-guide | 2135 | 6 | 0.28% | 6.3 | 0.90% | 0.31 | how to shop mound | 改 title/description |
| /guides/ending-guide | 1954 | 15 | 0.77% | 4.7 | 0.90% | 0.85 | the mound ending | — |
| /guides/solo-guide | 1546 | 9 | 0.58% | 5.4 | 0.90% | 0.65 | can you play the mound omen of cthulhu solo | — |
| / | 1469 | 23 | 1.57% | 9.1 | 0.90% | 1.74 | the mound | — |
| /guides | 1420 | 15 | 1.06% | 7.9 | 0.90% | 1.17 | the mound trophy guide | — |
| /guides/characters-classes | 1367 | 37 | 2.71% | 5.2 | 0.90% | 3.00 | the mound characters | — |
| /guides/progression-system-guide | 1311 | 16 | 1.22% | 5.4 | 0.90% | 1.35 | how to upgrade mound | — |
| /guides/contracts-guide | 1242 | 15 | 1.21% | 6.2 | 0.90% | 1.34 | the mound portal mission | — |
| /guides/combat-survival-guide | 1134 | 7 | 0.62% | 6.5 | 0.90% | 0.68 | how to punish mound | — |
| /guides/controls-settings-guide | 800 | 7 | 0.88% | 5.1 | 0.90% | 0.97 | how to preset mound | — |
| /guides/walkthrough-guide | 779 | 4 | 0.51% | 5.7 | 0.90% | 0.57 | how to beat mound | — |
| /guides/stealth-guide | 762 | 5 | 0.66% | 6.5 | 0.90% | 0.73 | what is sneaky mound | — |
| /guides/sanity-guide | 727 | 5 | 0.69% | 7.3 | 0.90% | 0.76 | how to dive sanity | — |
| /guides/patron-saints-guide | 673 | 11 | 1.63% | 5.2 | 0.90% | 1.81 | the mound patron saint | — |
| /guides/extraction-guide | 647 | 6 | 0.93% | 5.9 | 0.90% | 1.03 | how to fetch mound | — |
| /faq | 507 | 0 | 0.00% | 9.3 | 0.90% | 0.00 | the mound | 改 title/description |
| /guides/motion-sickness-camera-fix-guide | 501 | 4 | 0.80% | 6.1 | 0.90% | 0.89 | nauseating mound | — |
| /guides/nightmare-mode | 457 | 0 | 0.00% | 7.0 | 0.90% | 0.00 | difficult mound | 改 title/description |
| /guides/trophy-achievement-guide | 419 | 13 | 3.10% | 6.5 | 0.90% | 3.44 | the mound trophy guide | — |
| /guides/boss-weakness-drops-chart | 332 | 4 | 1.20% | 8.4 | 0.90% | 1.34 | evil mound | — |
| /tier-list | 294 | 3 | 1.02% | 7.0 | 0.90% | 1.13 | the mound wiki | — |

## GA4 落地页参与率（§4.2 批 2：词页不匹配，2027-01-01 加）

- 口径：GSC 弱页行 join GA4 topPages（pagePath，近 30 天）；sessions ≥ 20 且 engagementRate 比本站参与率中位数（38.1%）低 10 个百分点以上 → 判「词页不匹配」。
- 动作三选一：改首段直答 / 拆页（词跨两个意图）/ 补内容（词比页深）。sessions < 20 不服判定（样本不足）。
- 只 join 得到 GA4 topPages 里出现的页（每站 top 10 PV 页），不在 top 10 的弱页不显示。

| 落地页 | GSC CTR | GA4 sessions | GA4 参与率 | 差值 vs 中位数 | 判定 |
|---|---|---:|---:|---:|---|
| /guides/beginner-guide | 0.24% | 19 | 47.37% | 9.3pt | 样本不足 |
| /guides/enemy-bestiary | 3.42% | 130 | 50.00% | 11.9pt | — |
| /guides/coop-strategy-guide | 0.27% | 30 | 23.33% | -14.8pt | 词页不匹配：改首段直答 / 补内容 |
| /guides/weapons-guide | 1.22% | 34 | 44.12% | 6.0pt | — |
| /guides/maps-locations-guide | 2.23% | 50 | 40.00% | 1.9pt | — |
| /guides/ending-guide | 0.77% | 21 | 38.10% | 0.0pt | — |
| / | 1.57% | 174 | 22.99% | -15.1pt | 词页不匹配：改首段直答 / 补内容 |
| /guides | 1.06% | 30 | 33.33% | -4.8pt | — |
| /guides/characters-classes | 2.71% | 46 | 34.78% | -3.3pt | — |
| /guides/sanity-guide | 0.69% | 21 | 38.10% | 0.0pt | — |

