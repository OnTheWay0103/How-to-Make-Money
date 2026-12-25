# Tears of Metal Wiki（tearsofmetalwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-27 → 2026-12-24（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/best-builds | 1023 | 22 | 2.15% | 9.9 | 2.15% | 1.00 | tears of metal best build | — |
| /guides/character-unlock-guide | 929 | 19 | 2.05% | 9.8 | 2.15% | 0.95 | tears of metal how to unlock characters | — |
| /guides/brienne-build-guide | 586 | 15 | 2.56% | 6.9 | 2.15% | 1.19 | tears of metal brienne build | — |
| /guides/boss-guide | 437 | 4 | 0.92% | 8.1 | 2.15% | 0.43 | tears of metal bosses | 改 title/description |
| /guides/heroes-tier-list | 431 | 25 | 5.80% | 12.4 | 1.18% | 4.93 | tears of metal tier list | — |
| /guides/ruadh-build-guide | 430 | 12 | 2.79% | 6.8 | 2.15% | 1.30 | tears of metal ruadh | — |
| /guides/beginner-guide | 404 | 2 | 0.50% | 17.7 | 1.18% | 0.42 | tears of metal wiki | 改 title/description |
| /tier-list | 340 | 4 | 1.18% | 13.8 | 1.18% | 1.00 | tears of metal wiki | — |
| /guides/equipment-guide | 286 | 18 | 6.29% | 9.2 | 2.15% | 2.93 | tiers of metal | — |
| /guides/multiplayer-connection-fix-guide | 250 | 6 | 2.40% | 6.5 | 2.15% | 1.12 | tears of metal crossplay | — |
| /guides/village-upgrade-guide | 230 | 4 | 1.74% | 8.9 | 2.15% | 0.81 | tears of metal wiki | — |
| /guides/save-system-guide | 168 | 3 | 1.79% | 7.3 | 2.15% | 0.83 | how long is a run | — |

