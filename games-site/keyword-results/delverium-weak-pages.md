# Delverium Wiki（delveriumwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-10-06 → 2026-11-02（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| / | 875 | 26 | 2.97% | 7.5 | 2.97% | 1.00 | delverium | — |
| /guides/boss-guide | 338 | 32 | 9.47% | 4.1 | 2.97% | 3.19 | delverium bosses | — |
| /guides/progression-guide | 241 | 14 | 5.81% | 7.2 | 2.97% | 1.95 | delverium wiki | — |
| /guides | 164 | 3 | 1.83% | 6.9 | 2.97% | 0.62 | delverium wiki | — |
| /guides/release-date-ea-guide | 125 | 0 | 0.00% | 6.0 | 2.97% | 0.00 | delverium switch | 改 title/description |

