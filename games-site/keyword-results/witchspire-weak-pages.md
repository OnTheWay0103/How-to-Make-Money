# Witchspire Wiki（witchspirewiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-25 → 2026-12-22（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/hearth-upgrade-guide | 769 | 23 | 2.99% | 6.3 | 3.00% | 1.00 | witchspire best base location | — |
| /guides/crafting-guide | 538 | 10 | 1.86% | 13.3 | 0.54% | 3.42 | witchspire metal scrap | — |
| /guides/spell-gems-guide | 418 | 19 | 4.55% | 5.3 | 3.00% | 1.52 | witchspire spell gems | — |
| /guides | 344 | 3 | 0.87% | 26.2 | — | — | witchspire wiki | 样本不足 |
| / | 334 | 39 | 11.68% | 12.8 | 0.54% | 21.49 | witchspire wiki | — |
| /guides/beginner-guide | 227 | 1 | 0.44% | 18.9 | 0.54% | 0.81 | witchspire fast travel | — |
| /guides/elements-mechanics-guide | 219 | 12 | 5.48% | 7.3 | 3.00% | 1.83 | witchspire elements | — |
| /guides/timberline-basin-guide | 200 | 6 | 3.00% | 6.8 | 3.00% | 1.00 | timberline basin witchspire | — |
| /guides/best-coven-guide | 184 | 1 | 0.54% | 11.7 | 0.54% | 1.00 | witchspire best class | — |
| /guides/main-quest-walkthrough | 184 | 1 | 0.54% | 15.7 | 0.54% | 1.00 | activate the bridge witchspire | — |
| /guides/coop-troubleshooting-guide | 140 | 0 | 0.00% | 7.2 | 3.00% | 0.00 | witchspire servers | 改 title/description |

