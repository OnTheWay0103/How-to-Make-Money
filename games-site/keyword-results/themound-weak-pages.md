# The Mound Wiki（themoundwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-04 → 2026-12-31（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **主判定表只用 GSC 的 CTR 口径**（批 1）；GA4 sessions / 参与率的联合判定见文末「GA4 落地页参与率」节（2027-01-01 起，批 2）——取不到 GA4 时不显示该节，MUST NOT 假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/beginner-guide | 5668 | 14 | 0.25% | 6.3 | 1.00% | 0.25 | the mound tips and tricks | 改 title/description |
| /guides/enemy-bestiary | 3567 | 118 | 3.31% | 5.4 | 1.00% | 3.32 | the mound creatures | — |
| /guides/coop-strategy-guide | 2617 | 7 | 0.27% | 6.2 | 1.00% | 0.27 | the mound omen of cthulhu local co op | 改 title/description |
| /guides/weapons-guide | 2299 | 30 | 1.30% | 5.4 | 1.00% | 1.31 | the mound omen of cthulhu weapons | — |
| /guides/maps-locations-guide | 2158 | 48 | 2.22% | 6.9 | 1.00% | 2.24 | the mound maps | — |
| /guides/money-guide | 2026 | 6 | 0.30% | 6.2 | 1.00% | 0.30 | how to shop mound | 改 title/description |
| /guides/ending-guide | 1887 | 13 | 0.69% | 4.6 | 1.00% | 0.69 | the mound ending | — |
| /guides/solo-guide | 1509 | 10 | 0.66% | 5.2 | 1.00% | 0.67 | the mound solo | — |
| /guides | 1462 | 15 | 1.03% | 7.8 | 1.00% | 1.03 | the mound trophy guide | — |
| / | 1433 | 28 | 1.95% | 9.1 | 1.00% | 1.96 | the mound | — |
| /guides/characters-classes | 1396 | 38 | 2.72% | 5.4 | 1.00% | 2.74 | the mound characters | — |
| /guides/progression-system-guide | 1316 | 15 | 1.14% | 5.3 | 1.00% | 1.15 | how to upgrade mound | — |
| /guides/contracts-guide | 1246 | 16 | 1.28% | 6.3 | 1.00% | 1.29 | the mound portal mission | — |
| /guides/combat-survival-guide | 1120 | 6 | 0.54% | 6.4 | 1.00% | 0.54 | how to punish mound | — |
| /guides/walkthrough-guide | 926 | 5 | 0.54% | 5.7 | 1.00% | 0.54 | how to run mound | — |
| /guides/controls-settings-guide | 819 | 8 | 0.98% | 4.9 | 1.00% | 0.98 | how to preset mound | — |
| /guides/stealth-guide | 762 | 3 | 0.39% | 6.6 | 1.00% | 0.40 | what is sneaky mound | 改 title/description |
| /guides/sanity-guide | 677 | 7 | 1.03% | 7.1 | 1.00% | 1.04 | how to dive sanity | — |
| /guides/extraction-guide | 670 | 6 | 0.90% | 5.8 | 1.00% | 0.90 | how to extract mound | — |
| /guides/patron-saints-guide | 658 | 12 | 1.82% | 5.2 | 1.00% | 1.83 | the mound patron saint | — |
| /guides/motion-sickness-camera-fix-guide | 490 | 4 | 0.82% | 6.1 | 1.00% | 0.82 | what is nauseating mound | — |
| /faq | 483 | 1 | 0.21% | 9.8 | 1.00% | 0.21 | the mound | 改 title/description |
| /guides/nightmare-mode | 461 | 0 | 0.00% | 7.4 | 1.00% | 0.00 | what is difficult mound | 改 title/description |
| /guides/trophy-achievement-guide | 401 | 13 | 3.24% | 6.5 | 1.00% | 3.26 | the mound trophy guide | — |
| /guides/boss-weakness-drops-chart | 328 | 4 | 1.22% | 8.4 | 1.00% | 1.23 | what is rotten mound | — |
| /tier-list | 296 | 3 | 1.01% | 6.8 | 1.00% | 1.02 | the mound wiki | — |
| /about | 213 | 0 | 0.00% | 11.5 | — | — | mound | 样本不足 |

## 移动端 CTR 差距（mobile vs desktop，GSC device 维度）

- 口径：mobile 曝光 ≥ 200 且 desktop 曝光 ≥ 50；mobile CTR < desktop CTR × 0.6 且差值 ≥ 1 个百分点 → 判 mobile-gap。
- 含义：手机 SERP 标题约 60 字符就被截断 → 常见原因是 title 前半段没放主词；动作：把主词前置 / 缩短 title。

| 落地页 | mobile 曝光 | mobile CTR | desktop 曝光 | desktop CTR | mobile/desktop | 建议动作 |
|---|---:|---:|---:|---:|---:|---|
| /guides/solo-guide | 318 | 0.31% | 90 | 2.22% | 0.14 | mobile title 前置主词 / 缩短 title |
| /guides/maps-locations-guide | 204 | 0.49% | 81 | 4.94% | 0.10 | mobile title 前置主词 / 缩短 title |

## GA4 落地页参与率（§4.2 批 2：词页不匹配，2027-01-01 加）

- 口径：GSC 弱页行 join GA4 topPages（pagePath，近 30 天）；sessions ≥ 20 且 engagementRate 比本站参与率中位数（36.5%）低 10 个百分点以上 → 判「词页不匹配」。
- 动作三选一：改首段直答 / 拆页（词跨两个意图）/ 补内容（词比页深）。sessions < 20 不服判定（样本不足）。
- 只 join 得到 GA4 topPages 里出现的页（每站 top 10 PV 页），不在 top 10 的弱页不显示。

| 落地页 | GSC CTR | GA4 sessions | GA4 参与率 | 差值 vs 中位数 | 判定 |
|---|---|---:|---:|---:|---|
| /guides/beginner-guide | 0.25% | 22 | 45.45% | 8.9pt | — |
| /guides/enemy-bestiary | 3.31% | 129 | 50.39% | 13.8pt | — |
| /guides/coop-strategy-guide | 0.27% | 30 | 23.33% | -13.2pt | 词页不匹配：改首段直答 / 补内容 |
| /guides/weapons-guide | 1.30% | 35 | 45.71% | 9.2pt | — |
| /guides/maps-locations-guide | 2.22% | 50 | 40.00% | 3.5pt | — |
| /guides/ending-guide | 0.69% | 22 | 36.36% | -0.2pt | — |
| /guides | 1.03% | 30 | 33.33% | -3.2pt | — |
| / | 1.95% | 180 | 25.00% | -11.5pt | 词页不匹配：改首段直答 / 补内容 |
| /guides/characters-classes | 2.72% | 49 | 36.73% | 0.2pt | — |
| /guides/sanity-guide | 1.03% | 22 | 31.82% | -4.7pt | — |

