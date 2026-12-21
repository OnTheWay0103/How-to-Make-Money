# SpiritVale Wiki（spiritvalewiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-23 → 2026-12-20（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/necromancer-build-guide | 742 | 13 | 1.75% | 7.8 | 2.22% | 0.79 | spiritvale necromancer build | — |
| /guides/summoner-guide | 706 | 17 | 2.41% | 11.2 | 1.87% | 1.29 | spiritvale summoner build | — |
| /guides/cards-guide | 621 | 4 | 0.64% | 21.8 | 0.92% | 0.70 | spiritvale cards | — |
| /guides | 524 | 3 | 0.57% | 31.9 | 0.92% | 0.62 | spirit valley guide | — |
| /guides/classes-guide | 499 | 4 | 0.80% | 23.4 | 0.92% | 0.87 | spiritvale reset stats | — |
| /guides/leveling-guide | 496 | 11 | 2.22% | 11.1 | 1.87% | 1.19 | spirit vale leveling guide | — |
| /guides/builds-guide | 478 | 5 | 1.05% | 31.0 | 0.92% | 1.13 | spiritvale builds | — |
| /guides/knight-guide | 457 | 16 | 3.50% | 9.7 | 2.22% | 1.58 | spiritvale dragon knight build | — |
| /guides/crafting-guide | 450 | 1 | 0.22% | 19.0 | 1.87% | 0.12 | spirit vale wiki | 改 title/description |
| /guides/gunslinger-guide | 425 | 4 | 0.94% | 9.9 | 2.22% | 0.42 | gunslinger guide | 改 title/description |
| /guides/shinobi-guide | 419 | 9 | 2.15% | 9.3 | 2.22% | 0.97 | shinobi build | — |
| /guides/class-leveling-guide | 336 | 7 | 2.08% | 13.7 | 1.87% | 1.12 | spirit vale leveling guide | — |
| /guides/job-change-reset | 312 | 14 | 4.49% | 6.7 | 2.22% | 2.02 | spiritvale reset stats | — |
| /guides/class-tier-list | 294 | 7 | 2.38% | 7.2 | 2.22% | 1.07 | spirit wars tier list | — |
| /guides/solo-guide | 277 | 7 | 2.53% | 18.6 | 1.87% | 1.35 | solo | — |
| /guides/advanced-artifacts-grimoires-guide | 262 | 6 | 2.29% | 8.7 | 2.22% | 1.03 | bone legion | — |
| /guides/weapons-guide | 260 | 4 | 1.54% | 22.8 | 0.92% | 1.67 | spirit vale wiki | — |
| / | 253 | 3 | 1.19% | 28.7 | 0.92% | 1.28 | spiritvale wiki | — |
| /guides/priest-guide | 249 | 8 | 3.21% | 12.8 | 1.87% | 1.72 | spirit vale class tier list | — |
| /guides/connection-server-guide | 223 | 0 | 0.00% | 5.9 | 2.22% | 0.00 | spiritvale packet loss | 改 title/description |
| /guides/pets-mounts-guide | 222 | 6 | 2.70% | 7.9 | 2.22% | 1.22 | vale mounts | — |
| /guides/wizard-guide | 211 | 3 | 1.42% | 13.2 | 1.87% | 0.76 | spiritvale wizard build | — |
| /guides/dark-fortress-guide | 195 | 0 | 0.00% | 25.5 | 0.92% | 0.00 | duskveil band wikipedia | 改 title/description |
| /guides/warrior-guide | 156 | 2 | 1.28% | 18.1 | 1.87% | 0.69 | beserler build spiritvale | — |
| /guides/endgame-guide | 140 | 2 | 1.43% | 31.8 | 0.92% | 1.55 | spirit vale wiki | — |
| /guides/beginner-guide | 136 | 1 | 0.74% | 18.1 | 1.87% | 0.39 | spirit vale wiki | 改 title/description |
| /guides/party-exp-and-loot-sharing-guide | 121 | 1 | 0.83% | 8.4 | 2.22% | 0.37 | xp sharing | 改 title/description |
| /guides/guild-guide | 121 | 2 | 1.65% | 13.0 | 1.87% | 0.88 | spiritvale guild charter | — |

