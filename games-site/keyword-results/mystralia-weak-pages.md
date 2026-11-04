# Echoes of Mystralia Wiki（mystraliawiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-10-06 → 2026-11-02（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides | 374 | 7 | 1.87% | 8.6 | 1.64% | 1.14 | echoes of mystralia | — |
| /guides/echoes-of-mystralia-sequel-guide | 353 | 5 | 1.42% | 7.1 | 1.64% | 0.86 | mages of mystralia 2 | — |
| /guides/spell-crafting-guide | 264 | 12 | 4.55% | 5.8 | 1.64% | 2.76 | mages of mystralia spell crafting | — |
| /guides/beginner-guide | 162 | 2 | 1.23% | 9.6 | 1.64% | 0.75 | echoes of mystralia wiki | — |
| / | 154 | 3 | 1.95% | 11.9 | — | — | echoes of mystralia | 样本不足 |

