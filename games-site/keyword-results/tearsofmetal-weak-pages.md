# Tears of Metal Wiki（tearsofmetalwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-21 → 2026-12-18（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/brienne-build-guide | 523 | 15 | 2.87% | 6.9 | 2.14% | 1.34 | tears of metal brienne build | — |
| /guides/ruadh-build-guide | 436 | 12 | 2.75% | 6.9 | 2.14% | 1.29 | tears of metal ruadh | — |
| /guides/boss-guide | 410 | 4 | 0.98% | 8.1 | 2.14% | 0.46 | tears of metal bosses | 改 title/description |
| /guides/heroes-tier-list | 395 | 23 | 5.82% | 13.2 | 1.19% | 4.88 | tears of metal best character | — |
| /guides/beginner-guide | 391 | 2 | 0.51% | 18.9 | 1.19% | 0.43 | tears of metal wiki | 改 title/description |
| /tier-list | 335 | 4 | 1.19% | 14.2 | 1.19% | 1.00 | tears of metal wiki | — |
| /guides/equipment-guide | 291 | 17 | 5.84% | 9.3 | 2.14% | 2.73 | tiers of metal | — |
| /guides/multiplayer-connection-fix-guide | 231 | 5 | 2.16% | 6.5 | 2.14% | 1.01 | tears of metal crossplay | — |
| /guides/village-upgrade-guide | 187 | 4 | 2.14% | 9.3 | 2.14% | 1.00 | tears of metal wiki | — |
| /guides/save-system-guide | 165 | 3 | 1.82% | 7.3 | 2.14% | 0.85 | how long is a run | — |
| /faq | 102 | 0 | 0.00% | 6.7 | 2.14% | 0.00 | tears of metal wiki | 改 title/description |
| /guides | 102 | 0 | 0.00% | 6.7 | 2.14% | 0.00 | tears of metal wiki | 改 title/description |

