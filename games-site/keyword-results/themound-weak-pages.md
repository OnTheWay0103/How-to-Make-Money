# The Mound Wiki（themoundwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-24 → 2026-12-21（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/beginner-guide | 5872 | 16 | 0.27% | 6.1 | 1.04% | 0.26 | the mound tips and tricks | 改 title/description |
| /guides/enemy-bestiary | 3520 | 120 | 3.41% | 5.6 | 1.04% | 3.27 | the mound creatures | — |
| /guides/maps-locations-guide | 2416 | 58 | 2.40% | 7.0 | 1.04% | 2.30 | the mound omen of cthulhu map | — |
| /guides/coop-strategy-guide | 2368 | 7 | 0.30% | 6.4 | 1.04% | 0.28 | the mound omen of cthulhu local co op | 改 title/description |
| /guides/ending-guide | 2062 | 23 | 1.12% | 4.6 | 1.04% | 1.07 | the mound ending | — |
| /guides/money-guide | 1968 | 8 | 0.41% | 6.2 | 1.04% | 0.39 | how to pay mound | 改 title/description |
| /guides/weapons-guide | 1918 | 25 | 1.30% | 5.9 | 1.04% | 1.25 | the mound weapons | — |
| /guides/solo-guide | 1719 | 12 | 0.70% | 5.6 | 1.04% | 0.67 | the mound solo | — |
| / | 1561 | 21 | 1.35% | 9.1 | 1.04% | 1.29 | the mound | — |
| /guides | 1417 | 21 | 1.48% | 8.0 | 1.04% | 1.42 | the mound trophy guide | — |
| /guides/characters-classes | 1222 | 33 | 2.70% | 5.3 | 1.04% | 2.59 | the mound characters | — |
| /guides/contracts-guide | 1221 | 17 | 1.39% | 6.1 | 1.04% | 1.34 | the mound portal mission | — |
| /guides/progression-system-guide | 1166 | 15 | 1.29% | 5.4 | 1.04% | 1.23 | the mound roadmap | — |
| /guides/combat-survival-guide | 973 | 8 | 0.82% | 6.5 | 1.04% | 0.79 | carry mound online | — |
| /guides/sanity-guide | 810 | 5 | 0.62% | 7.7 | 1.04% | 0.59 | how to unite sanity | — |
| /guides/controls-settings-guide | 764 | 9 | 1.18% | 5.0 | 1.04% | 1.13 | how to shut mound | — |
| /guides/patron-saints-guide | 644 | 15 | 2.33% | 4.9 | 1.04% | 2.24 | the mound patron saint | — |
| /faq | 585 | 0 | 0.00% | 9.2 | 1.04% | 0.00 | the mound | 改 title/description |
| /guides/stealth-guide | 576 | 6 | 1.04% | 6.1 | 1.04% | 1.00 | evil mound | — |
| /guides/motion-sickness-camera-fix-guide | 557 | 5 | 0.90% | 6.7 | 1.04% | 0.86 | what is nauseating mound | — |
| /guides/extraction-guide | 481 | 4 | 0.83% | 6.0 | 1.04% | 0.80 | how to wake mound | — |
| /guides/trophy-achievement-guide | 444 | 18 | 4.05% | 6.0 | 1.04% | 3.89 | the mound trophy guide | — |
| /guides/nightmare-mode | 389 | 1 | 0.26% | 7.1 | 1.04% | 0.25 | how to guarantee mound | 改 title/description |
| /guides/boss-weakness-drops-chart | 315 | 3 | 0.95% | 8.9 | 1.04% | 0.91 | obtainable mound | — |
| /tier-list | 293 | 3 | 1.02% | 7.2 | 1.04% | 0.98 | the mound wiki | — |
| /guides/walkthrough-guide | 181 | 4 | 2.21% | 5.5 | 1.04% | 2.12 | how to open mound | — |
| /about | 178 | 0 | 0.00% | 9.9 | 1.04% | 0.00 | mound | 改 title/description |

