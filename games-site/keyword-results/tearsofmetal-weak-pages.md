# Tears of Metal Wiki（tearsofmetalwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-17 → 2026-12-14（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/brienne-build-guide | 471 | 14 | 2.97% | 7.2 | 2.78% | 1.07 | tears of metal brienne build | — |
| /guides/ruadh-build-guide | 423 | 13 | 3.07% | 6.8 | 2.78% | 1.11 | tears of metal ruadh | — |
| /guides/boss-guide | 399 | 5 | 1.25% | 7.9 | 2.78% | 0.45 | tears of metal bosses | 改 title/description |
| /guides/beginner-guide | 385 | 2 | 0.52% | 18.6 | 1.23% | 0.42 | tears of metal wiki | 改 title/description |
| /guides/heroes-tier-list | 382 | 25 | 6.54% | 13.1 | 1.23% | 5.30 | tears of metal best character | — |
| /tier-list | 324 | 4 | 1.23% | 14.2 | 1.23% | 1.00 | tears of metal wiki | — |
| /guides/equipment-guide | 276 | 17 | 6.16% | 9.4 | 2.78% | 2.22 | tiers of metal | — |
| /guides/multiplayer-connection-fix-guide | 225 | 5 | 2.22% | 6.5 | 2.78% | 0.80 | tears of metal crossplay | — |
| /guides/village-upgrade-guide | 180 | 5 | 2.78% | 9.2 | 2.78% | 1.00 | tears of metal wiki | — |
| /guides/save-system-guide | 158 | 3 | 1.90% | 6.7 | 2.78% | 0.68 | how long is a run | — |

