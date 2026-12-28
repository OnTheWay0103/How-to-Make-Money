# Big Walk Wiki（bigwalkwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-30 → 2026-12-27（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/multiplayer-coop-guide | 5868 | 6 | 0.10% | 9.8 | 0.52% | 0.20 | can you play big walk with 2 players | 改 title/description |
| /guides/controls-guide | 2979 | 28 | 0.94% | 7.2 | 0.52% | 1.80 | big walk controls | — |
| /guides/hidden-secrets-guide | 2922 | 43 | 1.47% | 8.5 | 0.52% | 2.82 | big walk what happens if you lose a gourd | — |
| /guides/puzzles-guide | 927 | 6 | 0.65% | 24.6 | 0.00% | — | big walk puzzles | — |
| /guides/beginner-guide | 781 | 1 | 0.13% | 18.8 | 0.51% | 0.25 | how to play big walk | 改 title/description |
| / | 392 | 2 | 0.51% | 12.6 | 0.51% | 1.00 | big walk wiki | — |
| /guides/island-exploration-guide | 297 | 2 | 0.67% | 15.6 | 0.51% | 1.32 | big walk island | — |
| /guides/tools-guide | 283 | 1 | 0.35% | 14.2 | 0.51% | 0.69 | laser pointer vs walkie talkie | — |
| /guides/how-long-to-beat | 266 | 0 | 0.00% | 8.2 | 0.52% | 0.00 | give an estimation | 改 title/description |
| /faq | 166 | 0 | 0.00% | 29.8 | 0.00% | — | big walk faq | — |
| /guides/walkthrough-guide | 137 | 0 | 0.00% | 24.9 | 0.00% | — | — | — |
| /tier-list | 108 | 2 | 1.85% | 11.0 | 0.51% | 3.63 | big walk puzzle tier list | — |

