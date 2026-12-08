# Tears of Metal Wiki（tearsofmetalwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-09 → 2026-12-06（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| / | 2102 | 50 | 2.38% | 9.4 | 2.56% | 0.93 | tears of metal | — |
| /guides/best-builds | 629 | 15 | 2.38% | 9.5 | 2.56% | 0.93 | tears of metal builds | — |
| /guides/character-unlock-guide | 454 | 15 | 3.30% | 9.3 | 2.56% | 1.29 | tears of metal how to unlock characters | — |
| /guides/brienne-build-guide | 386 | 14 | 3.63% | 6.3 | 2.56% | 1.41 | tears of metal brienne build | — |
| /guides/boss-guide | 379 | 7 | 1.85% | 7.2 | 2.56% | 0.72 | tears of metal banshee | — |
| /guides/ruadh-build-guide | 340 | 13 | 3.82% | 5.4 | 2.56% | 1.49 | tears of metal ruadh | — |
| /guides/heroes-tier-list | 334 | 20 | 5.99% | 9.6 | 2.56% | 2.34 | tears of metal best character | — |
| /tier-list | 270 | 4 | 1.48% | 12.0 | — | — | tears of metal wiki | 样本不足 |
| /guides/beginner-guide | 260 | 1 | 0.38% | 14.0 | — | — | tears of metal wiki | 样本不足 |
| /guides/multiplayer-connection-fix-guide | 195 | 5 | 2.56% | 5.8 | 2.56% | 1.00 | tears of metal crossplay | — |
| /guides/equipment-guide | 193 | 13 | 6.74% | 8.6 | 2.56% | 2.63 | tiers of metal | — |
| /guides/save-system-guide | 160 | 3 | 1.88% | 5.9 | 2.56% | 0.73 | — | — |
| /guides/village-upgrade-guide | 141 | 3 | 2.13% | 8.0 | 2.56% | 0.83 | — | — |

