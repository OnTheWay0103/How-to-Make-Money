# Witchspire Wiki（witchspirewiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-16 → 2026-12-13（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/hearth-upgrade-guide | 695 | 22 | 3.17% | 6.2 | 3.17% | 1.00 | witchspire base builds | — |
| /guides/crafting-guide | 498 | 7 | 1.41% | 14.0 | 0.70% | 2.01 | witchspire metal scrap | — |
| /guides/spell-gems-guide | 471 | 28 | 5.94% | 4.4 | 3.17% | 1.88 | witchspire spell gems | — |
| /guides | 430 | 5 | 1.16% | 25.7 | — | — | witchspire wiki | 样本不足 |
| / | 318 | 31 | 9.75% | 12.9 | 0.70% | 13.94 | witchspire wiki | — |
| /guides/elements-mechanics-guide | 226 | 12 | 5.31% | 7.5 | 3.17% | 1.68 | witchspire elements | — |
| /guides/timberline-basin-guide | 196 | 6 | 3.06% | 7.0 | 3.17% | 0.97 | investigate the tower witchspire | — |
| /guides/best-coven-guide | 159 | 1 | 0.63% | 12.2 | 0.70% | 0.90 | witchspire best class | — |
| /guides/main-quest-walkthrough | 143 | 1 | 0.70% | 18.3 | 0.70% | 1.00 | activate the bridge witchspire | — |
| /faq | 137 | 0 | 0.00% | 11.4 | 0.70% | 0.00 | witchspire wiki | 改 title/description |
| /guides/coop-troubleshooting-guide | 118 | 0 | 0.00% | 7.2 | 3.17% | 0.00 | witchspire servers | 改 title/description |

