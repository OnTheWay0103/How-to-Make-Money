# Tears of Metal Wiki（tearsofmetalwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-02 → 2026-12-29（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/character-unlock-guide | 1096 | 22 | 2.01% | 9.3 | 2.15% | 0.93 | tears of metal how to unlock characters | — |
| /guides/best-builds | 1071 | 23 | 2.15% | 9.5 | 2.15% | 1.00 | tears of metal best build | — |
| /guides/brienne-build-guide | 694 | 21 | 3.03% | 6.1 | 2.15% | 1.41 | tears of metal brienne build | — |
| /guides/heroes-tier-list | 458 | 27 | 5.90% | 11.5 | 1.22% | 4.82 | tears of metal tier list | — |
| /guides/ruadh-build-guide | 457 | 15 | 3.28% | 6.8 | 2.15% | 1.53 | tears of metal ruadh build | — |
| /guides/boss-guide | 441 | 4 | 0.91% | 7.9 | 2.15% | 0.42 | tears of metal bosses | 改 title/description |
| /guides/beginner-guide | 398 | 2 | 0.50% | 16.6 | 1.22% | 0.41 | tears of metal wiki | 改 title/description |
| /tier-list | 327 | 4 | 1.22% | 13.3 | 1.22% | 1.00 | tears of metal wiki | — |
| /guides/equipment-guide | 272 | 14 | 5.15% | 9.7 | 2.15% | 2.40 | tears of metal wiki | — |
| /guides/multiplayer-connection-fix-guide | 254 | 5 | 1.97% | 6.8 | 2.15% | 0.92 | tears of metal crossplay | — |
| /guides/village-upgrade-guide | 246 | 4 | 1.63% | 8.6 | 2.15% | 0.76 | tears of metal wiki | — |
| /guides/save-system-guide | 168 | 4 | 2.38% | 7.1 | 2.15% | 1.11 | tears of metal roadmap | — |

