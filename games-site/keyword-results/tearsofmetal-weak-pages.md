# Tears of Metal Wiki（tearsofmetalwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-20 → 2026-12-17（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/brienne-build-guide | 514 | 14 | 2.72% | 7.0 | 2.22% | 1.23 | tears of metal brienne build | — |
| /guides/ruadh-build-guide | 440 | 12 | 2.73% | 6.9 | 2.22% | 1.23 | tears of metal ruadh | — |
| /guides/boss-guide | 409 | 4 | 0.98% | 8.1 | 2.22% | 0.44 | tears of metal bosses | 改 title/description |
| /guides/beginner-guide | 394 | 2 | 0.51% | 18.6 | 1.22% | 0.42 | tears of metal wiki | 改 title/description |
| /guides/heroes-tier-list | 390 | 23 | 5.90% | 13.3 | 1.22% | 4.84 | tears of metal best character | — |
| /tier-list | 328 | 4 | 1.22% | 14.3 | 1.22% | 1.00 | tears of metal wiki | — |
| /guides/equipment-guide | 290 | 17 | 5.86% | 9.4 | 2.22% | 2.64 | tiers of metal | — |
| /guides/multiplayer-connection-fix-guide | 225 | 5 | 2.22% | 6.5 | 2.22% | 1.00 | tears of metal crossplay | — |
| /guides/village-upgrade-guide | 185 | 4 | 2.16% | 9.3 | 2.22% | 0.97 | tears of metal wiki | — |
| /guides/save-system-guide | 160 | 3 | 1.88% | 7.2 | 2.22% | 0.84 | how long is a run | — |

