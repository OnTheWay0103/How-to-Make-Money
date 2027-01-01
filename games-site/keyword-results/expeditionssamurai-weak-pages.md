# Expeditions: Samurai Wiki（expeditionssamuraiwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-04 → 2026-12-31（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **主判定表只用 GSC 的 CTR 口径**（批 1）；GA4 sessions / 参与率的联合判定见文末「GA4 落地页参与率」节（2027-01-01 起，批 2）——取不到 GA4 时不显示该节，MUST NOT 假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/best-builds-guide | 599 | 29 | 4.84% | 6.6 | 3.28% | 1.48 | expeditions samurai character creation | — |
| /guides/romance-guide | 559 | 40 | 7.16% | 5.4 | 3.28% | 2.18 | expeditions samurai romance | — |
| /guides/classes-guide | 464 | 17 | 3.66% | 7.2 | 3.28% | 1.12 | expeditions samurai classes | — |
| / | 332 | 17 | 5.12% | 9.1 | 3.28% | 1.56 | expeditions samurai | — |
| /guides | 313 | 10 | 3.19% | 8.5 | 3.28% | 0.97 | expeditions samurai wiki | — |
| /guides/walkthrough-act-one | 248 | 12 | 4.84% | 4.2 | 3.28% | 1.48 | how to expedite samurai | — |
| /guides/stealth-guide | 163 | 2 | 1.23% | 5.4 | 3.28% | 0.37 | how to sneak expedition | 改 title/description |
| /guides/coop-multiplayer-guide | 143 | 1 | 0.70% | 9.4 | 3.28% | 0.21 | what is cooperative samurai | 改 title/description |
| /guides/mistakes-to-avoid-guide | 138 | 1 | 0.72% | 6.8 | 3.28% | 0.22 | expeditions samurai classes | 改 title/description |
| /guides/progression-skills-guide | 134 | 2 | 1.49% | 5.6 | 3.28% | 0.46 | how to expand samurai | 改 title/description |
| /guides/tips-and-tricks | 120 | 1 | 0.83% | 8.6 | 3.28% | 0.25 | how to expedite samurai | 改 title/description |
| /guides/beginner-guide | 119 | 4 | 3.36% | 9.4 | 3.28% | 1.03 | opening story | — |

## GA4 落地页参与率（§4.2 批 2：词页不匹配，2027-01-01 加）

- 口径：GSC 弱页行 join GA4 topPages（pagePath，近 30 天）；sessions ≥ 20 且 engagementRate 比本站参与率中位数（55.7%）低 10 个百分点以上 → 判「词页不匹配」。
- 动作三选一：改首段直答 / 拆页（词跨两个意图）/ 补内容（词比页深）。sessions < 20 不服判定（样本不足）。
- 只 join 得到 GA4 topPages 里出现的页（每站 top 10 PV 页），不在 top 10 的弱页不显示。

| 落地页 | GSC CTR | GA4 sessions | GA4 参与率 | 差值 vs 中位数 | 判定 |
|---|---|---:|---:|---:|---|
| /guides/best-builds-guide | 4.84% | 31 | 58.06% | 2.4pt | — |
| /guides/romance-guide | 7.16% | 46 | 43.48% | -12.2pt | 词页不匹配：改首段直答 / 补内容 |
| /guides/classes-guide | 3.66% | 22 | 59.09% | 3.4pt | — |
| / | 5.12% | 30 | 53.33% | -2.4pt | — |
| /guides | 3.19% | 12 | 66.67% | 11.0pt | 样本不足 |
| /guides/walkthrough-act-one | 4.84% | 14 | 28.57% | -27.1pt | 样本不足 |
| /guides/beginner-guide | 3.36% | 9 | 66.67% | 11.0pt | 样本不足 |

