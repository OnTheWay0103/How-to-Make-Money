# Tears of Metal Wiki（tearsofmetalwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-19 → 2026-12-16（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/brienne-build-guide | 501 | 14 | 2.79% | 7.1 | 2.19% | 1.28 | tears of metal brienne build | — |
| /guides/ruadh-build-guide | 435 | 13 | 2.99% | 6.9 | 2.19% | 1.37 | tears of metal ruadh | — |
| /guides/boss-guide | 399 | 4 | 1.00% | 8.1 | 2.19% | 0.46 | tears of metal bosses | 改 title/description |
| /guides/beginner-guide | 394 | 2 | 0.51% | 18.6 | 1.21% | 0.42 | tears of metal wiki | 改 title/description |
| /guides/heroes-tier-list | 389 | 24 | 6.17% | 13.2 | 1.21% | 5.09 | tears of metal best character | — |
| /tier-list | 330 | 4 | 1.21% | 14.2 | 1.21% | 1.00 | tears of metal wiki | — |
| /guides/equipment-guide | 288 | 17 | 5.90% | 9.4 | 2.19% | 2.70 | tiers of metal | — |
| /guides/multiplayer-connection-fix-guide | 226 | 5 | 2.21% | 6.5 | 2.19% | 1.01 | tears of metal crossplay | — |
| /guides/village-upgrade-guide | 183 | 4 | 2.19% | 9.3 | 2.19% | 1.00 | tears of metal wiki | — |
| /guides/save-system-guide | 166 | 3 | 1.81% | 7.0 | 2.19% | 0.83 | how long is a run | — |
| /faq | 100 | 0 | 0.00% | 6.7 | 2.19% | 0.00 | tears of metal wiki | 改 title/description |
| /guides | 100 | 0 | 0.00% | 6.7 | 2.19% | 0.00 | tears of metal wiki | 改 title/description |

