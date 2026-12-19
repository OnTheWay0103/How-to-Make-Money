# SpiritVale Wiki（spiritvalewiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-21 → 2026-12-18（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/necromancer-build-guide | 781 | 14 | 1.79% | 7.7 | 2.24% | 0.80 | spiritvale necromancer build | — |
| /guides/summoner-guide | 679 | 16 | 2.36% | 11.4 | 1.86% | 1.26 | spiritvale summoner build | — |
| /guides/cards-guide | 620 | 4 | 0.65% | 21.9 | 0.69% | 0.93 | spirit vale cards | — |
| /guides | 532 | 3 | 0.56% | 32.0 | 0.69% | 0.82 | spirit valley guide | — |
| /guides/classes-guide | 493 | 3 | 0.61% | 23.7 | 0.69% | 0.88 | spiritvale reset stats | — |
| /guides/leveling-guide | 482 | 11 | 2.28% | 11.1 | 1.86% | 1.22 | spirit vale leveling guide | — |
| /guides/builds-guide | 482 | 4 | 0.83% | 30.8 | 0.69% | 1.20 | spiritvale builds | — |
| /guides/knight-guide | 472 | 19 | 4.03% | 9.5 | 2.24% | 1.80 | spiritvale dragon knight build | — |
| /guides/crafting-guide | 451 | 1 | 0.22% | 18.9 | 1.86% | 0.12 | spirit vale wiki | 改 title/description |
| /guides/shinobi-guide | 421 | 10 | 2.38% | 9.2 | 2.24% | 1.06 | shinobi build | — |
| /guides/gunslinger-guide | 420 | 3 | 0.71% | 9.9 | 2.24% | 0.32 | gunslinger guide | 改 title/description |
| /guides/class-leveling-guide | 322 | 6 | 1.86% | 14.2 | 1.86% | 1.00 | spirit vale leveling guide | — |
| /guides/job-change-reset | 310 | 14 | 4.52% | 6.6 | 2.24% | 2.02 | spiritvale reset stats | — |
| /guides/class-tier-list | 285 | 6 | 2.11% | 7.2 | 2.24% | 0.94 | spirit wars tier list | — |
| /guides/solo-guide | 268 | 8 | 2.99% | 19.2 | 1.86% | 1.60 | solo | — |
| /guides/advanced-artifacts-grimoires-guide | 265 | 7 | 2.64% | 8.6 | 2.24% | 1.18 | bone legion | — |
| /guides/priest-guide | 264 | 9 | 3.41% | 12.4 | 1.86% | 1.83 | spirit vale class tier list | — |
| /guides/weapons-guide | 257 | 4 | 1.56% | 23.0 | 0.69% | 2.25 | spirit vale wiki | — |
| / | 249 | 3 | 1.20% | 29.1 | 0.69% | 1.75 | spiritvale wiki | — |
| /guides/connection-server-guide | 221 | 0 | 0.00% | 5.9 | 2.24% | 0.00 | spiritvale packet loss | 改 title/description |
| /guides/pets-mounts-guide | 207 | 6 | 2.90% | 7.9 | 2.24% | 1.29 | vale mounts | — |
| /guides/wizard-guide | 199 | 3 | 1.51% | 13.7 | 1.86% | 0.81 | spiritvale wizard build | — |
| /guides/dark-fortress-guide | 193 | 0 | 0.00% | 25.7 | 0.69% | 0.00 | duskveil band wikipedia | 改 title/description |
| /guides/beginner-guide | 137 | 1 | 0.73% | 18.4 | 1.86% | 0.39 | spirit vale wiki | 改 title/description |
| /guides/endgame-guide | 136 | 1 | 0.74% | 33.1 | 0.69% | 1.07 | spiritvale guild charter | — |
| /guides/party-exp-and-loot-sharing-guide | 131 | 1 | 0.76% | 8.8 | 2.24% | 0.34 | xp sharing | 改 title/description |
| /guides/guild-guide | 124 | 2 | 1.61% | 12.9 | 1.86% | 0.87 | guild walkthrough | — |

