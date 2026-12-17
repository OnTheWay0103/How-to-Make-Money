# SpiritVale Wiki（spiritvalewiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-19 → 2026-12-16（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/necromancer-build-guide | 780 | 14 | 1.79% | 7.7 | 2.61% | 0.69 | spiritvale necromancer build | — |
| /guides/summoner-guide | 663 | 16 | 2.41% | 11.4 | 1.98% | 1.22 | spiritvale summoner build | — |
| /guides/cards-guide | 619 | 5 | 0.81% | 22.0 | 0.77% | 1.05 | spirit vale cards | — |
| /guides | 537 | 3 | 0.56% | 32.0 | 0.77% | 0.73 | spirit valley guide | — |
| /guides/classes-guide | 486 | 3 | 0.62% | 23.9 | 0.77% | 0.81 | spiritvale reset stats | — |
| /guides/leveling-guide | 484 | 12 | 2.48% | 11.2 | 1.98% | 1.25 | spirit vale leveling guide | — |
| /guides/builds-guide | 482 | 4 | 0.83% | 30.9 | 0.77% | 1.08 | spiritvale builds | — |
| /guides/knight-guide | 476 | 19 | 3.99% | 9.5 | 2.61% | 1.53 | spiritvale dragon knight build | — |
| /guides/crafting-guide | 450 | 1 | 0.22% | 19.0 | 1.98% | 0.11 | spirit vale wiki | 改 title/description |
| /guides/shinobi-guide | 420 | 11 | 2.62% | 9.2 | 2.61% | 1.00 | shinobi build | — |
| /guides/class-leveling-guide | 318 | 6 | 1.89% | 14.1 | 1.98% | 0.95 | spirit vale leveling guide | — |
| /guides/job-change-reset | 316 | 15 | 4.75% | 6.5 | 2.61% | 1.82 | spiritvale reset stats | — |
| /guides/class-tier-list | 275 | 6 | 2.18% | 7.3 | 2.61% | 0.84 | spirit wars tier list | — |
| /guides/advanced-artifacts-grimoires-guide | 268 | 7 | 2.61% | 8.5 | 2.61% | 1.00 | bone legion | — |
| /guides/priest-guide | 268 | 9 | 3.36% | 12.2 | 1.98% | 1.70 | spirit vale class tier list | — |
| /guides/solo-guide | 264 | 6 | 2.27% | 19.5 | 1.98% | 1.15 | solo | — |
| /guides/weapons-guide | 251 | 4 | 1.59% | 23.4 | 0.77% | 2.08 | spirit vale wiki | — |
| / | 244 | 3 | 1.23% | 29.5 | 0.77% | 1.60 | spiritvale wiki | — |
| /guides/connection-server-guide | 228 | 0 | 0.00% | 5.8 | 2.61% | 0.00 | spiritvale packet loss | 改 title/description |
| /guides/pets-mounts-guide | 205 | 6 | 2.93% | 7.9 | 2.61% | 1.12 | vale mounts | — |
| /guides/wizard-guide | 202 | 4 | 1.98% | 13.6 | 1.98% | 1.00 | spirit vale wizard build | — |
| /guides/dark-fortress-guide | 192 | 0 | 0.00% | 25.8 | 0.77% | 0.00 | duskveil band wikipedia | 改 title/description |
| /guides/endgame-guide | 138 | 1 | 0.72% | 33.8 | 0.77% | 0.95 | spiritvale guild charter | — |
| /guides/beginner-guide | 135 | 0 | 0.00% | 18.7 | 1.98% | 0.00 | spirit vale wiki | 改 title/description |
| /guides/party-exp-and-loot-sharing-guide | 134 | 1 | 0.75% | 8.8 | 2.61% | 0.29 | xp sharing | 改 title/description |
| /guides/guild-guide | 124 | 2 | 1.61% | 13.1 | 1.98% | 0.81 | guild walkthrough | — |

