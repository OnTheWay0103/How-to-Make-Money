# Witchspire Wiki（witchspirewiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-22 → 2026-12-19（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/hearth-upgrade-guide | 669 | 25 | 3.74% | 6.4 | 3.74% | 1.00 | witchspire best base location | — |
| /guides/crafting-guide | 489 | 6 | 1.23% | 13.8 | 0.67% | 1.83 | witchspire metal scrap | — |
| /guides/spell-gems-guide | 410 | 21 | 5.12% | 5.0 | 3.74% | 1.37 | witchspire spell gems | — |
| /guides | 384 | 3 | 0.78% | 26.2 | — | — | witchspire wiki | 样本不足 |
| / | 314 | 29 | 9.24% | 13.5 | 0.67% | 13.76 | witchspire wiki | — |
| /guides/elements-mechanics-guide | 195 | 13 | 6.67% | 7.7 | 3.74% | 1.78 | witchspire elements | — |
| /guides/timberline-basin-guide | 185 | 6 | 3.24% | 6.9 | 3.74% | 0.87 | investigate the tower witchspire | — |
| /guides/best-coven-guide | 157 | 1 | 0.64% | 12.7 | 0.67% | 0.95 | witchspire best class | — |
| /guides/main-quest-walkthrough | 149 | 1 | 0.67% | 17.8 | 0.67% | 1.00 | activate the bridge witchspire | — |
| /faq | 143 | 0 | 0.00% | 11.5 | 0.67% | 0.00 | witchspire wiki | 改 title/description |
| /guides/coop-troubleshooting-guide | 127 | 0 | 0.00% | 7.1 | 3.74% | 0.00 | witchspire servers | 改 title/description |

