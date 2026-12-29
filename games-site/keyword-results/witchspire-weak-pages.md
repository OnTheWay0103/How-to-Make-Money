# Witchspire Wiki（witchspirewiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-01 → 2026-12-28（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/hearth-upgrade-guide | 921 | 24 | 2.61% | 6.0 | 4.20% | 0.62 | witchspire best base location | — |
| /guides/crafting-guide | 556 | 8 | 1.44% | 12.9 | 0.60% | 2.40 | witchspire metal scrap | — |
| /guides/spell-gems-guide | 492 | 24 | 4.88% | 5.2 | 4.20% | 1.16 | witchspire spell gems | — |
| / | 318 | 34 | 10.69% | 12.4 | 0.60% | 17.81 | witchspire wiki | — |
| /guides | 300 | 2 | 0.67% | 27.2 | — | — | witchspire wiki | 样本不足 |
| /guides/main-quest-walkthrough | 292 | 2 | 0.68% | 12.9 | 0.60% | 1.14 | activate the bridge witchspire | — |
| /guides/elements-mechanics-guide | 251 | 14 | 5.58% | 6.9 | 4.20% | 1.33 | witchspire elements | — |
| /guides/timberline-basin-guide | 227 | 8 | 3.52% | 6.0 | 4.20% | 0.84 | timberline basin witchspire | — |
| /guides/beginner-guide | 227 | 1 | 0.44% | 17.6 | 0.60% | 0.73 | witchspire wiki | — |
| /guides/best-coven-guide | 194 | 1 | 0.52% | 11.3 | 0.60% | 0.86 | witchspire best class | — |
| /guides/coop-troubleshooting-guide | 179 | 0 | 0.00% | 6.7 | 4.20% | 0.00 | witchspire servers | 改 title/description |
| /faq | 146 | 0 | 0.00% | 11.3 | 0.60% | 0.00 | witchspire wiki | 改 title/description |
| /guides/tier-list | 137 | 10 | 7.30% | 6.6 | 4.20% | 1.74 | witchspire familiars tier list | — |

