# Moonlight Peaks Wiki（moonlightpeakswiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-21 → 2026-12-18（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/romance-guide | 9133 | 71 | 0.78% | 8.2 | 0.78% | 1.00 | can you date multiple people in moonlight peaks | — |
| /guides/gift-guide | 8937 | 114 | 1.28% | 7.7 | 0.78% | 1.64 | moonlight peaks gifts | — |
| /guides/money-guide | 8726 | 101 | 1.16% | 6.3 | 0.78% | 1.49 | moonlight peaks money making | — |
| /guides/potions-guide | 4200 | 10 | 0.24% | 7.9 | 0.78% | 0.31 | moonlight peaks alter ego elixir | 改 title/description |
| /guides/beginner-guide | 2339 | 12 | 0.51% | 12.4 | 0.48% | 1.07 | moonlight peaks beginner tips | — |
| /guides/fishing-guide | 2011 | 7 | 0.35% | 8.4 | 0.78% | 0.45 | moonlight peaks fish | 改 title/description |
| /guides/advanced-guide | 1857 | 8 | 0.43% | 12.2 | 0.48% | 0.90 | moonlight peaks tips | — |
| /tier-list | 446 | 2 | 0.45% | 12.3 | 0.48% | 0.93 | moonlight peaks best crops | — |
| /guides | 419 | 6 | 1.43% | 15.1 | 0.48% | 2.98 | moonlight peaks guide | — |
| /guides/cooking-recipes-guide | 236 | 2 | 0.85% | 5.4 | 0.78% | 1.09 | moonlight peaks schnaps herstellen | — |
| /guides/mining-guide | 157 | 1 | 0.64% | 6.7 | 0.78% | 0.82 | — | — |

