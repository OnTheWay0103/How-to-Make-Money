# Witchspire Wiki（witchspirewiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-26 → 2026-12-23（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/hearth-upgrade-guide | 790 | 22 | 2.78% | 6.3 | 2.78% | 1.00 | witchspire best base location | — |
| /guides/crafting-guide | 552 | 10 | 1.81% | 13.1 | 0.52% | 3.51 | witchspire metal scrap | — |
| /guides/spell-gems-guide | 444 | 19 | 4.28% | 5.2 | 2.78% | 1.54 | witchspire spell gems | — |
| /guides | 336 | 3 | 0.89% | 26.7 | — | — | witchspire wiki | 样本不足 |
| / | 330 | 37 | 11.21% | 12.8 | 0.52% | 21.75 | witchspire wiki | — |
| /guides/beginner-guide | 228 | 1 | 0.44% | 18.9 | 0.52% | 0.85 | witchspire fast travel | — |
| /guides/elements-mechanics-guide | 225 | 12 | 5.33% | 7.2 | 2.78% | 1.92 | witchspire elements | — |
| /guides/main-quest-walkthrough | 202 | 1 | 0.50% | 15.6 | 0.52% | 0.96 | activate the bridge witchspire | — |
| /guides/timberline-basin-guide | 199 | 5 | 2.51% | 6.8 | 2.78% | 0.90 | timberline basin witchspire | — |
| /guides/best-coven-guide | 194 | 1 | 0.52% | 11.5 | 0.52% | 1.00 | witchspire best class | — |
| /guides/coop-troubleshooting-guide | 147 | 0 | 0.00% | 7.1 | 2.78% | 0.00 | witchspire servers | 改 title/description |

