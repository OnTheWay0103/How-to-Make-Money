# SpiritVale Wiki（spiritvalewiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-22 → 2026-12-19（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/necromancer-build-guide | 748 | 14 | 1.87% | 7.8 | 2.14% | 0.87 | spiritvale necromancer build | — |
| /guides/summoner-guide | 686 | 16 | 2.33% | 11.4 | 1.73% | 1.34 | spiritvale summoner build | — |
| /guides/cards-guide | 622 | 4 | 0.64% | 21.8 | 0.69% | 0.93 | spirit vale cards | — |
| /guides | 532 | 3 | 0.56% | 31.7 | 0.69% | 0.81 | spirit valley guide | — |
| /guides/classes-guide | 494 | 3 | 0.61% | 23.7 | 0.69% | 0.87 | spiritvale reset stats | — |
| /guides/leveling-guide | 485 | 11 | 2.27% | 11.1 | 1.73% | 1.31 | spirit vale leveling guide | — |
| /guides/builds-guide | 479 | 5 | 1.04% | 30.9 | 0.69% | 1.50 | spiritvale builds | — |
| /guides/knight-guide | 460 | 17 | 3.70% | 9.7 | 2.14% | 1.73 | spiritvale dragon knight build | — |
| /guides/crafting-guide | 449 | 1 | 0.22% | 19.0 | 1.73% | 0.13 | spirit vale wiki | 改 title/description |
| /guides/gunslinger-guide | 422 | 3 | 0.71% | 10.0 | 2.14% | 0.33 | gunslinger guide | 改 title/description |
| /guides/shinobi-guide | 413 | 9 | 2.18% | 9.3 | 2.14% | 1.02 | shinobi build | — |
| /guides/class-leveling-guide | 328 | 6 | 1.83% | 14.0 | 1.73% | 1.05 | spirit vale leveling guide | — |
| /guides/job-change-reset | 311 | 15 | 4.82% | 6.7 | 2.14% | 2.25 | spiritvale reset stats | — |
| /guides/class-tier-list | 285 | 6 | 2.11% | 7.2 | 2.14% | 0.98 | spirit wars tier list | — |
| /guides/solo-guide | 281 | 7 | 2.49% | 18.4 | 1.73% | 1.44 | solo | — |
| /guides/advanced-artifacts-grimoires-guide | 262 | 7 | 2.67% | 8.6 | 2.14% | 1.25 | bone legion | — |
| /guides/priest-guide | 259 | 9 | 3.47% | 12.5 | 1.73% | 2.00 | spirit vale class tier list | — |
| /guides/weapons-guide | 258 | 4 | 1.55% | 22.9 | 0.69% | 2.23 | spirit vale wiki | — |
| / | 251 | 3 | 1.20% | 28.9 | 0.69% | 1.72 | spiritvale wiki | — |
| /guides/connection-server-guide | 227 | 0 | 0.00% | 5.9 | 2.14% | 0.00 | spiritvale packet loss | 改 title/description |
| /guides/wizard-guide | 206 | 3 | 1.46% | 13.4 | 1.73% | 0.84 | spiritvale wizard build | — |
| /guides/pets-mounts-guide | 205 | 5 | 2.44% | 8.1 | 2.14% | 1.14 | vale mounts | — |
| /guides/dark-fortress-guide | 194 | 0 | 0.00% | 25.6 | 0.69% | 0.00 | duskveil band wikipedia | 改 title/description |
| /guides/warrior-guide | 143 | 2 | 1.40% | 19.2 | 1.73% | 0.81 | beserler build spiritvale | — |
| /guides/beginner-guide | 138 | 1 | 0.72% | 17.9 | 1.73% | 0.42 | spirit vale wiki | 改 title/description |
| /guides/endgame-guide | 134 | 1 | 0.75% | 33.3 | 0.69% | 1.07 | spirit vale wiki | — |
| /guides/party-exp-and-loot-sharing-guide | 123 | 1 | 0.81% | 8.7 | 2.14% | 0.38 | xp sharing | 改 title/description |
| /guides/guild-guide | 122 | 2 | 1.64% | 12.9 | 1.73% | 0.95 | spiritvale guild charter | — |

