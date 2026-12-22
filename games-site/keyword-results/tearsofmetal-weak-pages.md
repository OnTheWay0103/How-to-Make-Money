# Tears of Metal Wiki（tearsofmetalwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-24 → 2026-12-21（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/brienne-build-guide | 530 | 15 | 2.83% | 7.0 | 2.12% | 1.34 | tears of metal brienne build | — |
| /guides/ruadh-build-guide | 419 | 10 | 2.39% | 7.1 | 2.12% | 1.13 | tears of metal ruadh | — |
| /guides/boss-guide | 407 | 4 | 0.98% | 8.3 | 2.12% | 0.46 | tears of metal bosses | 改 title/description |
| /guides/beginner-guide | 403 | 2 | 0.50% | 18.6 | 1.21% | 0.41 | tears of metal wiki | 改 title/description |
| /guides/heroes-tier-list | 396 | 24 | 6.06% | 13.1 | 1.21% | 5.00 | tears of metal best character | — |
| /tier-list | 330 | 4 | 1.21% | 14.4 | 1.21% | 1.00 | tears of metal wiki | — |
| /guides/equipment-guide | 292 | 17 | 5.82% | 9.3 | 2.12% | 2.75 | tiers of metal | — |
| /guides/multiplayer-connection-fix-guide | 236 | 5 | 2.12% | 6.6 | 2.12% | 1.00 | tears of metal crossplay | — |
| /guides/village-upgrade-guide | 209 | 4 | 1.91% | 9.2 | 2.12% | 0.90 | tears of metal wiki | — |
| /guides/save-system-guide | 171 | 3 | 1.75% | 7.2 | 2.12% | 0.83 | how long is a run | — |

