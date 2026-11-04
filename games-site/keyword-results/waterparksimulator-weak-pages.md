# Waterpark Simulator Wiki（waterparksimulatorwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-10-06 → 2026-11-02（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/staff-management-guide | 6474 | 100 | 1.54% | 5.2 | 1.56% | 0.99 | waterpark simulator star employees | — |
| /guides/hidden-content-easter-eggs-guide | 2456 | 115 | 4.68% | 4.7 | 1.56% | 3.00 | waterpark simulator easter eggs | — |
| /guides/controls-guide | 2079 | 16 | 0.77% | 6.0 | 1.56% | 0.49 | royal hammer waterpark simulator | 改 title/description |
| /guides/museum-questline-guide | 1970 | 49 | 2.49% | 6.0 | 1.56% | 1.59 | waterpark simulator museum | — |
| /guides/park-design-layout-guide | 1812 | 53 | 2.92% | 7.2 | 1.56% | 1.87 | waterpark simulator park ideas | — |
| /guides/beginner-guide | 1452 | 9 | 0.62% | 6.2 | 1.56% | 0.40 | waterpark simulator panicking guests | 改 title/description |
| / | 1320 | 32 | 2.42% | 6.5 | 1.56% | 1.55 | waterpark simulator wiki | — |
| /guides/research-tree-guide | 887 | 14 | 1.58% | 5.5 | 1.56% | 1.01 | waterpark simulator research tree | — |
| /guides/visitor-problems-guide | 429 | 3 | 0.70% | 7.0 | 1.56% | 0.45 | — | 改 title/description |
| /guides | 424 | 10 | 2.36% | 6.4 | 1.56% | 1.51 | waterpark simulator wiki | — |
| /tier-list | 220 | 3 | 1.36% | 4.9 | 1.56% | 0.87 | waterpark simulator wiki | — |
| /guides/endgame-guide | 180 | 2 | 1.11% | 7.1 | 1.56% | 0.71 | — | — |

