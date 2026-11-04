# Moonlight Peaks Wiki（moonlightpeakswiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-10-06 → 2026-11-02（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/money-guide | 12103 | 146 | 1.21% | 5.8 | 1.00% | 1.21 | moonlight peaks money making | — |
| /guides/romance-guide | 7298 | 73 | 1.00% | 7.4 | 1.00% | 1.00 | moonlight peaks dates | — |
| / | 5891 | 12 | 0.20% | 12.1 | — | — | moonlight peaks casino | 样本不足 |
| /guides/potions-guide | 3595 | 7 | 0.19% | 8.3 | 1.00% | 0.19 | moonlight peaks viktor alter ego elixir | 改 title/description |
| /guides/gift-guide | 3187 | 34 | 1.07% | 7.9 | 1.00% | 1.07 | moonlight peaks gift guide | — |
| /guides/beginner-guide | 3178 | 11 | 0.35% | 8.7 | 1.00% | 0.35 | how to play moonlight peaks | 改 title/description |
| /guides/fishing-guide | 1480 | 9 | 0.61% | 8.0 | 1.00% | 0.61 | goliath moonlight peaks | — |
| /guides | 227 | 3 | 1.32% | 8.6 | 1.00% | 1.32 | moonlight peaks stoney | — |
| /tier-list | 162 | 2 | 1.23% | 9.3 | 1.00% | 1.23 | moonlight peaks most profitable crops | — |
| /guides/mining-guide | 112 | 1 | 0.89% | 7.4 | 1.00% | 0.89 | no in a game | — |

