# The Mound Wiki（themoundwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-02 → 2026-12-29（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/beginner-guide | 5893 | 12 | 0.20% | 6.3 | 0.85% | 0.24 | the mound tips | 改 title/description |
| /guides/enemy-bestiary | 3416 | 116 | 3.40% | 5.5 | 0.85% | 3.99 | the mound creatures | — |
| /guides/coop-strategy-guide | 2591 | 7 | 0.27% | 6.2 | 0.85% | 0.32 | the mound omen of cthulhu local co op | 改 title/description |
| /guides/maps-locations-guide | 2189 | 50 | 2.28% | 7.1 | 0.85% | 2.68 | the mound omen of cthulhu map | — |
| /guides/weapons-guide | 2178 | 25 | 1.15% | 5.8 | 0.85% | 1.35 | the mound omen of cthulhu weapons | — |
| /guides/money-guide | 2141 | 6 | 0.28% | 6.3 | 0.85% | 0.33 | how to shop mound | 改 title/description |
| /guides/ending-guide | 1952 | 15 | 0.77% | 4.8 | 0.85% | 0.90 | the mound ending | — |
| /guides/solo-guide | 1557 | 8 | 0.51% | 5.4 | 0.85% | 0.60 | can you play the mound omen of cthulhu solo | — |
| / | 1480 | 23 | 1.55% | 9.1 | 0.85% | 1.83 | the mound | — |
| /guides | 1398 | 14 | 1.00% | 8.0 | 0.85% | 1.18 | the mound trophy guide | — |
| /guides/characters-classes | 1365 | 36 | 2.64% | 5.4 | 0.85% | 3.10 | the mound characters | — |
| /guides/progression-system-guide | 1275 | 15 | 1.18% | 5.4 | 0.85% | 1.38 | how to upgrade mound | — |
| /guides/contracts-guide | 1228 | 14 | 1.14% | 6.2 | 0.85% | 1.34 | the mound portal mission | — |
| /guides/combat-survival-guide | 1118 | 7 | 0.63% | 6.6 | 0.85% | 0.74 | how to punish mound | — |
| /guides/controls-settings-guide | 790 | 7 | 0.89% | 5.1 | 0.85% | 1.04 | how to preset mound | — |
| /guides/sanity-guide | 748 | 6 | 0.80% | 7.4 | 0.85% | 0.94 | how to dive sanity | — |
| /guides/stealth-guide | 733 | 5 | 0.68% | 6.5 | 0.85% | 0.80 | what is sneaky mound | — |
| /guides/walkthrough-guide | 688 | 4 | 0.58% | 5.7 | 0.85% | 0.68 | how to attain mound | — |
| /guides/patron-saints-guide | 669 | 11 | 1.64% | 5.2 | 0.85% | 1.93 | the mound patron saint | — |
| /guides/extraction-guide | 634 | 4 | 0.63% | 5.9 | 0.85% | 0.74 | how to fetch mound | — |
| /faq | 528 | 0 | 0.00% | 9.2 | 0.85% | 0.00 | the mound | 改 title/description |
| /guides/motion-sickness-camera-fix-guide | 490 | 4 | 0.82% | 6.2 | 0.85% | 0.96 | nauseating mound | — |
| /guides/nightmare-mode | 446 | 1 | 0.22% | 7.0 | 0.85% | 0.26 | difficult mound | 改 title/description |
| /guides/trophy-achievement-guide | 417 | 14 | 3.36% | 6.5 | 0.85% | 3.94 | the mound trophy guide | — |
| /guides/boss-weakness-drops-chart | 321 | 3 | 0.93% | 8.7 | 0.85% | 1.10 | evil mound | — |
| /tier-list | 300 | 4 | 1.33% | 6.9 | 0.85% | 1.57 | the mound wiki | — |

