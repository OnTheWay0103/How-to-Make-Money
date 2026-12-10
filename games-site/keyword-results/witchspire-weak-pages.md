# Witchspire Wiki（witchspirewiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-12 → 2026-12-09（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/hearth-upgrade-guide | 730 | 23 | 3.15% | 5.9 | 3.94% | 0.80 | witchspire best base location | — |
| /guides/crafting-guide | 485 | 9 | 1.86% | 13.3 | 1.30% | 1.43 | witchspire metal scrap | — |
| /guides/spell-gems-guide | 460 | 27 | 5.87% | 4.3 | 3.94% | 1.49 | witchspire spell gems | — |
| /guides | 424 | 5 | 1.18% | 23.8 | — | — | witchspire wiki | 样本不足 |
| / | 336 | 37 | 11.01% | 12.0 | 1.30% | 8.48 | witchspire wiki | — |
| /guides/beginner-guide | 284 | 1 | 0.35% | 19.3 | 1.30% | 0.27 | what does luck do witchspire | 改 title/description |
| /guides/elements-mechanics-guide | 237 | 13 | 5.49% | 7.0 | 3.94% | 1.39 | witchspire elements | — |
| /guides/timberline-basin-guide | 203 | 8 | 3.94% | 7.1 | 3.94% | 1.00 | investigate the tower witchspire | — |
| /guides/best-coven-guide | 175 | 1 | 0.57% | 12.0 | 1.30% | 0.44 | witchspire best class | 改 title/description |
| /guides/main-quest-walkthrough | 154 | 2 | 1.30% | 16.5 | 1.30% | 1.00 | activate the bridge witchspire | — |
| /guides/coop-troubleshooting-guide | 117 | 1 | 0.85% | 7.2 | 3.94% | 0.22 | witchspire servers | 改 title/description |

