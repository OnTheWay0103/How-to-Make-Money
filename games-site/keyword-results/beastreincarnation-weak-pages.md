# Beast of Reincarnation Wiki（beastreincarnationwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-10-06 → 2026-11-02（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/endgame-post-game-guide | 974 | 8 | 0.82% | 7.2 | 0.82% | 1.00 | beast of reincarnation new game plus | — |
| /guides/secrets-collectibles-guide | 232 | 10 | 4.31% | 7.2 | 0.82% | 5.25 | beast of reincarnation secrets | — |
| /guides | 188 | 0 | 0.00% | 8.5 | 0.82% | 0.00 | beast of reincarnation walkthrough | 改 title/description |
| /guides/faq | 102 | 0 | 0.00% | 7.8 | 0.82% | 0.00 | what does increasing the bond level do in beast of reincarnation | 改 title/description |
| / | 101 | 2 | 1.98% | 9.9 | 0.82% | 2.41 | beast of reincarnation wiki | — |

