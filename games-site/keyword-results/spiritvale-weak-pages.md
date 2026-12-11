# SpiritVale Wiki（spiritvalewiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-13 → 2026-12-10（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/necromancer-build-guide | 863 | 17 | 1.97% | 7.3 | 2.12% | 0.93 | spiritvale necromancer build | — |
| /guides/cards-guide | 554 | 5 | 0.90% | 23.1 | 0.80% | 1.13 | spirit vale cards | — |
| /guides/summoner-guide | 534 | 15 | 2.81% | 12.1 | 1.83% | 1.54 | spiritvale summoner build | — |
| /guides | 510 | 3 | 0.59% | 32.4 | 0.80% | 0.73 | spirit valley guide | — |
| /guides/knight-guide | 436 | 26 | 5.96% | 8.7 | 2.12% | 2.82 | spiritvale dragon knight build | — |
| /guides/builds-guide | 434 | 4 | 0.92% | 32.3 | 0.80% | 1.15 | spiritvale builds | — |
| /guides/classes-guide | 428 | 3 | 0.70% | 23.1 | 0.80% | 0.87 | spiritvale reset stats | — |
| /guides/crafting-guide | 403 | 1 | 0.25% | 19.1 | 1.83% | 0.14 | spirit vale wiki | 改 title/description |
| /guides/shinobi-guide | 398 | 9 | 2.26% | 8.9 | 2.12% | 1.07 | shinobi build | — |
| /guides/gunslinger-guide | 339 | 4 | 1.18% | 9.8 | 2.12% | 0.56 | gunslinger guide | — |
| /guides/combat-controls-guide | 300 | 7 | 2.33% | 11.2 | 1.83% | 1.28 | how do you fight? | — |
| /guides/job-change-reset | 297 | 10 | 3.37% | 6.8 | 2.12% | 1.59 | 선릿밸리 스킬 초기화 | — |
| /guides/priest-guide | 266 | 10 | 3.76% | 11.1 | 1.83% | 2.06 | spirit vale class tier list | — |
| /guides/solo-guide | 263 | 7 | 2.66% | 18.6 | 1.83% | 1.46 | spirit vale class tier list | — |
| /guides/class-tier-list | 249 | 8 | 3.21% | 6.9 | 2.12% | 1.52 | spirit wars tier list | — |
| /guides/class-leveling-guide | 245 | 3 | 1.22% | 14.8 | 1.83% | 0.67 | spirit vale leveling guide | — |
| /guides/advanced-artifacts-grimoires-guide | 237 | 4 | 1.69% | 9.0 | 2.12% | 0.80 | bone legion | — |
| /guides/wizard-guide | 219 | 4 | 1.83% | 12.5 | 1.83% | 1.00 | spirit vale wizard build | — |
| /guides/pets-mounts-guide | 215 | 5 | 2.33% | 6.5 | 2.12% | 1.10 | — | — |
| / | 211 | 3 | 1.42% | 28.6 | 0.80% | 1.77 | spiritvale wiki | — |
| /guides/connection-server-guide | 187 | 0 | 0.00% | 6.5 | 2.12% | 0.00 | spiritvale ping | 改 title/description |
| /guides/dark-fortress-guide | 168 | 0 | 0.00% | 25.5 | 0.80% | 0.00 | duskveil band wikipedia | 改 title/description |
| /guides/weapons-guide | 159 | 2 | 1.26% | 25.9 | 0.80% | 1.57 | spirit vale wiki | — |
| /guides/party-exp-and-loot-sharing-guide | 148 | 0 | 0.00% | 8.8 | 2.12% | 0.00 | xp sharing | 改 title/description |
| /guides/beginner-guide | 137 | 0 | 0.00% | 19.7 | 1.83% | 0.00 | spirit vale wiki | 改 title/description |
| /guides/guild-guide | 118 | 2 | 1.69% | 12.3 | 1.83% | 0.93 | guild walkthrough | — |
| /guides/endgame-guide | 117 | 0 | 0.00% | 33.8 | 0.80% | 0.00 | spirit vale wiki | 改 title/description |

