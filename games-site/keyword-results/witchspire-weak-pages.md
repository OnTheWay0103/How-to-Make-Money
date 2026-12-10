# Witchspire Wiki（witchspirewiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-12 → 2026-12-09（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/hearth-upgrade-guide | 746 | 24 | 3.22% | 5.9 | 4.85% | 0.66 | witchspire best base location | — |
| /guides/crafting-guide | 496 | 9 | 1.81% | 12.8 | 1.28% | 1.42 | witchspire metal scrap | — |
| /guides/spell-gems-guide | 458 | 25 | 5.46% | 4.3 | 4.85% | 1.12 | witchspire spell gems | — |
| /guides | 420 | 7 | 1.67% | 23.7 | — | — | witchspire wiki | 样本不足 |
| / | 331 | 37 | 11.18% | 11.5 | 1.28% | 8.72 | witchspire wiki | — |
| /guides/beginner-guide | 283 | 1 | 0.35% | 18.9 | 1.28% | 0.28 | what does luck do witchspire | 改 title/description |
| /guides/elements-mechanics-guide | 237 | 14 | 5.91% | 7.0 | 4.85% | 1.22 | witchspire elements | — |
| /guides/timberline-basin-guide | 206 | 10 | 4.85% | 7.1 | 4.85% | 1.00 | investigate the tower witchspire | — |
| /guides/best-coven-guide | 169 | 0 | 0.00% | 11.9 | 1.28% | 0.00 | witchspire best class | 改 title/description |
| /guides/main-quest-walkthrough | 156 | 2 | 1.28% | 16.0 | 1.28% | 1.00 | activate the bridge witchspire | — |
| /guides/coop-troubleshooting-guide | 120 | 2 | 1.67% | 8.0 | 4.85% | 0.34 | witchspire servers | 改 title/description |

