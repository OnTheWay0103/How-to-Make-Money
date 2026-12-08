# Witchspire Wiki（witchspirewiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-10 → 2026-12-07（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/hearth-upgrade-guide | 771 | 26 | 3.37% | 5.8 | 5.53% | 0.61 | witchspire best base location | — |
| /guides/crafting-guide | 501 | 10 | 2.00% | 12.2 | 1.23% | 1.62 | witchspire metal scrap | — |
| /guides/spell-gems-guide | 449 | 26 | 5.79% | 4.4 | 5.53% | 1.05 | witchspire spell gems | — |
| /guides | 408 | 6 | 1.47% | 22.7 | — | — | witchspire wiki | 样本不足 |
| / | 341 | 41 | 12.02% | 11.3 | 1.23% | 9.74 | witchspire wiki | — |
| /guides/beginner-guide | 281 | 1 | 0.36% | 18.0 | 1.23% | 0.29 | what does luck do witchspire | 改 title/description |
| /guides/elements-mechanics-guide | 235 | 13 | 5.53% | 7.2 | 5.53% | 1.00 | witchspire elements | — |
| /guides/timberline-basin-guide | 226 | 13 | 5.75% | 7.0 | 5.53% | 1.04 | investigate the tower witchspire | — |
| /guides/best-coven-guide | 169 | 0 | 0.00% | 12.0 | 1.23% | 0.00 | witchspire best class | 改 title/description |
| /guides/main-quest-walkthrough | 162 | 2 | 1.23% | 14.6 | 1.23% | 1.00 | activate the second root witchspire | — |
| /guides/coop-troubleshooting-guide | 129 | 2 | 1.55% | 7.9 | 5.53% | 0.28 | witchspire servers | 改 title/description |

