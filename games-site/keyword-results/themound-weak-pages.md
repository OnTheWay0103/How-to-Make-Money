# The Mound Wiki（themoundwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-27 → 2026-12-24（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/beginner-guide | 6096 | 16 | 0.26% | 6.2 | 0.95% | 0.27 | how to play mound | 改 title/description |
| /guides/enemy-bestiary | 3490 | 122 | 3.50% | 5.6 | 0.95% | 3.66 | the mound creatures | — |
| /guides/coop-strategy-guide | 2506 | 6 | 0.24% | 6.3 | 0.95% | 0.25 | the mound omen of cthulhu local co op | 改 title/description |
| /guides/maps-locations-guide | 2357 | 54 | 2.29% | 7.0 | 0.95% | 2.40 | the mound omen of cthulhu map | — |
| /guides/money-guide | 2133 | 9 | 0.42% | 6.3 | 0.95% | 0.44 | how to shop mound | 改 title/description |
| /guides/ending-guide | 2095 | 20 | 0.95% | 4.6 | 0.95% | 1.00 | the mound ending | — |
| /guides/weapons-guide | 2051 | 23 | 1.12% | 5.9 | 0.95% | 1.17 | the mound weapons | — |
| /guides/solo-guide | 1684 | 12 | 0.71% | 5.5 | 0.95% | 0.75 | can you play the mound omen of cthulhu solo | — |
| / | 1554 | 22 | 1.42% | 9.0 | 0.95% | 1.48 | the mound | — |
| /guides | 1430 | 19 | 1.33% | 8.1 | 0.95% | 1.39 | the mound trophy guide | — |
| /guides/characters-classes | 1280 | 35 | 2.73% | 5.4 | 0.95% | 2.86 | the mound characters | — |
| /guides/contracts-guide | 1276 | 17 | 1.33% | 6.0 | 0.95% | 1.40 | the mound portal mission | — |
| /guides/progression-system-guide | 1269 | 14 | 1.10% | 5.4 | 0.95% | 1.16 | how to upgrade mound | — |
| /guides/combat-survival-guide | 1049 | 8 | 0.76% | 6.5 | 0.95% | 0.80 | how to punish mound | — |
| /guides/sanity-guide | 809 | 6 | 0.74% | 7.6 | 0.95% | 0.78 | how to dive sanity | — |
| /guides/controls-settings-guide | 761 | 7 | 0.92% | 5.1 | 0.95% | 0.96 | how to preset mound | — |
| /guides/patron-saints-guide | 672 | 14 | 2.08% | 4.9 | 0.95% | 2.18 | the mound patron saint | — |
| /guides/stealth-guide | 660 | 7 | 1.06% | 6.3 | 0.95% | 1.11 | how to sneak mound | — |
| /faq | 570 | 0 | 0.00% | 9.3 | 0.95% | 0.00 | the mound | 改 title/description |
| /guides/extraction-guide | 544 | 4 | 0.74% | 5.9 | 0.95% | 0.77 | how to wake mound | — |
| /guides/motion-sickness-camera-fix-guide | 532 | 4 | 0.75% | 6.5 | 0.95% | 0.79 | what is nauseating mound | — |
| /guides/trophy-achievement-guide | 455 | 17 | 3.74% | 6.2 | 0.95% | 3.91 | the mound trophy guide | — |
| /guides/nightmare-mode | 408 | 1 | 0.25% | 7.1 | 0.95% | 0.26 | what is difficult mound | 改 title/description |
| /guides/walkthrough-guide | 396 | 6 | 1.52% | 5.6 | 0.95% | 1.59 | how to attain mound | — |
| /guides/boss-weakness-drops-chart | 322 | 3 | 0.93% | 8.9 | 0.95% | 0.98 | difficult mound | — |
| /tier-list | 316 | 4 | 1.27% | 7.1 | 0.95% | 1.33 | the mound wiki | — |
| /about | 205 | 0 | 0.00% | 9.6 | 0.95% | 0.00 | mound | 改 title/description |

