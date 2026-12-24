# The Mound Wiki（themoundwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-26 → 2026-12-23（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/beginner-guide | 6028 | 16 | 0.27% | 6.1 | 1.04% | 0.25 | how to play mound | 改 title/description |
| /guides/enemy-bestiary | 3513 | 118 | 3.36% | 5.6 | 1.04% | 3.22 | the mound creatures | — |
| /guides/maps-locations-guide | 2415 | 57 | 2.36% | 7.1 | 1.04% | 2.26 | the mound omen of cthulhu map | — |
| /guides/coop-strategy-guide | 2411 | 8 | 0.33% | 6.3 | 1.04% | 0.32 | the mound omen of cthulhu local co op | 改 title/description |
| /guides/ending-guide | 2111 | 22 | 1.04% | 4.6 | 1.04% | 1.00 | the mound ending | — |
| /guides/money-guide | 2048 | 8 | 0.39% | 6.2 | 1.04% | 0.37 | how to bid mound | 改 title/description |
| /guides/weapons-guide | 1959 | 24 | 1.23% | 5.9 | 1.04% | 1.18 | the mound weapons | — |
| /guides/solo-guide | 1710 | 11 | 0.64% | 5.6 | 1.04% | 0.62 | the mound solo | — |
| / | 1549 | 21 | 1.36% | 9.1 | 1.04% | 1.30 | the mound | — |
| /guides | 1425 | 20 | 1.40% | 8.0 | 1.04% | 1.35 | the mound trophy guide | — |
| /guides/contracts-guide | 1251 | 17 | 1.36% | 6.1 | 1.04% | 1.30 | the mound portal mission | — |
| /guides/characters-classes | 1227 | 33 | 2.69% | 5.3 | 1.04% | 2.58 | the mound characters | — |
| /guides/progression-system-guide | 1217 | 15 | 1.23% | 5.4 | 1.04% | 1.18 | how to upgrade mound | — |
| /guides/combat-survival-guide | 1004 | 8 | 0.80% | 6.5 | 1.04% | 0.76 | how to harm mound | — |
| /guides/sanity-guide | 818 | 6 | 0.73% | 7.6 | 1.04% | 0.70 | how to unite sanity | — |
| /guides/controls-settings-guide | 759 | 9 | 1.19% | 5.0 | 1.04% | 1.14 | how to shut mound | — |
| /guides/patron-saints-guide | 655 | 15 | 2.29% | 4.9 | 1.04% | 2.20 | the mound patron saint | — |
| /guides/stealth-guide | 607 | 6 | 0.99% | 6.1 | 1.04% | 0.95 | evil mound | — |
| /faq | 583 | 0 | 0.00% | 9.2 | 1.04% | 0.00 | the mound | 改 title/description |
| /guides/motion-sickness-camera-fix-guide | 559 | 5 | 0.89% | 6.7 | 1.04% | 0.86 | what is nauseating mound | — |
| /guides/extraction-guide | 515 | 4 | 0.78% | 6.0 | 1.04% | 0.75 | how to awake mound | — |
| /guides/trophy-achievement-guide | 452 | 17 | 3.76% | 6.0 | 1.04% | 3.61 | the mound trophy guide | — |
| /guides/nightmare-mode | 400 | 1 | 0.25% | 7.0 | 1.04% | 0.24 | difficult mound | 改 title/description |
| /guides/boss-weakness-drops-chart | 322 | 3 | 0.93% | 8.8 | 1.04% | 0.89 | difficult mound | — |
| /tier-list | 303 | 4 | 1.32% | 7.1 | 1.04% | 1.27 | the mound wiki | — |
| /guides/walkthrough-guide | 267 | 5 | 1.87% | 5.6 | 1.04% | 1.80 | how to attempt mound | — |
| /about | 189 | 0 | 0.00% | 9.7 | 1.04% | 0.00 | mound | 改 title/description |

