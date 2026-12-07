# Moonlight Peaks Wiki（moonlightpeakswiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-09 → 2026-12-06（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/money-guide | 9964 | 117 | 1.17% | 6.0 | 0.68% | 1.74 | moonlight peaks money making | — |
| /guides/gift-guide | 9690 | 131 | 1.35% | 7.1 | 0.68% | 2.00 | moonlight peaks gift guide | — |
| /guides/romance-guide | 9463 | 87 | 0.92% | 7.9 | 0.68% | 1.36 | can you date multiple people in moonlight peaks | — |
| /guides/quests-guide | 4435 | 30 | 0.68% | 9.4 | 0.68% | 1.00 | crest garden moonlight peaks | — |
| /guides/potions-guide | 4018 | 16 | 0.40% | 7.6 | 0.68% | 0.59 | moonlight peaks alter ego elixir | — |
| /guides/fishing-guide | 2030 | 10 | 0.49% | 7.7 | 0.68% | 0.73 | moonlight peaks fish | — |
| /guides/advanced-guide | 1911 | 16 | 0.84% | 11.3 | — | — | moonlight peaks tips | 样本不足 |
| / | 1752 | 6 | 0.34% | 8.3 | 0.68% | 0.51 | moonlight peaks wiki | — |
| /guides | 250 | 4 | 1.60% | 12.3 | — | — | moonlight peaks guide | 样本不足 |
| /guides/cooking-recipes-guide | 243 | 5 | 2.06% | 5.1 | 0.68% | 3.04 | moonlight peaks schnaps herstellen | — |
| /guides/mining-guide | 155 | 1 | 0.65% | 6.4 | 0.68% | 0.95 | — | — |

