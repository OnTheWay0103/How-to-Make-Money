# Witchspire Wiki（witchspirewiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-29 → 2026-12-26（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/hearth-upgrade-guide | 845 | 24 | 2.84% | 6.2 | 3.68% | 0.77 | witchspire best base location | — |
| /guides/crafting-guide | 548 | 11 | 2.01% | 13.1 | 0.53% | 3.75 | witchspire metal scrap | — |
| /guides/spell-gems-guide | 464 | 21 | 4.53% | 5.2 | 3.68% | 1.23 | witchspire spell gems | — |
| / | 336 | 38 | 11.31% | 12.7 | 0.53% | 21.15 | witchspire wiki | — |
| /guides | 321 | 3 | 0.93% | 27.4 | — | — | witchspire wiki | 样本不足 |
| /guides/elements-mechanics-guide | 239 | 13 | 5.44% | 7.2 | 3.68% | 1.48 | witchspire elements | — |
| /guides/main-quest-walkthrough | 226 | 1 | 0.44% | 14.9 | 0.53% | 0.83 | activate the bridge witchspire | — |
| /guides/beginner-guide | 223 | 1 | 0.45% | 18.8 | 0.53% | 0.84 | witchspire fast travel | — |
| /guides/timberline-basin-guide | 212 | 5 | 2.36% | 6.7 | 3.68% | 0.64 | timberline basin | — |
| /guides/best-coven-guide | 187 | 1 | 0.53% | 11.8 | 0.53% | 1.00 | witchspire best class | — |
| /guides/coop-troubleshooting-guide | 152 | 0 | 0.00% | 7.0 | 3.68% | 0.00 | witchspire servers | 改 title/description |
| /guides/tier-list | 100 | 9 | 9.00% | 7.0 | 3.68% | 2.44 | witchspire familiars tier list | — |

