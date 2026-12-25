# Tears of Metal Wiki（tearsofmetalwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-27 → 2026-12-24（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/best-builds | 1042 | 20 | 1.92% | 9.8 | 2.26% | 0.85 | tears of metal best build | — |
| /guides/character-unlock-guide | 972 | 22 | 2.26% | 9.6 | 2.26% | 1.00 | tears of metal how to unlock characters | — |
| /guides/brienne-build-guide | 611 | 16 | 2.62% | 6.7 | 2.26% | 1.16 | tears of metal brienne build | — |
| /guides/heroes-tier-list | 444 | 25 | 5.63% | 12.2 | 1.45% | 3.87 | tears of metal tier list | — |
| /guides/boss-guide | 439 | 4 | 0.91% | 8.1 | 2.26% | 0.40 | tears of metal bosses | 改 title/description |
| /guides/ruadh-build-guide | 438 | 12 | 2.74% | 6.8 | 2.26% | 1.21 | tears of metal ruadh | — |
| /guides/beginner-guide | 407 | 2 | 0.49% | 17.6 | 1.45% | 0.34 | tears of metal wiki | 改 title/description |
| /tier-list | 344 | 5 | 1.45% | 13.7 | 1.45% | 1.00 | tears of metal wiki | — |
| /guides/equipment-guide | 281 | 18 | 6.41% | 9.3 | 2.26% | 2.83 | tiers of metal | — |
| /guides/multiplayer-connection-fix-guide | 249 | 6 | 2.41% | 6.6 | 2.26% | 1.06 | tears of metal crossplay | — |
| /guides/village-upgrade-guide | 236 | 4 | 1.69% | 8.9 | 2.26% | 0.75 | tears of metal wiki | — |
| /guides/save-system-guide | 167 | 3 | 1.80% | 7.2 | 2.26% | 0.79 | how long is a run | — |

