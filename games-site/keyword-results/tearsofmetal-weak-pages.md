# Tears of Metal Wiki（tearsofmetalwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-18 → 2026-12-15（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/brienne-build-guide | 484 | 14 | 2.89% | 7.2 | 2.27% | 1.27 | tears of metal brienne build | — |
| /guides/ruadh-build-guide | 429 | 13 | 3.03% | 6.9 | 2.27% | 1.33 | tears of metal ruadh | — |
| /guides/boss-guide | 409 | 5 | 1.22% | 7.9 | 2.27% | 0.54 | tears of metal bosses | — |
| /guides/beginner-guide | 390 | 2 | 0.51% | 18.6 | 1.23% | 0.42 | tears of metal wiki | 改 title/description |
| /guides/heroes-tier-list | 383 | 25 | 6.53% | 13.1 | 1.23% | 5.30 | tears of metal best character | — |
| /tier-list | 325 | 4 | 1.23% | 14.2 | 1.23% | 1.00 | tears of metal wiki | — |
| /guides/equipment-guide | 284 | 18 | 6.34% | 9.3 | 2.27% | 2.79 | tiers of metal | — |
| /guides/multiplayer-connection-fix-guide | 220 | 5 | 2.27% | 6.5 | 2.27% | 1.00 | tears of metal crossplay | — |
| /guides/village-upgrade-guide | 182 | 4 | 2.20% | 9.2 | 2.27% | 0.97 | tears of metal wiki | — |
| /guides/save-system-guide | 162 | 3 | 1.85% | 7.0 | 2.27% | 0.81 | how long is a run | — |

