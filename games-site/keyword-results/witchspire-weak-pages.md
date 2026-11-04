# Witchspire Wiki（witchspirewiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-10-06 → 2026-11-02（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/hearth-upgrade-guide | 1082 | 30 | 2.77% | 5.4 | 2.77% | 1.00 | witchspire best base location | — |
| / | 730 | 135 | 18.49% | 5.1 | 2.77% | 6.67 | witchspire wiki | — |
| /guides | 269 | 0 | 0.00% | 13.9 | — | — | witchspire wiki | 样本不足 |
| /guides/main-quest-walkthrough | 255 | 0 | 0.00% | 11.7 | — | — | witchspire investigate the tower | 样本不足 |
| /guides/crafting-guide | 230 | 11 | 4.78% | 6.7 | 2.77% | 1.72 | potion of might witchspire | — |
| /guides/best-coven-guide | 230 | 1 | 0.43% | 8.1 | 2.77% | 0.16 | witchspire best class | 改 title/description |
| /guides/elements-mechanics-guide | 165 | 4 | 2.42% | 7.4 | 2.77% | 0.87 | witchspire elements | — |
| /guides/timberline-basin-guide | 143 | 8 | 5.59% | 6.2 | 2.77% | 2.02 | witchspire timberline basin | — |
| /faq | 126 | 0 | 0.00% | 7.3 | 2.77% | 0.00 | witchspire wiki | 改 title/description |

