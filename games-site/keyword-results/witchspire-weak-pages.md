# Witchspire Wiki（witchspirewiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-20 → 2026-12-17（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/hearth-upgrade-guide | 680 | 22 | 3.24% | 6.3 | 3.24% | 1.00 | witchspire best base location | — |
| /guides/crafting-guide | 483 | 6 | 1.24% | 14.2 | 0.66% | 1.89 | witchspire metal scrap | — |
| /guides/spell-gems-guide | 445 | 27 | 6.07% | 4.8 | 3.24% | 1.87 | witchspire spell gems | — |
| /guides | 412 | 5 | 1.21% | 25.9 | — | — | witchspire wiki | 样本不足 |
| / | 329 | 30 | 9.12% | 13.8 | 0.66% | 13.90 | witchspire wiki | — |
| /guides/beginner-guide | 261 | 0 | 0.00% | 19.8 | 0.66% | 0.00 | what does luck do witchspire | 改 title/description |
| /guides/elements-mechanics-guide | 225 | 12 | 5.33% | 7.6 | 3.24% | 1.64 | witchspire elements | — |
| /guides/timberline-basin-guide | 185 | 6 | 3.24% | 7.1 | 3.24% | 1.00 | investigate the tower witchspire | — |
| /guides/best-coven-guide | 156 | 1 | 0.64% | 12.7 | 0.66% | 0.98 | witchspire best class | — |
| /guides/main-quest-walkthrough | 149 | 1 | 0.67% | 18.2 | 0.66% | 1.02 | activate the bridge witchspire | — |
| /faq | 139 | 0 | 0.00% | 11.4 | 0.66% | 0.00 | witchspire wiki | 改 title/description |
| /guides/coop-troubleshooting-guide | 119 | 0 | 0.00% | 7.3 | 3.24% | 0.00 | witchspire servers | 改 title/description |

