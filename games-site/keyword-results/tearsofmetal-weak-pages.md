# Tears of Metal Wiki（tearsofmetalwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-03 → 2026-12-30（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/character-unlock-guide | 1106 | 21 | 1.90% | 9.3 | 2.12% | 0.89 | tears of metal how to unlock characters | — |
| /guides/best-builds | 1092 | 24 | 2.20% | 9.4 | 2.12% | 1.03 | tears of metal best build | — |
| /guides/brienne-build-guide | 723 | 22 | 3.04% | 5.9 | 2.12% | 1.43 | tears of metal brienne build | — |
| /guides/ruadh-build-guide | 456 | 16 | 3.51% | 6.7 | 2.12% | 1.65 | tears of metal ruadh build | — |
| /guides/heroes-tier-list | 450 | 27 | 6.00% | 11.1 | 1.28% | 4.68 | tears of metal tier list | — |
| /guides/boss-guide | 447 | 4 | 0.89% | 7.8 | 2.12% | 0.42 | tears of metal bosses | 改 title/description |
| /guides/beginner-guide | 395 | 2 | 0.51% | 16.6 | 1.28% | 0.39 | tears of metal wiki | 改 title/description |
| /tier-list | 312 | 4 | 1.28% | 13.6 | 1.28% | 1.00 | tears of metal wiki | — |
| /guides/village-upgrade-guide | 248 | 4 | 1.61% | 8.6 | 2.12% | 0.76 | tears of metal wiki | — |
| /guides/multiplayer-connection-fix-guide | 244 | 5 | 2.05% | 6.8 | 2.12% | 0.97 | tears of metal crossplay | — |
| /guides/save-system-guide | 167 | 5 | 2.99% | 7.2 | 2.12% | 1.41 | how to save metal | — |

