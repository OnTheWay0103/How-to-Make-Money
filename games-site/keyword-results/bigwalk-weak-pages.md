# Big Walk Wiki（bigwalkwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-04 → 2026-12-31（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **主判定表只用 GSC 的 CTR 口径**（批 1）；GA4 sessions / 参与率的联合判定见文末「GA4 落地页参与率」节（2027-01-01 起，批 2）——取不到 GA4 时不显示该节，MUST NOT 假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/multiplayer-coop-guide | 6195 | 6 | 0.10% | 9.7 | 0.53% | 0.18 | can you play big walk with 2 players | 改 title/description |
| /guides/controls-guide | 3106 | 30 | 0.97% | 7.1 | 0.53% | 1.82 | big walk controls | — |
| /guides/hidden-secrets-guide | 2990 | 47 | 1.57% | 8.5 | 0.53% | 2.96 | big walk what happens if you lose a gourd | — |
| /guides/puzzles-guide | 863 | 6 | 0.70% | 24.6 | 0.00% | — | big walk puzzles | — |
| /guides/beginner-guide | 776 | 1 | 0.13% | 18.8 | 0.32% | 0.40 | how to play big walk | 改 title/description |
| / | 371 | 1 | 0.27% | 12.6 | 0.32% | 0.85 | big walk wiki | — |
| /guides/island-exploration-guide | 313 | 2 | 0.64% | 14.8 | 0.32% | 2.01 | big walk island | — |
| /guides/tools-guide | 272 | 1 | 0.37% | 14.4 | 0.32% | 1.15 | laser pointer vs walkie talkie | — |
| /guides/how-long-to-beat | 271 | 0 | 0.00% | 8.1 | 0.53% | 0.00 | how long is big walk | 改 title/description |
| /faq | 170 | 0 | 0.00% | 28.2 | 0.00% | — | big walk faq | — |
| /guides/walkthrough-guide | 134 | 0 | 0.00% | 25.4 | 0.00% | — | — | — |

## GA4 落地页参与率（§4.2 批 2：词页不匹配，2027-01-01 加）

- 口径：GSC 弱页行 join GA4 topPages（pagePath，近 30 天）；sessions ≥ 20 且 engagementRate 比本站参与率中位数（27.8%）低 10 个百分点以上 → 判「词页不匹配」。
- 动作三选一：改首段直答 / 拆页（词跨两个意图）/ 补内容（词比页深）。sessions < 20 不服判定（样本不足）。
- 只 join 得到 GA4 topPages 里出现的页（每站 top 10 PV 页），不在 top 10 的弱页不显示。

| 落地页 | GSC CTR | GA4 sessions | GA4 参与率 | 差值 vs 中位数 | 判定 |
|---|---|---:|---:|---:|---|
| /guides/multiplayer-coop-guide | 0.10% | 15 | 13.33% | -14.4pt | 样本不足 |
| /guides/controls-guide | 0.97% | 59 | 23.73% | -4.0pt | — |
| /guides/hidden-secrets-guide | 1.57% | 61 | 32.79% | 5.0pt | — |
| /guides/puzzles-guide | 0.70% | 6 | 33.33% | 5.6pt | 样本不足 |
| /guides/beginner-guide | 0.13% | 1 | 0.00% | -27.8pt | 样本不足 |
| / | 0.27% | 39 | 2.56% | -25.2pt | 词页不匹配：改首段直答 / 补内容 |
| /guides/island-exploration-guide | 0.64% | 2 | 0.00% | -27.8pt | 样本不足 |
| /guides/tools-guide | 0.37% | 2 | 50.00% | 22.2pt | 样本不足 |

