# Tears of Metal Wiki（tearsofmetalwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-12 → 2026-12-09（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/character-unlock-guide | 595 | 16 | 2.69% | 11.4 | 1.85% | 1.46 | tears of metal how to unlock characters | — |
| /guides/boss-guide | 431 | 5 | 1.16% | 7.7 | 2.42% | 0.48 | tears of metal bosses | 改 title/description |
| /guides/brienne-build-guide | 398 | 13 | 3.27% | 7.8 | 2.42% | 1.35 | tears of metal brienne build | — |
| /guides/ruadh-build-guide | 391 | 14 | 3.58% | 6.9 | 2.42% | 1.48 | tears of metal ruadh | — |
| /guides/heroes-tier-list | 368 | 18 | 4.89% | 12.8 | 1.85% | 2.65 | tears of metal best character | — |
| /guides/beginner-guide | 342 | 1 | 0.29% | 19.3 | 1.85% | 0.16 | tears of metal wiki | 改 title/description |
| /tier-list | 299 | 3 | 1.00% | 14.3 | 1.85% | 0.54 | tears of metal wiki | — |
| /guides/multiplayer-connection-fix-guide | 210 | 5 | 2.38% | 6.5 | 2.42% | 0.99 | tears of metal crossplay | — |
| /guides/save-system-guide | 167 | 4 | 2.40% | 6.6 | 2.42% | 0.99 | how long is a run | — |
| /guides/village-upgrade-guide | 164 | 4 | 2.44% | 9.3 | 2.42% | 1.01 | — | — |

