# The Relic: First Guardian Wiki（relicfirstguardianwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-10-06 → 2026-11-02（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides | 1680 | 43 | 2.56% | 6.0 | 2.56% | 1.00 | the relic first guardian walkthrough | — |
| /guides/builds-guide | 454 | 4 | 0.88% | 6.2 | 2.56% | 0.34 | the relic first guardian character creation | 改 title/description |
| / | 418 | 10 | 2.39% | 7.8 | 2.56% | 0.93 | the relic first guardian | — |
| /guides/walkthrough | 399 | 14 | 3.51% | 8.3 | 2.56% | 1.37 | the relic first guardian walkthrough | — |
| /guides/upgrade-system | 375 | 3 | 0.80% | 6.1 | 2.56% | 0.31 | how to get relic shards in aa | 改 title/description |
| /guides/weapons-guide | 329 | 28 | 8.51% | 4.9 | 2.56% | 3.33 | the relic first guardian weapons | — |
| /guides/all-bosses-list | 270 | 14 | 5.19% | 4.6 | 2.56% | 2.03 | the relic first guardian all bosses | — |
| /guides/runes-guide | 170 | 1 | 0.59% | 7.8 | 2.56% | 0.23 | rune relic | 改 title/description |
| /guides/difficulty-guide | 152 | 5 | 3.29% | 5.4 | 2.56% | 1.29 | the relic first guardian difficulty settings | — |
| /guides/editions-preorder-guide | 151 | 0 | 0.00% | 8.0 | 2.56% | 0.00 | ps5 version | 改 title/description |
| /guides/resource-loot-guide | 134 | 0 | 0.00% | 8.4 | 2.56% | 0.00 | relic shard | 改 title/description |
| /tier-list | 123 | 12 | 9.76% | 7.1 | 2.56% | 3.81 | the relic first guardian wiki | — |
| /guides/controls-settings-guide | 121 | 5 | 4.13% | 5.8 | 2.56% | 1.61 | the relic first guardian specs | — |

