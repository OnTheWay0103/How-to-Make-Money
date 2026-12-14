# Tears of Metal Wiki（tearsofmetalwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-16 → 2026-12-13（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/character-unlock-guide | 646 | 17 | 2.63% | 11.2 | 1.78% | 1.48 | tears of metal how to unlock characters | — |
| /guides/brienne-build-guide | 451 | 13 | 2.88% | 7.3 | 2.88% | 1.00 | tears of metal brienne build | — |
| /guides/boss-guide | 430 | 5 | 1.16% | 7.8 | 2.88% | 0.40 | tears of metal bosses | 改 title/description |
| /guides/ruadh-build-guide | 411 | 13 | 3.16% | 6.9 | 2.88% | 1.10 | tears of metal ruadh | — |
| /guides/heroes-tier-list | 383 | 20 | 5.22% | 12.9 | 1.78% | 2.93 | tears of metal best character | — |
| /guides/beginner-guide | 370 | 2 | 0.54% | 19.1 | 1.78% | 0.30 | tears of metal wiki | 改 title/description |
| /tier-list | 322 | 3 | 0.93% | 14.1 | 1.78% | 0.52 | tears of metal wiki | — |
| /guides/equipment-guide | 252 | 14 | 5.56% | 9.7 | 2.88% | 1.93 | tiers of metal | — |
| /guides/multiplayer-connection-fix-guide | 221 | 5 | 2.26% | 6.4 | 2.88% | 0.78 | tears of metal crossplay | — |
| /guides/village-upgrade-guide | 171 | 5 | 2.92% | 9.5 | 2.88% | 1.01 | tears of metal wiki | — |
| /guides/save-system-guide | 156 | 3 | 1.92% | 6.8 | 2.88% | 0.67 | how long is a run | — |

