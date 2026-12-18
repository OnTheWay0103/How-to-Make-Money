# Echoes of Mystralia Wiki（mystraliawiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-19 → 2026-12-16（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides | 676 | 7 | 1.04% | 12.7 | — | — | echoes of mystralia | 样本不足 |
| /guides/spell-crafting-guide | 377 | 12 | 3.18% | 8.9 | 3.18% | 1.00 | mages of mystralia spell crafting | — |
| /guides/echoes-of-mystralia-sequel-guide | 344 | 3 | 0.87% | 9.6 | 3.18% | 0.27 | mages of mystralia 2 | 改 title/description |
| /guides/best-spell-builds | 317 | 17 | 5.36% | 7.3 | 3.18% | 1.68 | echoes of mystralia best spells | — |
| /guides/beginner-guide | 284 | 2 | 0.70% | 16.8 | — | — | echoes of mystralia | 样本不足 |
| / | 227 | 3 | 1.32% | 21.2 | — | — | echoes of mystralia | 样本不足 |

