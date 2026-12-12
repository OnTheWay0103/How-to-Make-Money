# Witchspire Wiki（witchspirewiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-14 → 2026-12-11（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/hearth-upgrade-guide | 708 | 23 | 3.25% | 6.0 | 3.96% | 0.82 | witchspire best base location | — |
| /guides/crafting-guide | 499 | 9 | 1.80% | 13.7 | 1.27% | 1.42 | witchspire metal scrap | — |
| /guides/spell-gems-guide | 463 | 27 | 5.83% | 4.3 | 3.96% | 1.47 | witchspire spell gems | — |
| /guides | 432 | 5 | 1.16% | 24.2 | — | — | witchspire wiki | 样本不足 |
| / | 330 | 36 | 10.91% | 12.3 | 1.27% | 8.62 | witchspire wiki | — |
| /guides/beginner-guide | 277 | 1 | 0.36% | 19.7 | 1.27% | 0.29 | what does luck do witchspire | 改 title/description |
| /guides/elements-mechanics-guide | 246 | 13 | 5.28% | 6.9 | 3.96% | 1.33 | witchspire elements | — |
| /guides/timberline-basin-guide | 202 | 8 | 3.96% | 7.2 | 3.96% | 1.00 | investigate the tower witchspire | — |
| /guides/best-coven-guide | 181 | 1 | 0.55% | 11.9 | 1.27% | 0.44 | witchspire best class | 改 title/description |
| /guides/main-quest-walkthrough | 158 | 2 | 1.27% | 16.9 | 1.27% | 1.00 | activate the bridge witchspire | — |
| /guides/coop-troubleshooting-guide | 117 | 1 | 0.85% | 7.3 | 3.96% | 0.22 | witchspire servers | 改 title/description |

