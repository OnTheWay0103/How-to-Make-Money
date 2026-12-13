# VOID/BREAKER Wiki（voidbreakerwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-15 → 2026-12-12（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/beginner-guide | 7942 | 145 | 1.83% | 5.8 | 2.91% | 0.63 | void breaker guide | — |
| / | 2170 | 69 | 3.18% | 8.4 | 2.91% | 1.09 | void breaker wiki | — |
| /guides/bosses-guide | 1068 | 35 | 3.28% | 5.2 | 2.91% | 1.13 | how do you kill it | — |
| /guides/achievements-guide | 824 | 24 | 2.91% | 6.9 | 2.91% | 1.00 | void breaker trophy guide | — |
| /guides/faq | 749 | 3 | 0.40% | 7.2 | 2.91% | 0.14 | is void breaker multiplayer | 改 title/description |

