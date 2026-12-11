# SpiritVale Wiki（spiritvalewiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-13 → 2026-12-10（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/necromancer-build-guide | 878 | 18 | 2.05% | 7.2 | 2.25% | 0.91 | spiritvale necromancer build | — |
| /guides/cards-guide | 573 | 5 | 0.87% | 22.9 | 0.78% | 1.12 | spirit vale cards | — |
| /guides/summoner-guide | 560 | 15 | 2.68% | 11.9 | 1.78% | 1.51 | spiritvale summoner build | — |
| /guides | 518 | 3 | 0.58% | 32.4 | 0.78% | 0.75 | spirit valley guide | — |
| /guides/builds-guide | 443 | 4 | 0.90% | 32.3 | 0.78% | 1.16 | spiritvale builds | — |
| /guides/knight-guide | 442 | 26 | 5.88% | 8.9 | 2.25% | 2.61 | spiritvale dragon knight build | — |
| /guides/classes-guide | 442 | 3 | 0.68% | 23.6 | 0.78% | 0.88 | spiritvale reset stats | — |
| /guides/crafting-guide | 422 | 1 | 0.24% | 19.1 | 1.78% | 0.13 | spirit vale wiki | 改 title/description |
| /guides/shinobi-guide | 393 | 8 | 2.04% | 9.3 | 2.25% | 0.90 | shinobi build | — |
| /guides/gunslinger-guide | 356 | 4 | 1.12% | 9.9 | 2.25% | 0.50 | gunslinger guide | 改 title/description |
| /guides/combat-controls-guide | 305 | 7 | 2.30% | 11.2 | 1.78% | 1.29 | how do you fight? | — |
| /guides/job-change-reset | 293 | 11 | 3.75% | 6.6 | 2.25% | 1.67 | 선릿밸리 스킬 초기화 | — |
| /guides/solo-guide | 269 | 6 | 2.23% | 18.7 | 1.78% | 1.25 | solo | — |
| /guides/priest-guide | 267 | 11 | 4.12% | 11.2 | 1.78% | 2.32 | spirit vale class tier list | — |
| /guides/class-tier-list | 256 | 7 | 2.73% | 7.2 | 2.25% | 1.22 | spirit wars tier list | — |
| /guides/class-leveling-guide | 256 | 3 | 1.17% | 14.9 | 1.78% | 0.66 | spirit vale leveling guide | — |
| /guides/advanced-artifacts-grimoires-guide | 245 | 6 | 2.45% | 9.0 | 2.25% | 1.09 | bone legion | — |
| /guides/pets-mounts-guide | 229 | 6 | 2.62% | 6.4 | 2.25% | 1.16 | — | — |
| /guides/wizard-guide | 225 | 4 | 1.78% | 12.6 | 1.78% | 1.00 | spirit vale wizard build | — |
| / | 222 | 3 | 1.35% | 28.2 | 0.78% | 1.74 | spiritvale wiki | — |
| /guides/connection-server-guide | 195 | 0 | 0.00% | 6.4 | 2.25% | 0.00 | spiritvale fps drop | 改 title/description |
| /guides/weapons-guide | 182 | 2 | 1.10% | 26.8 | 0.78% | 1.42 | spirit vale wiki | — |
| /guides/dark-fortress-guide | 176 | 0 | 0.00% | 26.4 | 0.78% | 0.00 | duskveil band wikipedia | 改 title/description |
| /guides/party-exp-and-loot-sharing-guide | 142 | 0 | 0.00% | 9.0 | 2.25% | 0.00 | xp sharing | 改 title/description |
| /guides/beginner-guide | 135 | 0 | 0.00% | 19.8 | 1.78% | 0.00 | spirit vale wiki | 改 title/description |
| /guides/endgame-guide | 127 | 0 | 0.00% | 34.3 | 0.78% | 0.00 | spirit vale wiki | 改 title/description |
| /guides/guild-guide | 119 | 2 | 1.68% | 13.2 | 1.78% | 0.95 | guild walkthrough | — |

