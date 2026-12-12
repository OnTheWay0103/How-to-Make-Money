# Witchspire Wiki（witchspirewiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-14 → 2026-12-11（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/hearth-upgrade-guide | 710 | 24 | 3.38% | 6.1 | 3.50% | 0.97 | witchspire best base location | — |
| /guides/crafting-guide | 504 | 8 | 1.59% | 13.9 | 1.46% | 1.08 | witchspire metal scrap | — |
| /guides/spell-gems-guide | 468 | 28 | 5.98% | 4.3 | 3.50% | 1.71 | witchspire spell gems | — |
| /guides | 436 | 5 | 1.15% | 24.5 | — | — | witchspire wiki | 样本不足 |
| / | 333 | 37 | 11.11% | 12.4 | 1.46% | 7.59 | witchspire wiki | — |
| /guides/elements-mechanics-guide | 243 | 12 | 4.94% | 7.4 | 3.50% | 1.41 | witchspire elements | — |
| /guides/timberline-basin-guide | 200 | 7 | 3.50% | 6.9 | 3.50% | 1.00 | investigate the tower witchspire | — |
| /guides/best-coven-guide | 172 | 1 | 0.58% | 12.4 | 1.46% | 0.40 | witchspire best class | 改 title/description |
| /guides/main-quest-walkthrough | 149 | 2 | 1.34% | 16.9 | 1.46% | 0.92 | activate the bridge witchspire | — |
| /guides/coop-troubleshooting-guide | 112 | 1 | 0.89% | 7.4 | 3.50% | 0.26 | witchspire servers | 改 title/description |

