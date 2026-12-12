# Godzilla: Destroy All Monsters Melee Remastered Wiki（godzillameleewiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-14 → 2026-12-11（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/controls-guide | 12633 | 463 | 3.67% | 5.6 | 3.27% | 1.12 | godzilla destroy all monsters melee remastered controls | — |
| /guides/tier-list-guide | 5559 | 251 | 4.52% | 5.6 | 3.27% | 1.38 | godzilla destroy all monsters melee remastered tier list | — |
| /guides/stages-guide | 4233 | 88 | 2.08% | 5.2 | 3.27% | 0.64 | what are the two largest cities in godzilla destroy all monsters melee remastered | — |
| /guides/faq-content | 632 | 1 | 0.16% | 7.4 | 3.27% | 0.05 | godzilla destroy all monsters melee remastered tournament mode | 改 title/description |
| / | 398 | 13 | 3.27% | 8.0 | 3.27% | 1.00 | godzilla destroy all monsters melee remastered wiki | — |

