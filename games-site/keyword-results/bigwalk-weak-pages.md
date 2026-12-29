# Big Walk Wiki（bigwalkwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-01 → 2026-12-28（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/multiplayer-coop-guide | 5954 | 5 | 0.08% | 9.8 | 0.54% | 0.16 | can you play big walk with 2 players | 改 title/description |
| /guides/controls-guide | 3037 | 30 | 0.99% | 7.1 | 0.54% | 1.84 | big walk controls | — |
| /guides/hidden-secrets-guide | 2915 | 46 | 1.58% | 8.5 | 0.54% | 2.94 | big walk what happens if you lose a gourd | — |
| /guides/puzzles-guide | 868 | 6 | 0.69% | 24.9 | 0.00% | — | big walk puzzles | — |
| /guides/beginner-guide | 768 | 1 | 0.13% | 19.0 | 0.37% | 0.35 | big walk how to play | 改 title/description |
| / | 371 | 1 | 0.27% | 12.7 | 0.37% | 0.72 | big walk wiki | — |
| /guides/island-exploration-guide | 301 | 2 | 0.66% | 15.3 | 0.37% | 1.77 | big walk island | — |
| /guides/tools-guide | 267 | 1 | 0.37% | 14.7 | 0.37% | 1.00 | laser pointer vs walkie talkie | — |
| /guides/how-long-to-beat | 264 | 0 | 0.00% | 8.2 | 0.54% | 0.00 | give an estimation | 改 title/description |
| /faq | 164 | 0 | 0.00% | 29.3 | 0.00% | — | big walk faq | — |
| /guides/walkthrough-guide | 132 | 0 | 0.00% | 25.6 | 0.00% | — | — | — |
| /tier-list | 106 | 2 | 1.89% | 11.1 | 0.37% | 5.04 | big walk puzzle tier list | — |

