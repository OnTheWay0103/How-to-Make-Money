# Expeditions: Samurai Wiki（expeditionssamuraiwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-03 → 2026-12-30（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **主判定表只用 GSC 的 CTR 口径**（批 1）；GA4 sessions / 参与率的联合判定见文末「GA4 落地页参与率」节（2027-01-01 起，批 2）——取不到 GA4 时不显示该节，MUST NOT 假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/best-builds-guide | 633 | 28 | 4.42% | 6.8 | 3.25% | 1.36 | expeditions samurai character creation | — |
| /guides/romance-guide | 551 | 38 | 6.90% | 5.5 | 3.25% | 2.12 | expeditions samurai romance | — |
| /guides/classes-guide | 481 | 17 | 3.53% | 7.2 | 3.25% | 1.09 | expeditions samurai classes | — |
| / | 359 | 18 | 5.01% | 9.3 | 3.25% | 1.54 | expeditions samurai | — |
| /guides | 321 | 10 | 3.12% | 8.6 | 3.25% | 0.96 | expeditions samurai wiki | — |
| /guides/walkthrough-act-one | 246 | 11 | 4.47% | 4.3 | 3.25% | 1.37 | how to expedite samurai | — |
| /guides/stealth-guide | 164 | 2 | 1.22% | 5.6 | 3.25% | 0.38 | how to sneak expedition | 改 title/description |
| /tier-list | 148 | 8 | 5.41% | 9.9 | 3.25% | 1.66 | expeditions samurai companions | — |
| /guides/mistakes-to-avoid-guide | 146 | 1 | 0.68% | 6.7 | 3.25% | 0.21 | expeditions samurai classes | 改 title/description |
| /guides/coop-multiplayer-guide | 141 | 1 | 0.71% | 9.4 | 3.25% | 0.22 | what is cooperative samurai | 改 title/description |
| /guides/progression-skills-guide | 124 | 3 | 2.42% | 5.4 | 3.25% | 0.74 | how to expand samurai | — |
| /guides/beginner-guide | 123 | 4 | 3.25% | 9.4 | 3.25% | 1.00 | opening story | — |
| /guides/tips-and-tricks | 118 | 1 | 0.85% | 9.0 | 3.25% | 0.26 | how to expedite samurai | 改 title/description |

## GA4 落地页参与率（§4.2 批 2：词页不匹配，2027-01-01 加）

- 口径：GSC 弱页行 join GA4 topPages（pagePath，近 30 天）；sessions ≥ 20 且 engagementRate 比本站参与率中位数（52.7%）低 10 个百分点以上 → 判「词页不匹配」。
- 动作三选一：改首段直答 / 拆页（词跨两个意图）/ 补内容（词比页深）。sessions < 20 不服判定（样本不足）。
- 只 join 得到 GA4 topPages 里出现的页（每站 top 10 PV 页），不在 top 10 的弱页不显示。

| 落地页 | GSC CTR | GA4 sessions | GA4 参与率 | 差值 vs 中位数 | 判定 |
|---|---|---:|---:|---:|---|
| /guides/best-builds-guide | 4.42% | 32 | 59.38% | 6.7pt | — |
| /guides/romance-guide | 6.90% | 46 | 43.48% | -9.2pt | — |
| /guides/classes-guide | 3.53% | 26 | 53.85% | 1.2pt | — |
| / | 5.01% | 33 | 51.52% | -1.2pt | — |
| /guides | 3.12% | 12 | 66.67% | 14.0pt | 样本不足 |
| /guides/walkthrough-act-one | 4.47% | 14 | 28.57% | -24.1pt | 样本不足 |
| /tier-list | 5.41% | 7 | 85.71% | 33.0pt | 样本不足 |
| /guides/beginner-guide | 3.25% | 9 | 66.67% | 14.0pt | 样本不足 |

