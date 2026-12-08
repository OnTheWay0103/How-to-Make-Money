# Expeditions: Samurai Wiki（expeditionssamuraiwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-10 → 2026-12-07（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/best-builds-guide | 567 | 27 | 4.76% | 6.4 | 3.71% | 1.28 | best abilities | — |
| /guides/classes-guide | 512 | 27 | 5.27% | 6.9 | 3.71% | 1.42 | expeditions rome classes | — |
| / | 455 | 20 | 4.40% | 8.2 | 3.71% | 1.18 | expeditions samurai | — |
| /guides/romance-guide | 415 | 42 | 10.12% | 5.1 | 3.71% | 2.73 | expeditions samurai romance | — |
| /guides | 237 | 6 | 2.53% | 6.2 | 3.71% | 0.68 | expeditions samurai wiki | — |
| /guides/beginner-guide | 142 | 4 | 2.82% | 6.3 | 3.71% | 0.76 | samurai how to start | — |
| /guides/mistakes-to-avoid-guide | 132 | 4 | 3.03% | 6.5 | 3.71% | 0.82 | expeditions samurai reddit | — |
| /tier-list | 123 | 7 | 5.69% | 6.0 | 3.71% | 1.53 | expeditions samurai companions | — |
| /guides/coop-multiplayer-guide | 123 | 2 | 1.63% | 6.9 | 3.71% | 0.44 | how to start coop | 改 title/description |
| /guides/stealth-guide | 117 | 0 | 0.00% | 7.3 | 3.71% | 0.00 | semurai staging obscure phrase 2026 | 改 title/description |

