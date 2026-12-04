# Beast of Reincarnation Wiki（beastreincarnationwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-06 → 2026-12-03（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/endgame-post-game-guide | 1249 | 6 | 0.48% | 5.8 | 0.24% | 2.00 | beast of reincarnation new game plus | — |
| /guides/secrets-collectibles-guide | 268 | 9 | 3.36% | 8.4 | 0.24% | 13.98 | beast of reincarnation collectibles | — |
| /guides/bloom-arts-guide | 192 | 2 | 1.04% | 17.3 | — | — | petals of reincarnation bloom | 样本不足 |
| /guides/koo-rapport-guide | 118 | 0 | 0.00% | 6.2 | 0.24% | 0.00 | what does increasing the bond level do in beast of reincarnation | 改 title/description |
| / | 110 | 2 | 1.82% | 12.6 | — | — | beast of reincarnation wiki | 样本不足 |
| /guides/difficulty-modes-guide | 106 | 0 | 0.00% | 5.8 | 0.24% | 0.00 | beast of reincarnation | 改 title/description |

