# SpiritVale Wiki（spiritvalewiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-19 → 2026-12-16（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/necromancer-build-guide | 794 | 14 | 1.76% | 7.5 | 2.56% | 0.69 | spiritvale necromancer build | — |
| /guides/summoner-guide | 647 | 16 | 2.47% | 11.5 | 1.94% | 1.27 | spiritvale summoner build | — |
| /guides/cards-guide | 612 | 5 | 0.82% | 22.2 | 0.78% | 1.05 | spirit vale cards | — |
| /guides | 544 | 3 | 0.55% | 31.9 | 0.78% | 0.71 | spirit valley guide | — |
| /guides/classes-guide | 483 | 3 | 0.62% | 23.6 | 0.78% | 0.80 | spiritvale reset stats | — |
| /guides/builds-guide | 481 | 4 | 0.83% | 31.0 | 0.78% | 1.07 | spiritvale builds | — |
| /guides/knight-guide | 465 | 21 | 4.52% | 9.5 | 2.56% | 1.76 | spiritvale dragon knight build | — |
| /guides/crafting-guide | 446 | 1 | 0.22% | 18.9 | 1.94% | 0.12 | spirit vale wiki | 改 title/description |
| /guides/shinobi-guide | 415 | 10 | 2.41% | 9.2 | 2.56% | 0.94 | shinobi build | — |
| /guides/job-change-reset | 314 | 14 | 4.46% | 6.5 | 2.56% | 1.74 | spiritvale reset stats | — |
| /guides/class-leveling-guide | 309 | 6 | 1.94% | 14.1 | 1.94% | 1.00 | spirit vale leveling guide | — |
| /guides/class-tier-list | 273 | 7 | 2.56% | 7.1 | 2.56% | 1.00 | spirit wars tier list | — |
| /guides/priest-guide | 266 | 9 | 3.38% | 12.2 | 1.94% | 1.74 | spirit vale class tier list | — |
| /guides/advanced-artifacts-grimoires-guide | 265 | 7 | 2.64% | 8.6 | 2.56% | 1.03 | bone legion | — |
| /guides/solo-guide | 263 | 6 | 2.28% | 19.4 | 1.94% | 1.17 | solo | — |
| / | 241 | 3 | 1.24% | 28.4 | 0.78% | 1.60 | spiritvale wiki | — |
| /guides/weapons-guide | 236 | 3 | 1.27% | 23.8 | 0.78% | 1.63 | spirit vale wiki | — |
| /guides/connection-server-guide | 225 | 0 | 0.00% | 5.9 | 2.56% | 0.00 | spiritvale packet loss | 改 title/description |
| /guides/pets-mounts-guide | 210 | 6 | 2.86% | 7.8 | 2.56% | 1.11 | vale mounts | — |
| /guides/wizard-guide | 206 | 4 | 1.94% | 13.4 | 1.94% | 1.00 | spirit vale wizard build | — |
| /guides/dark-fortress-guide | 191 | 0 | 0.00% | 25.6 | 0.78% | 0.00 | duskveil band wikipedia | 改 title/description |
| /guides/party-exp-and-loot-sharing-guide | 136 | 0 | 0.00% | 8.9 | 2.56% | 0.00 | xp sharing | 改 title/description |
| /guides/endgame-guide | 135 | 1 | 0.74% | 33.6 | 0.78% | 0.95 | spiritvale guild charter | — |
| /guides/beginner-guide | 134 | 0 | 0.00% | 18.9 | 1.94% | 0.00 | spirit vale wiki | 改 title/description |
| /guides/guild-guide | 124 | 2 | 1.61% | 13.0 | 1.94% | 0.83 | guild walkthrough | — |

