# Tears of Metal Wiki（tearsofmetalwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-14 → 2026-12-11（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/character-unlock-guide | 629 | 17 | 2.70% | 11.4 | 1.82% | 1.48 | tears of metal how to unlock characters | — |
| /guides/brienne-build-guide | 450 | 14 | 3.11% | 7.4 | 2.57% | 1.21 | tears of metal brienne build | — |
| /guides/boss-guide | 420 | 5 | 1.19% | 7.8 | 2.57% | 0.46 | tears of metal bosses | 改 title/description |
| /guides/ruadh-build-guide | 419 | 14 | 3.34% | 6.8 | 2.57% | 1.30 | tears of metal ruadh | — |
| /guides/heroes-tier-list | 379 | 20 | 5.28% | 13.0 | 1.82% | 2.89 | tears of metal best character | — |
| /guides/beginner-guide | 357 | 2 | 0.56% | 19.5 | 1.82% | 0.31 | tears of metal wiki | 改 title/description |
| /tier-list | 317 | 3 | 0.95% | 14.2 | 1.82% | 0.52 | tears of metal wiki | — |
| /guides/multiplayer-connection-fix-guide | 219 | 5 | 2.28% | 6.4 | 2.57% | 0.89 | tears of metal crossplay | — |
| /guides/village-upgrade-guide | 175 | 5 | 2.86% | 9.4 | 2.57% | 1.11 | tears of metal wiki | — |
| /guides/save-system-guide | 165 | 3 | 1.82% | 6.6 | 2.57% | 0.71 | how long is a run | — |

