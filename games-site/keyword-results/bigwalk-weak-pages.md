# Big Walk Wiki（bigwalkwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-04 → 2026-12-31（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **主判定表只用 GSC 的 CTR 口径**（批 1）；GA4 sessions / 参与率的联合判定见文末「GA4 落地页参与率」节（2027-01-01 起，批 2）——取不到 GA4 时不显示该节，MUST NOT 假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/multiplayer-coop-guide | 6583 | 6 | 0.09% | 9.6 | 0.75% | 0.12 | can you play big walk with 2 players | 改 title/description |
| /guides/controls-guide | 3343 | 30 | 0.90% | 6.9 | 0.75% | 1.19 | big walk controls | — |
| /guides/hidden-secrets-guide | 3032 | 51 | 1.68% | 7.9 | 0.75% | 2.23 | big walk what happens if you lose a gourd | — |
| /guides/inventory-carrying-guide | 1594 | 12 | 0.75% | 9.6 | 0.75% | 1.00 | big walk holster | — |
| /guides/puzzles-guide | 768 | 5 | 0.65% | 22.0 | 0.00% | — | big walk puzzles | — |
| /guides/beginner-guide | 745 | 1 | 0.13% | 17.2 | 0.34% | 0.40 | how to play big walk | 改 title/description |
| / | 355 | 1 | 0.28% | 11.6 | 0.34% | 0.83 | big walk wiki | — |
| /guides/island-exploration-guide | 330 | 2 | 0.61% | 12.9 | 0.34% | 1.79 | big walk island | — |
| /guides/how-long-to-beat | 282 | 0 | 0.00% | 8.0 | 0.75% | 0.00 | how long is big walk | 改 title/description |
| /guides/tools-guide | 254 | 1 | 0.39% | 13.0 | 0.34% | 1.17 | laser pointer vs walkie talkie | — |
| /faq | 151 | 0 | 0.00% | 26.0 | 0.00% | — | big walk faq | — |
| /guides/walkthrough-guide | 115 | 0 | 0.00% | 22.1 | 0.00% | — | — | — |

## 移动端 CTR 差距（mobile vs desktop，GSC device 维度）

- 口径：mobile 曝光 ≥ 200 且 desktop 曝光 ≥ 50；mobile CTR < desktop CTR × 0.6 且差值 ≥ 1 个百分点 → 判 mobile-gap。
- 含义：手机 SERP 标题约 60 字符就被截断 → 常见原因是 title 前半段没放主词；动作：把主词前置 / 缩短 title。

| 落地页 | mobile 曝光 | mobile CTR | desktop 曝光 | desktop CTR | mobile/desktop | 建议动作 |
|---|---:|---:|---:|---:|---:|---|
| （无 mobile-gap 页） | — | — | — | — | — | — |

## GA4 落地页参与率（§4.2 批 2：词页不匹配，2027-01-01 加）

- 口径：GSC 弱页行 join GA4 topPages（pagePath，近 30 天）；sessions ≥ 20 且 engagementRate 比本站参与率中位数（27.8%）低 10 个百分点以上 → 判「词页不匹配」。
- 动作三选一：改首段直答 / 拆页（词跨两个意图）/ 补内容（词比页深）。sessions < 20 不服判定（样本不足）。
- 只 join 得到 GA4 topPages 里出现的页（每站 top 10 PV 页），不在 top 10 的弱页不显示。

| 落地页 | GSC CTR | GA4 sessions | GA4 参与率 | 差值 vs 中位数 | 判定 |
|---|---|---:|---:|---:|---|
| /guides/multiplayer-coop-guide | 0.09% | 15 | 13.33% | -14.4pt | 样本不足 |
| /guides/controls-guide | 0.90% | 59 | 23.73% | -4.0pt | — |
| /guides/hidden-secrets-guide | 1.68% | 61 | 32.79% | 5.0pt | — |
| /guides/inventory-carrying-guide | 0.75% | 22 | 31.82% | 4.0pt | — |
| /guides/puzzles-guide | 0.65% | 6 | 33.33% | 5.6pt | 样本不足 |
| /guides/beginner-guide | 0.13% | 1 | 0.00% | -27.8pt | 样本不足 |
| / | 0.28% | 39 | 2.56% | -25.2pt | 词页不匹配：改首段直答 / 补内容 |
| /guides/island-exploration-guide | 0.61% | 2 | 0.00% | -27.8pt | 样本不足 |
| /guides/tools-guide | 0.39% | 2 | 50.00% | 22.2pt | 样本不足 |

