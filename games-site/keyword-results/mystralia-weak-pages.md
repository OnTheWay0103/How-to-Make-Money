# Echoes of Mystralia Wiki（mystraliawiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-30 → 2026-12-27（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides | 681 | 10 | 1.47% | 11.4 | 1.02% | 1.43 | echoes of mystralia | — |
| /guides/spell-crafting-guide | 463 | 12 | 2.59% | 8.1 | 2.59% | 1.00 | echoes of mystralia spells | — |
| /guides/echoes-of-mystralia-sequel-guide | 416 | 4 | 0.96% | 8.2 | 2.59% | 0.37 | mages of mystralia 2 | 改 title/description |
| /guides/best-spell-builds | 330 | 15 | 4.55% | 6.9 | 2.59% | 1.75 | echoes of mystralia best spells | — |
| /guides/beginner-guide | 293 | 3 | 1.02% | 14.0 | 1.02% | 1.00 | echoes of mystralia | — |
| / | 207 | 2 | 0.97% | 18.7 | 1.02% | 0.94 | echoes of mystralia | — |

