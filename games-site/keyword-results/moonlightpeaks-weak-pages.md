# Moonlight Peaks Wiki（moonlightpeakswiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-23 → 2026-12-20（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/romance-guide | 8950 | 65 | 0.73% | 8.2 | 0.73% | 1.00 | can you date multiple people in moonlight peaks | — |
| /guides/money-guide | 8626 | 97 | 1.12% | 6.3 | 0.73% | 1.55 | moonlight peaks money making | — |
| /guides/gift-guide | 8259 | 100 | 1.21% | 7.8 | 0.73% | 1.67 | moonlight peaks gifts | — |
| /guides/potions-guide | 4234 | 8 | 0.19% | 7.9 | 0.73% | 0.26 | moonlight peaks alter ego elixir | 改 title/description |
| /guides/beginner-guide | 2167 | 9 | 0.42% | 12.7 | 0.46% | 0.90 | moonlight peaks beginner tips | — |
| /guides/fishing-guide | 2073 | 9 | 0.43% | 8.4 | 0.73% | 0.60 | moonlight peaks fish | — |
| /guides/advanced-guide | 1740 | 8 | 0.46% | 12.5 | 0.46% | 1.00 | moonlight peaks tips | — |
| / | 1241 | 7 | 0.56% | 11.2 | 0.46% | 1.23 | moonlight peaks wiki | — |
| /guides | 460 | 7 | 1.52% | 15.5 | 0.46% | 3.31 | moonlight peaks guide | — |
| /tier-list | 445 | 1 | 0.22% | 12.4 | 0.46% | 0.49 | moonlight peaks best crops | 改 title/description |
| /guides/cooking-recipes-guide | 240 | 2 | 0.83% | 5.7 | 0.73% | 1.15 | gazpacho moonlight peaks | — |
| /guides/mining-guide | 167 | 1 | 0.60% | 6.8 | 0.73% | 0.82 | how to mine moonlight | — |

