# Witchspire Wiki（witchspirewiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-23 → 2026-12-20（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/hearth-upgrade-guide | 690 | 25 | 3.62% | 6.4 | 3.72% | 0.97 | witchspire best base location | — |
| /guides/crafting-guide | 511 | 6 | 1.17% | 13.6 | 0.62% | 1.89 | witchspire metal scrap | — |
| /guides/spell-gems-guide | 406 | 20 | 4.93% | 5.1 | 3.72% | 1.32 | witchspire spell gems | — |
| /guides | 360 | 3 | 0.83% | 25.9 | — | — | witchspire wiki | 样本不足 |
| / | 319 | 30 | 9.40% | 13.4 | 0.62% | 15.17 | witchspire wiki | — |
| /guides/beginner-guide | 228 | 1 | 0.44% | 19.8 | 0.62% | 0.71 | witchspire fast travel | — |
| /guides/elements-mechanics-guide | 188 | 12 | 6.38% | 7.9 | 3.72% | 1.71 | witchspire elements | — |
| /guides/timberline-basin-guide | 188 | 7 | 3.72% | 6.9 | 3.72% | 1.00 | investigate the tower witchspire | — |
| /guides/best-coven-guide | 167 | 1 | 0.60% | 12.3 | 0.62% | 0.97 | witchspire best class | — |
| /guides/main-quest-walkthrough | 156 | 1 | 0.64% | 17.5 | 0.62% | 1.03 | activate the bridge witchspire | — |
| /faq | 141 | 0 | 0.00% | 11.6 | 0.62% | 0.00 | witchspire wiki | 改 title/description |
| /guides/coop-troubleshooting-guide | 130 | 0 | 0.00% | 7.4 | 3.72% | 0.00 | witchspire servers | 改 title/description |

