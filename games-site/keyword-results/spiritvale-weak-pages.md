# SpiritVale Wiki（spiritvalewiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-23 → 2026-12-20（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/necromancer-build-guide | 758 | 11 | 1.45% | 7.8 | 1.93% | 0.75 | spiritvale necromancer build | — |
| /guides/summoner-guide | 734 | 17 | 2.32% | 11.1 | 1.82% | 1.27 | spiritvale summoner build | — |
| /guides/cards-guide | 612 | 4 | 0.65% | 21.6 | 0.93% | 0.70 | spiritvale cards | — |
| /guides | 520 | 3 | 0.58% | 32.3 | 0.93% | 0.62 | spirit valley guide | — |
| /guides/leveling-guide | 503 | 10 | 1.99% | 11.2 | 1.82% | 1.09 | spirit vale leveling guide | — |
| /guides/classes-guide | 495 | 4 | 0.81% | 23.5 | 0.93% | 0.87 | spiritvale reset stats | — |
| /guides/builds-guide | 475 | 5 | 1.05% | 31.3 | 0.93% | 1.13 | spiritvale builds | — |
| /guides/knight-guide | 455 | 12 | 2.64% | 9.8 | 1.93% | 1.37 | spiritvale dragon knight build | — |
| /guides/crafting-guide | 453 | 0 | 0.00% | 18.9 | 1.82% | 0.00 | spirit vale wiki | 改 title/description |
| /guides/gunslinger-guide | 443 | 4 | 0.90% | 9.8 | 1.93% | 0.47 | gunslinger guide | 改 title/description |
| /guides/shinobi-guide | 416 | 8 | 1.92% | 9.5 | 1.93% | 1.00 | shinobi build | — |
| /guides/class-leveling-guide | 338 | 7 | 2.07% | 13.6 | 1.82% | 1.14 | spirit vale leveling guide | — |
| /guides/job-change-reset | 311 | 14 | 4.50% | 6.6 | 1.93% | 2.33 | spiritvale reset stats | — |
| /guides/class-tier-list | 292 | 7 | 2.40% | 7.4 | 1.93% | 1.24 | spirit wars tier list | — |
| /guides/solo-guide | 279 | 7 | 2.51% | 18.6 | 1.82% | 1.38 | solo | — |
| /guides/weapons-guide | 269 | 4 | 1.49% | 22.4 | 0.93% | 1.60 | spirit vale wiki | — |
| /guides/advanced-artifacts-grimoires-guide | 258 | 5 | 1.94% | 8.7 | 1.93% | 1.00 | bone legion | — |
| /guides/priest-guide | 251 | 7 | 2.79% | 12.7 | 1.82% | 1.53 | spirit vale class tier list | — |
| / | 251 | 3 | 1.20% | 28.8 | 0.93% | 1.28 | spiritvale wiki | — |
| /guides/connection-server-guide | 230 | 0 | 0.00% | 5.7 | 1.93% | 0.00 | spiritvale packet loss | 改 title/description |
| /guides/pets-mounts-guide | 220 | 5 | 2.27% | 7.9 | 1.93% | 1.18 | vale mounts | — |
| /guides/wizard-guide | 206 | 3 | 1.46% | 13.3 | 1.82% | 0.80 | spiritvale wizard build | — |
| /guides/dark-fortress-guide | 196 | 0 | 0.00% | 25.4 | 0.93% | 0.00 | duskveil band wikipedia | 改 title/description |
| /guides/warrior-guide | 164 | 2 | 1.22% | 17.6 | 1.82% | 0.67 | beserler build spiritvale | — |
| /guides/endgame-guide | 138 | 2 | 1.45% | 32.9 | 0.93% | 1.56 | spiritvale guild charter | — |
| /guides/beginner-guide | 133 | 1 | 0.75% | 17.2 | 1.82% | 0.41 | spirit vale wiki | 改 title/description |
| /guides/party-exp-and-loot-sharing-guide | 122 | 1 | 0.82% | 8.3 | 1.93% | 0.42 | xp sharing | 改 title/description |
| /guides/guild-guide | 121 | 2 | 1.65% | 12.9 | 1.82% | 0.91 | spiritvale guild charter | — |

