# Tears of Metal Wiki（tearsofmetalwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-28 → 2026-12-25（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/best-builds | 1047 | 19 | 1.81% | 9.8 | 2.34% | 0.78 | tears of metal best build | — |
| /guides/character-unlock-guide | 1007 | 22 | 2.18% | 9.5 | 2.34% | 0.93 | tears of metal how to unlock characters | — |
| /guides/brienne-build-guide | 626 | 17 | 2.72% | 6.7 | 2.34% | 1.16 | tears of metal brienne build | — |
| /guides/boss-guide | 446 | 4 | 0.90% | 8.0 | 2.34% | 0.38 | tears of metal bosses | 改 title/description |
| /guides/heroes-tier-list | 445 | 24 | 5.39% | 12.1 | 1.47% | 3.68 | tears of metal tier list | — |
| /guides/ruadh-build-guide | 430 | 12 | 2.79% | 6.8 | 2.34% | 1.19 | tears of metal ruadh | — |
| /guides/beginner-guide | 414 | 2 | 0.48% | 17.4 | 1.47% | 0.33 | tears of metal wiki | 改 title/description |
| /tier-list | 341 | 5 | 1.47% | 13.8 | 1.47% | 1.00 | tears of metal wiki | — |
| /guides/equipment-guide | 277 | 17 | 6.14% | 9.3 | 2.34% | 2.62 | tears of metal weapons | — |
| /guides/multiplayer-connection-fix-guide | 247 | 6 | 2.43% | 6.6 | 2.34% | 1.04 | tears of metal crossplay | — |
| /guides/village-upgrade-guide | 237 | 4 | 1.69% | 8.9 | 2.34% | 0.72 | tears of metal wiki | — |
| /guides/save-system-guide | 171 | 4 | 2.34% | 7.1 | 2.34% | 1.00 | how long is a run | — |

