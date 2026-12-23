# Witchspire Wiki（witchspirewiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-25 → 2026-12-22（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/hearth-upgrade-guide | 729 | 24 | 3.29% | 6.4 | 3.61% | 0.91 | witchspire best base location | — |
| /guides/crafting-guide | 529 | 9 | 1.70% | 13.3 | 0.60% | 2.85 | witchspire metal scrap | — |
| /guides/spell-gems-guide | 407 | 18 | 4.42% | 5.2 | 3.61% | 1.23 | witchspire spell gems | — |
| /guides | 351 | 3 | 0.85% | 26.0 | — | — | witchspire wiki | 样本不足 |
| / | 324 | 34 | 10.49% | 13.2 | 0.60% | 17.57 | witchspire wiki | — |
| /guides/beginner-guide | 231 | 1 | 0.43% | 19.2 | 0.60% | 0.72 | witchspire fast travel | — |
| /guides/elements-mechanics-guide | 202 | 12 | 5.94% | 7.7 | 3.61% | 1.65 | witchspire elements | — |
| /guides/timberline-basin-guide | 194 | 7 | 3.61% | 6.9 | 3.61% | 1.00 | timberline basin | — |
| /guides/best-coven-guide | 170 | 1 | 0.59% | 11.9 | 0.60% | 0.99 | witchspire best class | — |
| /guides/main-quest-walkthrough | 165 | 1 | 0.61% | 16.8 | 0.60% | 1.01 | activate the bridge witchspire | — |
| /faq | 143 | 0 | 0.00% | 11.3 | 0.60% | 0.00 | witchspire wiki | 改 title/description |
| /guides/coop-troubleshooting-guide | 139 | 0 | 0.00% | 7.2 | 3.61% | 0.00 | witchspire servers | 改 title/description |

