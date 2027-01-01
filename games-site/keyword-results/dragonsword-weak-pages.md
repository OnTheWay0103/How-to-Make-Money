# DragonSword Wiki（dragonswordwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-04 → 2026-12-31（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **主判定表只用 GSC 的 CTR 口径**（批 1）；GA4 sessions / 参与率的联合判定见文末「GA4 落地页参与率」节（2027-01-01 起，批 2）——取不到 GA4 时不显示该节，MUST NOT 假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/team-compositions | 9566 | 309 | 3.23% | 6.4 | 2.04% | 1.58 | dragon sword awakening best team | — |
| /guides/hero-builds-guide | 3741 | 156 | 4.17% | 7.5 | 2.04% | 2.04 | dragonsword awakening ryza build | — |
| /guides/endgame-guide | 1985 | 40 | 2.02% | 6.5 | 2.04% | 0.99 | dragonsword awakening endgame | — |
| /guides/leveling-guide | 1890 | 39 | 2.06% | 7.3 | 2.04% | 1.01 | dragon sword awakening max level | — |
| /guides/boss-guide | 1345 | 23 | 1.71% | 6.6 | 2.04% | 0.84 | dragonsword awakening bosses | — |
| /guides/beginner-guide | 873 | 6 | 0.69% | 15.4 | — | — | dragonsword awakening tips | 样本不足 |
| /guides/reina-guide | 824 | 29 | 3.52% | 5.6 | 2.04% | 1.73 | dragonsword awakening reina | — |
| /guides/cerese-guide | 796 | 16 | 2.01% | 4.9 | 2.04% | 0.99 | dragonsword awakening cerese | — |
| /guides/system-requirements | 790 | 2 | 0.25% | 6.5 | 2.04% | 0.12 | dragonsword awakening system requirements | 改 title/description |
| /guides/kalsion-guide | 643 | 24 | 3.73% | 5.1 | 2.04% | 1.83 | dragonsword awakening kalsion | — |
| /guides/hero-unlock-guide | 299 | 4 | 1.34% | 6.4 | 2.04% | 0.66 | dragonsword awakening how to unlock ryza | — |
| /guides/skill-tree-guide | 288 | 11 | 3.82% | 8.6 | 2.04% | 1.87 | — | — |
| /guides/faq | 205 | 0 | 0.00% | 8.8 | 2.04% | 0.00 | dragonsword : awakening wiki | 改 title/description |
| / | 151 | 3 | 1.99% | 14.9 | — | — | dragonsword wiki | 样本不足 |

## 移动端 CTR 差距（mobile vs desktop，GSC device 维度）

- 口径：mobile 曝光 ≥ 200 且 desktop 曝光 ≥ 50；mobile CTR < desktop CTR × 0.6 且差值 ≥ 1 个百分点 → 判 mobile-gap。
- 含义：手机 SERP 标题约 60 字符就被截断 → 常见原因是 title 前半段没放主词；动作：把主词前置 / 缩短 title。

| 落地页 | mobile 曝光 | mobile CTR | desktop 曝光 | desktop CTR | mobile/desktop | 建议动作 |
|---|---:|---:|---:|---:|---:|---|
| /guides/hero-builds-guide | 299 | 3.34% | 356 | 6.18% | 0.54 | mobile title 前置主词 / 缩短 title |

## GA4 落地页参与率（§4.2 批 2：词页不匹配，2027-01-01 加）

- 口径：GSC 弱页行 join GA4 topPages（pagePath，近 30 天）；sessions ≥ 20 且 engagementRate 比本站参与率中位数（42.4%）低 10 个百分点以上 → 判「词页不匹配」。
- 动作三选一：改首段直答 / 拆页（词跨两个意图）/ 补内容（词比页深）。sessions < 20 不服判定（样本不足）。
- 只 join 得到 GA4 topPages 里出现的页（每站 top 10 PV 页），不在 top 10 的弱页不显示。

| 落地页 | GSC CTR | GA4 sessions | GA4 参与率 | 差值 vs 中位数 | 判定 |
|---|---|---:|---:|---:|---|
| /guides/team-compositions | 3.23% | 361 | 42.38% | -0.1pt | — |
| /guides/hero-builds-guide | 4.17% | 167 | 42.51% | 0.1pt | — |
| /guides/endgame-guide | 2.02% | 47 | 40.43% | -2.0pt | — |
| /guides/leveling-guide | 2.06% | 46 | 36.96% | -5.5pt | — |
| /guides/boss-guide | 1.71% | 26 | 50.00% | 7.6pt | — |
| /guides/reina-guide | 3.52% | 29 | 41.38% | -1.1pt | — |
| /guides/cerese-guide | 2.01% | 17 | 52.94% | 10.5pt | 样本不足 |
| /guides/kalsion-guide | 3.73% | 22 | 59.09% | 16.6pt | — |
| / | 1.99% | 24 | 62.50% | 20.1pt | — |

