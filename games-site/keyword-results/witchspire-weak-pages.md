# Witchspire Wiki（witchspirewiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-01 → 2026-12-28（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/hearth-upgrade-guide | 979 | 26 | 2.66% | 6.0 | 4.54% | 0.59 | witchspire best base location | — |
| /guides/crafting-guide | 586 | 7 | 1.19% | 12.3 | 0.60% | 1.98 | witchspire metal scrap | — |
| /guides/spell-gems-guide | 531 | 30 | 5.65% | 5.3 | 4.54% | 1.25 | witchspire spell gems | — |
| /guides/main-quest-walkthrough | 332 | 2 | 0.60% | 12.3 | 0.60% | 1.00 | activate the bridge witchspire | — |
| / | 322 | 36 | 11.18% | 11.9 | 0.60% | 18.56 | witchspire wiki | — |
| /guides | 292 | 2 | 0.68% | 26.3 | — | — | witchspire wiki | 样本不足 |
| /guides/elements-mechanics-guide | 258 | 14 | 5.43% | 7.1 | 4.54% | 1.20 | witchspire elements | — |
| /guides/timberline-basin-guide | 247 | 9 | 3.64% | 5.8 | 4.54% | 0.80 | timberline basin witchspire | — |
| /guides/beginner-guide | 228 | 1 | 0.44% | 17.1 | 0.60% | 0.73 | witchspire wiki | — |
| /guides/coop-troubleshooting-guide | 191 | 0 | 0.00% | 6.5 | 4.54% | 0.00 | witchspire servers | 改 title/description |
| /guides/tier-list | 157 | 11 | 7.01% | 6.9 | 4.54% | 1.54 | witchspire familiars tier list | — |
| /faq | 143 | 0 | 0.00% | 11.3 | 0.60% | 0.00 | witchspire wiki | 改 title/description |

