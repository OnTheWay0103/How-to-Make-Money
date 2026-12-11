# Tears of Metal Wiki（tearsofmetalwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-13 → 2026-12-10（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/character-unlock-guide | 611 | 16 | 2.62% | 11.4 | 1.80% | 1.46 | tears of metal how to unlock characters | — |
| /guides/boss-guide | 421 | 5 | 1.19% | 7.8 | 2.98% | 0.40 | tears of metal bosses | 改 title/description |
| /guides/ruadh-build-guide | 420 | 14 | 3.33% | 6.8 | 2.98% | 1.12 | tears of metal ruadh | — |
| /guides/brienne-build-guide | 411 | 14 | 3.41% | 7.6 | 2.98% | 1.14 | tears of metal brienne build | — |
| /guides/heroes-tier-list | 369 | 17 | 4.61% | 13.0 | 1.80% | 2.56 | tears of metal best character | — |
| /guides/beginner-guide | 353 | 1 | 0.28% | 19.6 | 1.80% | 0.16 | tears of metal wiki | 改 title/description |
| /tier-list | 308 | 3 | 0.97% | 14.1 | 1.80% | 0.54 | tears of metal wiki | — |
| /guides/equipment-guide | 245 | 13 | 5.31% | 10.0 | 2.98% | 1.78 | tiers of metal | — |
| /guides/multiplayer-connection-fix-guide | 213 | 5 | 2.35% | 6.5 | 2.98% | 0.79 | tears of metal crossplay | — |
| /guides/village-upgrade-guide | 168 | 5 | 2.98% | 9.2 | 2.98% | 1.00 | — | — |
| /guides/save-system-guide | 165 | 3 | 1.82% | 6.6 | 2.98% | 0.61 | how long is a run | — |

