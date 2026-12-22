# Tears of Metal Wiki（tearsofmetalwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-24 → 2026-12-21（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/best-builds | 979 | 22 | 2.25% | 10.0 | 2.34% | 0.96 | tears of metal best build | — |
| /guides/brienne-build-guide | 569 | 15 | 2.64% | 6.9 | 2.34% | 1.13 | tears of metal brienne build | — |
| /guides/boss-guide | 418 | 4 | 0.96% | 8.2 | 2.34% | 0.41 | tears of metal bosses | 改 title/description |
| /guides/heroes-tier-list | 417 | 25 | 6.00% | 12.8 | 1.21% | 4.95 | tears of metal tier list | — |
| /guides/ruadh-build-guide | 411 | 10 | 2.43% | 7.0 | 2.34% | 1.04 | tears of metal ruadh | — |
| /guides/beginner-guide | 401 | 2 | 0.50% | 18.2 | 1.21% | 0.41 | tears of metal wiki | 改 title/description |
| /tier-list | 330 | 4 | 1.21% | 14.2 | 1.21% | 1.00 | tears of metal wiki | — |
| /guides/equipment-guide | 291 | 17 | 5.84% | 9.3 | 2.34% | 2.50 | tiers of metal | — |
| /guides/multiplayer-connection-fix-guide | 247 | 6 | 2.43% | 6.5 | 2.34% | 1.04 | tears of metal crossplay | — |
| /guides/village-upgrade-guide | 220 | 4 | 1.82% | 9.0 | 2.34% | 0.78 | tears of metal wiki | — |
| /guides/save-system-guide | 168 | 3 | 1.79% | 7.2 | 2.34% | 0.76 | how long is a run | — |

