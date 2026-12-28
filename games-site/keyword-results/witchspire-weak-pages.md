# Witchspire Wiki（witchspirewiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-30 → 2026-12-27（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/hearth-upgrade-guide | 875 | 25 | 2.86% | 6.2 | 3.92% | 0.73 | witchspire best base location | — |
| /guides/crafting-guide | 543 | 8 | 1.47% | 13.1 | 0.51% | 2.90 | witchspire metal scrap | — |
| /guides/spell-gems-guide | 485 | 22 | 4.54% | 5.1 | 3.92% | 1.16 | witchspire spell gems | — |
| / | 329 | 36 | 10.94% | 12.4 | 0.51% | 21.55 | witchspire wiki | — |
| /guides | 308 | 2 | 0.65% | 27.8 | — | — | witchspire wiki | 样本不足 |
| /guides/elements-mechanics-guide | 250 | 14 | 5.60% | 7.0 | 3.92% | 1.43 | witchspire elements | — |
| /guides/main-quest-walkthrough | 246 | 1 | 0.41% | 14.1 | 0.51% | 0.80 | activate the bridge witchspire | — |
| /guides/beginner-guide | 216 | 1 | 0.46% | 18.6 | 0.51% | 0.91 | witchspire tear of al'uun | — |
| /guides/timberline-basin-guide | 212 | 7 | 3.30% | 6.0 | 3.92% | 0.84 | timberline basin witchspire | — |
| /guides/best-coven-guide | 181 | 1 | 0.55% | 11.6 | 0.51% | 1.09 | witchspire best class | — |
| /guides/coop-troubleshooting-guide | 162 | 0 | 0.00% | 6.9 | 3.92% | 0.00 | witchspire servers | 改 title/description |
| /faq | 144 | 0 | 0.00% | 11.0 | 0.51% | 0.00 | witchspire wiki | 改 title/description |
| /guides/tier-list | 117 | 9 | 7.69% | 6.9 | 3.92% | 1.96 | witchspire familiars tier list | — |

