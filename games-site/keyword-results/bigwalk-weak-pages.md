# Big Walk Wiki（bigwalkwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-28 → 2026-12-25（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/hidden-secrets-guide | 2813 | 40 | 1.42% | 8.7 | 1.00% | 1.42 | big walk what happens if you lose a gourd | — |
| /guides/controls-guide | 2802 | 28 | 1.00% | 7.3 | 1.00% | 1.00 | big walk controls | — |
| /guides/puzzles-guide | 923 | 6 | 0.65% | 24.8 | 0.00% | — | big walk puzzles | — |
| /guides/beginner-guide | 760 | 1 | 0.13% | 19.3 | 0.36% | 0.37 | how to play big walk | 改 title/description |
| / | 382 | 3 | 0.79% | 12.7 | 0.36% | 2.21 | big walk wiki | — |
| /guides/island-exploration-guide | 288 | 1 | 0.35% | 15.9 | 0.36% | 0.98 | big walk island | — |
| /guides/tools-guide | 281 | 1 | 0.36% | 14.1 | 0.36% | 1.00 | laser pointer vs walkie talkie | — |
| /guides/how-long-to-beat | 254 | 0 | 0.00% | 8.1 | 1.00% | 0.00 | give an estimation | 改 title/description |
| /faq | 159 | 0 | 0.00% | 32.4 | 0.00% | — | big walk faq | — |
| /guides/walkthrough-guide | 134 | 0 | 0.00% | 25.2 | 0.00% | — | — | — |
| /tier-list | 101 | 1 | 0.99% | 11.4 | 0.36% | 2.78 | big walk puzzle tier list | — |

