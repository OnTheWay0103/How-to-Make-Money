# Witchspire Wiki（witchspirewiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-16 → 2026-12-13（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/hearth-upgrade-guide | 707 | 23 | 3.25% | 6.2 | 3.55% | 0.92 | witchspire base builds | — |
| /guides/crafting-guide | 500 | 8 | 1.60% | 14.0 | 0.70% | 2.29 | witchspire metal scrap | — |
| /guides/spell-gems-guide | 474 | 28 | 5.91% | 4.3 | 3.55% | 1.66 | witchspire spell gems | — |
| /guides | 440 | 5 | 1.14% | 25.2 | — | — | witchspire wiki | 样本不足 |
| / | 335 | 35 | 10.45% | 12.5 | 0.70% | 14.94 | witchspire wiki | — |
| /guides/elements-mechanics-guide | 239 | 12 | 5.02% | 7.5 | 3.55% | 1.41 | witchspire elements | — |
| /guides/timberline-basin-guide | 197 | 7 | 3.55% | 6.9 | 3.55% | 1.00 | investigate the tower witchspire | — |
| /guides/best-coven-guide | 162 | 1 | 0.62% | 12.1 | 0.70% | 0.88 | witchspire best class | — |
| /guides/main-quest-walkthrough | 143 | 1 | 0.70% | 17.8 | 0.70% | 1.00 | activate the bridge witchspire | — |
| /faq | 142 | 0 | 0.00% | 11.1 | 0.70% | 0.00 | witchspire wiki | 改 title/description |
| /guides/coop-troubleshooting-guide | 109 | 1 | 0.92% | 7.3 | 3.55% | 0.26 | witchspire servers | 改 title/description |

