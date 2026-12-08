# SpiritVale Wiki（spiritvalewiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-10 → 2026-12-07（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/necromancer-build-guide | 814 | 18 | 2.21% | 6.5 | 2.56% | 0.86 | spiritvale necromancer build | — |
| /guides/knight-guide | 433 | 32 | 7.39% | 7.6 | 2.56% | 2.88 | spiritvale dragon knight build | — |
| /guides/leveling-guide | 414 | 12 | 2.90% | 7.4 | 2.56% | 1.13 | spirit vale leveling guide | — |
| /guides/cards-guide | 408 | 3 | 0.74% | 19.0 | 0.94% | 0.78 | spirit vale wiki | — |
| /guides/shinobi-guide | 382 | 8 | 2.09% | 8.0 | 2.56% | 0.82 | shinobi build | — |
| /guides | 372 | 3 | 0.81% | 28.8 | 1.04% | 0.78 | spirit valley guide | — |
| /guides/crafting-guide | 326 | 1 | 0.31% | 14.2 | 0.94% | 0.33 | spirit vale wiki | 改 title/description |
| /guides/classes-guide | 318 | 3 | 0.94% | 17.8 | 0.94% | 1.00 | spiritvale reset stats | — |
| /guides/builds-guide | 315 | 4 | 1.27% | 27.3 | 1.04% | 1.22 | spiritvale builds | — |
| /guides/gunslinger-guide | 304 | 3 | 0.99% | 9.0 | 2.56% | 0.38 | gunslinger guide | 改 title/description |
| /guides/job-change-reset | 273 | 12 | 4.40% | 6.0 | 2.56% | 1.71 | spiritvale reset stats | — |
| /guides/combat-controls-guide | 273 | 7 | 2.56% | 8.8 | 2.56% | 1.00 | how do you fight? | — |
| /guides/class-tier-list | 228 | 10 | 4.39% | 5.7 | 2.56% | 1.71 | spirit wars tier list | — |
| /guides/solo-guide | 207 | 8 | 3.86% | 11.1 | 0.94% | 4.10 | spirit vale class tier list | — |
| /guides/pets-mounts-guide | 195 | 7 | 3.59% | 5.6 | 2.56% | 1.40 | 你確定? | — |
| /guides/advanced-artifacts-grimoires-guide | 195 | 5 | 2.56% | 7.3 | 2.56% | 1.00 | bone legion | — |
| /guides/class-leveling-guide | 190 | 3 | 1.58% | 12.5 | 0.94% | 1.67 | spirit vale leveling guide | — |
| / | 187 | 3 | 1.60% | 23.2 | 1.04% | 1.55 | spiritvale wiki | — |
| /guides/connection-server-guide | 177 | 0 | 0.00% | 5.4 | 2.56% | 0.00 | spiritvale ping | 改 title/description |
| /guides/party-exp-and-loot-sharing-guide | 151 | 1 | 0.66% | 8.3 | 2.56% | 0.26 | ragnarok online party exp share | 改 title/description |
| /guides/beginner-guide | 127 | 0 | 0.00% | 19.3 | 0.94% | 0.00 | spirit vale leveling guide | 改 title/description |
| /guides/dark-fortress-guide | 118 | 0 | 0.00% | 23.5 | 1.04% | 0.00 | duskveil band wikipedia | 改 title/description |
| /guides/guild-guide | 106 | 2 | 1.89% | 11.4 | 0.94% | 2.00 | guild walkthrough | — |

