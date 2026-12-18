# Godzilla: Destroy All Monsters Melee Remastered Wiki（godzillameleewiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-20 → 2026-12-17（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/controls-guide | 13011 | 466 | 3.58% | 5.4 | 3.56% | 1.01 | godzilla destroy all monsters melee remastered controls | — |
| /guides/tier-list-guide | 6761 | 259 | 3.83% | 5.5 | 3.56% | 1.08 | godzilla destroy all monsters melee remastered tier list | — |
| /guides/stages-guide | 5799 | 103 | 1.78% | 4.8 | 3.56% | 0.50 | what are the two largest cities in godzilla destroy all monsters melee remastered | 改 title/description |
| /guides/faq-content | 695 | 1 | 0.14% | 7.2 | 3.56% | 0.04 | godzilla destroy all monsters melee remastered tournament mode | 改 title/description |
| / | 365 | 13 | 3.56% | 7.8 | 3.56% | 1.00 | godzilla destroy all monsters melee remastered wiki | — |

