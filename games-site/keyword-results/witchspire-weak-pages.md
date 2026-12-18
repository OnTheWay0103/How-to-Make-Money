# Witchspire Wiki（witchspirewiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-20 → 2026-12-17（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/hearth-upgrade-guide | 701 | 24 | 3.42% | 6.3 | 3.42% | 1.00 | witchspire best base location | — |
| /guides/crafting-guide | 492 | 6 | 1.22% | 14.1 | 0.64% | 1.91 | witchspire metal scrap | — |
| /guides/spell-gems-guide | 459 | 27 | 5.88% | 4.7 | 3.42% | 1.72 | witchspire spell gems | — |
| /guides | 418 | 5 | 1.20% | 25.7 | — | — | witchspire wiki | 样本不足 |
| / | 332 | 30 | 9.04% | 13.7 | 0.64% | 14.17 | witchspire wiki | — |
| /guides/beginner-guide | 264 | 0 | 0.00% | 19.7 | 0.64% | 0.00 | what does luck do witchspire | 改 title/description |
| /guides/elements-mechanics-guide | 228 | 13 | 5.70% | 7.5 | 3.42% | 1.67 | witchspire elements | — |
| /guides/timberline-basin-guide | 190 | 6 | 3.16% | 7.0 | 3.42% | 0.92 | investigate the tower witchspire | — |
| /guides/best-coven-guide | 163 | 1 | 0.61% | 12.5 | 0.64% | 0.96 | witchspire best class | — |
| /guides/main-quest-walkthrough | 151 | 1 | 0.66% | 18.1 | 0.64% | 1.04 | activate the bridge witchspire | — |
| /faq | 139 | 0 | 0.00% | 11.4 | 0.64% | 0.00 | witchspire wiki | 改 title/description |
| /guides/coop-troubleshooting-guide | 123 | 0 | 0.00% | 7.3 | 3.42% | 0.00 | witchspire servers | 改 title/description |

