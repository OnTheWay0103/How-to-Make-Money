# Witchspire Wiki（witchspirewiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-19 → 2026-12-16（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/hearth-upgrade-guide | 714 | 24 | 3.36% | 6.3 | 3.36% | 1.00 | witchspire best base location | — |
| /guides/crafting-guide | 506 | 6 | 1.19% | 13.9 | 0.95% | 1.25 | witchspire metal scrap | — |
| /guides/spell-gems-guide | 469 | 28 | 5.97% | 4.5 | 3.36% | 1.78 | witchspire spell gems | — |
| /guides | 426 | 5 | 1.17% | 25.5 | — | — | witchspire wiki | 样本不足 |
| / | 329 | 32 | 9.73% | 13.4 | 0.95% | 10.27 | witchspire wiki | — |
| /guides/elements-mechanics-guide | 230 | 13 | 5.65% | 7.5 | 3.36% | 1.68 | witchspire elements | — |
| /guides/timberline-basin-guide | 188 | 6 | 3.19% | 6.9 | 3.36% | 0.95 | investigate the tower witchspire | — |
| /guides/best-coven-guide | 164 | 1 | 0.61% | 12.4 | 0.95% | 0.64 | witchspire best class | — |
| /guides/main-quest-walkthrough | 141 | 1 | 0.71% | 19.0 | 0.95% | 0.75 | activate the bridge witchspire | — |
| /guides/coop-troubleshooting-guide | 116 | 0 | 0.00% | 7.2 | 3.36% | 0.00 | witchspire servers | 改 title/description |

