# Tears of Metal Wiki（tearsofmetalwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-10 → 2026-12-07（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| / | 2017 | 44 | 2.18% | 9.4 | 2.63% | 0.83 | tears of metal | — |
| /guides/best-builds | 622 | 15 | 2.41% | 9.5 | 2.63% | 0.92 | tears of metal builds | — |
| /guides/character-unlock-guide | 446 | 14 | 3.14% | 9.4 | 2.63% | 1.19 | tears of metal how to unlock characters | — |
| /guides/brienne-build-guide | 373 | 13 | 3.49% | 6.3 | 2.63% | 1.32 | tears of metal brienne build | — |
| /guides/boss-guide | 369 | 5 | 1.36% | 7.3 | 2.63% | 0.51 | tears of metal banshee | — |
| /guides/ruadh-build-guide | 338 | 13 | 3.85% | 5.4 | 2.63% | 1.46 | tears of metal ruadh | — |
| /guides/heroes-tier-list | 324 | 20 | 6.17% | 9.8 | 2.63% | 2.35 | tears of metal best character | — |
| /tier-list | 266 | 4 | 1.50% | 12.1 | — | — | tears of metal wiki | 样本不足 |
| /guides/beginner-guide | 257 | 1 | 0.39% | 14.1 | — | — | tears of metal wiki | 样本不足 |
| /guides/equipment-guide | 192 | 13 | 6.77% | 8.6 | 2.63% | 2.57 | tiers of metal | — |
| /guides/multiplayer-connection-fix-guide | 190 | 5 | 2.63% | 5.8 | 2.63% | 1.00 | tears of metal crossplay | — |
| /guides/save-system-guide | 155 | 3 | 1.94% | 5.9 | 2.63% | 0.74 | — | — |
| /guides/village-upgrade-guide | 141 | 3 | 2.13% | 8.0 | 2.63% | 0.81 | — | — |

