# Moonlight Peaks Wiki（moonlightpeakswiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-18 → 2026-12-15（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/gift-guide | 9947 | 135 | 1.36% | 7.6 | 0.84% | 1.61 | moonlight peaks gift guide | — |
| /guides/romance-guide | 9248 | 78 | 0.84% | 8.2 | 0.84% | 1.00 | can you date multiple people in moonlight peaks | — |
| /guides/money-guide | 9144 | 105 | 1.15% | 6.3 | 0.84% | 1.36 | moonlight peaks money making | — |
| /guides/potions-guide | 4291 | 9 | 0.21% | 7.8 | 0.84% | 0.25 | moonlight peaks alter ego elixir | 改 title/description |
| /guides/beginner-guide | 2580 | 15 | 0.58% | 12.1 | 0.57% | 1.02 | moonlight peaks beginner tips | — |
| /guides/fishing-guide | 2114 | 9 | 0.43% | 8.2 | 0.84% | 0.50 | moonlight peaks fish | — |
| /guides/advanced-guide | 1977 | 11 | 0.56% | 12.2 | 0.57% | 0.98 | moonlight peaks tips | — |
| /tier-list | 457 | 2 | 0.44% | 12.2 | 0.57% | 0.77 | moonlight peaks best crops | — |
| /guides | 423 | 6 | 1.42% | 14.8 | 0.57% | 2.49 | moonlight peaks guide | — |
| /guides/cooking-recipes-guide | 243 | 3 | 1.23% | 5.3 | 0.84% | 1.46 | moonlight peaks schnaps herstellen | — |
| /guides/mining-guide | 164 | 1 | 0.61% | 6.5 | 0.84% | 0.72 | — | — |

