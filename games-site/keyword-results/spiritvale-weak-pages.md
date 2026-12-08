# SpiritVale Wiki（spiritvalewiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-10 → 2026-12-07（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/necromancer-build-guide | 796 | 18 | 2.26% | 6.5 | 2.60% | 0.87 | spiritvale necromancer build | — |
| /guides/knight-guide | 421 | 32 | 7.60% | 7.7 | 2.60% | 2.92 | spiritvale dragon knight build | — |
| /guides/leveling-guide | 402 | 12 | 2.99% | 7.5 | 2.60% | 1.15 | spirit vale leveling guide | — |
| /guides/cards-guide | 399 | 3 | 0.75% | 19.2 | 0.97% | 0.77 | spirit vale wiki | — |
| /guides/shinobi-guide | 373 | 8 | 2.14% | 8.0 | 2.60% | 0.82 | shinobi build | — |
| /guides | 364 | 3 | 0.82% | 29.1 | 1.06% | 0.78 | spirit valley guide | — |
| /guides/crafting-guide | 320 | 1 | 0.31% | 14.3 | 0.97% | 0.32 | spirit vale wiki | 改 title/description |
| /guides/classes-guide | 309 | 3 | 0.97% | 18.1 | 0.97% | 1.00 | spiritvale reset stats | — |
| /guides/builds-guide | 309 | 4 | 1.29% | 27.7 | 1.06% | 1.22 | spiritvale builds | — |
| /guides/gunslinger-guide | 297 | 3 | 1.01% | 8.9 | 2.60% | 0.39 | gunslinger guide | 改 title/description |
| /guides/job-change-reset | 270 | 12 | 4.44% | 6.0 | 2.60% | 1.71 | spiritvale reset stats | — |
| /guides/combat-controls-guide | 265 | 7 | 2.64% | 9.0 | 2.60% | 1.01 | how do you fight? | — |
| /guides/class-tier-list | 221 | 10 | 4.52% | 5.7 | 2.60% | 1.74 | spirit wars tier list | — |
| /guides/solo-guide | 198 | 7 | 3.54% | 11.3 | 0.97% | 3.64 | spirit vale class tier list | — |
| /guides/advanced-artifacts-grimoires-guide | 195 | 5 | 2.56% | 7.3 | 2.60% | 0.99 | bone legion | — |
| /guides/pets-mounts-guide | 191 | 6 | 3.14% | 5.6 | 2.60% | 1.21 | 你確定? | — |
| /guides/class-leveling-guide | 189 | 3 | 1.59% | 12.6 | 0.97% | 1.63 | spirit vale leveling guide | — |
| / | 180 | 3 | 1.67% | 23.8 | 1.06% | 1.57 | spiritvale wiki | — |
| /guides/connection-server-guide | 171 | 0 | 0.00% | 5.3 | 2.60% | 0.00 | spiritvale ping | 改 title/description |
| /guides/party-exp-and-loot-sharing-guide | 143 | 1 | 0.70% | 8.3 | 2.60% | 0.27 | ragnarok online party exp share | 改 title/description |
| /guides/beginner-guide | 126 | 0 | 0.00% | 19.4 | 0.97% | 0.00 | spirit vale leveling guide | 改 title/description |
| /guides/dark-fortress-guide | 118 | 0 | 0.00% | 23.5 | 1.06% | 0.00 | duskveil band wikipedia | 改 title/description |
| /guides/guild-guide | 105 | 2 | 1.90% | 11.4 | 0.97% | 1.96 | guild walkthrough | — |

