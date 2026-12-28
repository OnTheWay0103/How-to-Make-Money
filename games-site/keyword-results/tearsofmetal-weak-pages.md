# Tears of Metal Wiki（tearsofmetalwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-29 → 2026-12-26（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/best-builds | 1087 | 21 | 1.93% | 9.7 | 2.31% | 0.84 | tears of metal best build | — |
| /guides/character-unlock-guide | 1082 | 24 | 2.22% | 9.4 | 2.31% | 0.96 | tears of metal how to unlock characters | — |
| /guides/brienne-build-guide | 686 | 20 | 2.92% | 6.4 | 2.31% | 1.26 | tears of metal brienne build | — |
| /guides/heroes-tier-list | 470 | 28 | 5.96% | 11.7 | 1.46% | 4.07 | tears of metal tier list | — |
| /guides/ruadh-build-guide | 462 | 13 | 2.81% | 6.8 | 2.31% | 1.22 | tears of metal ruadh build | — |
| /guides/boss-guide | 458 | 4 | 0.87% | 8.0 | 2.31% | 0.38 | tears of metal bosses | 改 title/description |
| /guides/beginner-guide | 417 | 2 | 0.48% | 17.2 | 1.46% | 0.33 | tears of metal wiki | 改 title/description |
| /tier-list | 342 | 5 | 1.46% | 13.8 | 1.46% | 1.00 | tears of metal wiki | — |
| /guides/equipment-guide | 281 | 15 | 5.34% | 9.3 | 2.31% | 2.31 | tears of metal wiki | — |
| /guides/multiplayer-connection-fix-guide | 260 | 6 | 2.31% | 6.7 | 2.31% | 1.00 | tears of metal crossplay | — |
| /guides/village-upgrade-guide | 248 | 4 | 1.61% | 8.6 | 2.31% | 0.70 | tears of metal wiki | — |
| /guides/save-system-guide | 173 | 4 | 2.31% | 7.0 | 2.31% | 1.00 | how long is a run | — |

