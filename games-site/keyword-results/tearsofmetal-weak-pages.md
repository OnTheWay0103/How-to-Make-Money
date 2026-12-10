# Tears of Metal Wiki（tearsofmetalwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-12 → 2026-12-09（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/boss-guide | 412 | 5 | 1.21% | 7.7 | 2.39% | 0.51 | tears of metal bosses | — |
| /guides/brienne-build-guide | 402 | 13 | 3.23% | 7.7 | 2.39% | 1.35 | tears of metal brienne build | — |
| /guides/heroes-tier-list | 362 | 20 | 5.52% | 12.5 | 1.03% | 5.36 | tears of metal best character | — |
| /guides/ruadh-build-guide | 359 | 14 | 3.90% | 6.0 | 2.39% | 1.63 | tears of metal ruadh build | — |
| /guides/beginner-guide | 312 | 1 | 0.32% | 18.1 | 1.03% | 0.31 | tears of metal wiki | 改 title/description |
| /tier-list | 291 | 3 | 1.03% | 14.0 | 1.03% | 1.00 | tears of metal wiki | — |
| /guides/equipment-guide | 217 | 13 | 5.99% | 9.5 | 2.39% | 2.50 | tiers of metal | — |
| /guides/multiplayer-connection-fix-guide | 209 | 5 | 2.39% | 6.5 | 2.39% | 1.00 | tears of metal crossplay | — |
| /guides/save-system-guide | 168 | 3 | 1.79% | 6.6 | 2.39% | 0.75 | how long is a run | — |
| /guides/village-upgrade-guide | 144 | 3 | 2.08% | 8.6 | 2.39% | 0.87 | — | — |

