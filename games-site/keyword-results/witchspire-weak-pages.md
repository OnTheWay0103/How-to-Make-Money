# Witchspire Wiki（witchspirewiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-03 → 2026-12-30（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/hearth-upgrade-guide | 1052 | 27 | 2.57% | 6.0 | 4.03% | 0.64 | witchspire best base location | — |
| /guides/crafting-guide | 599 | 7 | 1.17% | 11.3 | 0.97% | 1.21 | witchspire metal scrap | — |
| /guides/spell-gems-guide | 561 | 32 | 5.70% | 5.2 | 4.03% | 1.41 | witchspire spell gems | — |
| /guides/main-quest-walkthrough | 393 | 3 | 0.76% | 11.4 | 0.97% | 0.79 | activate the bridge witchspire | — |
| / | 310 | 36 | 11.61% | 11.3 | 0.97% | 12.02 | witchspire wiki | — |
| /guides/elements-mechanics-guide | 272 | 13 | 4.78% | 6.8 | 4.03% | 1.19 | witchspire elements | — |
| /guides | 268 | 2 | 0.75% | 24.9 | — | — | witchspire wiki | 样本不足 |
| /guides/timberline-basin-guide | 248 | 10 | 4.03% | 5.7 | 4.03% | 1.00 | timberline basin witchspire | — |
| /guides/beginner-guide | 231 | 1 | 0.43% | 15.8 | 0.97% | 0.45 | witchspire wiki | 改 title/description |
| /guides/coop-troubleshooting-guide | 200 | 0 | 0.00% | 6.2 | 4.03% | 0.00 | witchspire servers | 改 title/description |
| /guides/tier-list | 193 | 13 | 6.74% | 6.9 | 4.03% | 1.67 | witchspire familiars tier list | — |
| /guides/best-coven-guide | 182 | 1 | 0.55% | 10.0 | 4.03% | 0.14 | witchspire best class | 改 title/description |

