# SpiritVale Wiki（spiritvalewiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-15 → 2026-12-12（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/necromancer-build-guide | 850 | 17 | 2.00% | 7.3 | 2.26% | 0.89 | spiritvale necromancer build | — |
| /guides/cards-guide | 597 | 4 | 0.67% | 22.8 | 0.67% | 1.00 | spirit vale cards | — |
| /guides/summoner-guide | 594 | 15 | 2.53% | 11.7 | 1.82% | 1.39 | spiritvale summoner build | — |
| /guides | 539 | 3 | 0.56% | 31.8 | 0.67% | 0.83 | spirit valley guide | — |
| /guides/classes-guide | 464 | 3 | 0.65% | 23.6 | 0.67% | 0.96 | spiritvale reset stats | — |
| /guides/leveling-guide | 462 | 12 | 2.60% | 11.1 | 1.82% | 1.43 | spirit vale leveling guide | — |
| /guides/builds-guide | 459 | 4 | 0.87% | 31.9 | 0.67% | 1.30 | spiritvale builds | — |
| /guides/knight-guide | 443 | 21 | 4.74% | 9.4 | 2.26% | 2.10 | spiritvale dragon knight build | — |
| /guides/crafting-guide | 426 | 1 | 0.23% | 19.2 | 1.82% | 0.13 | spirit vale wiki | 改 title/description |
| /guides/shinobi-guide | 395 | 8 | 2.03% | 9.5 | 2.26% | 0.90 | shinobi build | — |
| /guides/combat-controls-guide | 312 | 6 | 1.92% | 11.2 | 1.82% | 1.06 | how do you fight? | — |
| /guides/job-change-reset | 295 | 13 | 4.41% | 6.5 | 2.26% | 1.95 | spiritvale reset stats | — |
| /guides/class-leveling-guide | 280 | 3 | 1.07% | 14.9 | 1.82% | 0.59 | spirit vale leveling guide | — |
| /guides/priest-guide | 275 | 12 | 4.36% | 11.6 | 1.82% | 2.40 | spirit vale class tier list | — |
| /guides/solo-guide | 267 | 5 | 1.87% | 19.1 | 1.82% | 1.03 | solo | — |
| /guides/advanced-artifacts-grimoires-guide | 266 | 6 | 2.26% | 8.8 | 2.26% | 1.00 | bone legion | — |
| /guides/class-tier-list | 261 | 7 | 2.68% | 6.9 | 2.26% | 1.19 | spirit wars tier list | — |
| / | 231 | 3 | 1.30% | 28.6 | 0.67% | 1.94 | spiritvale wiki | — |
| /guides/wizard-guide | 226 | 4 | 1.77% | 12.7 | 1.82% | 0.97 | spirit vale wizard build | — |
| /guides/pets-mounts-guide | 218 | 7 | 3.21% | 6.5 | 2.26% | 1.42 | — | — |
| /guides/weapons-guide | 201 | 2 | 1.00% | 25.9 | 0.67% | 1.49 | spirit vale wiki | — |
| /guides/connection-server-guide | 198 | 0 | 0.00% | 6.3 | 2.26% | 0.00 | spiritvale jitter | 改 title/description |
| /guides/dark-fortress-guide | 183 | 0 | 0.00% | 25.9 | 0.67% | 0.00 | duskveil band wikipedia | 改 title/description |
| /guides/party-exp-and-loot-sharing-guide | 145 | 0 | 0.00% | 8.8 | 2.26% | 0.00 | xp sharing | 改 title/description |
| /guides/beginner-guide | 134 | 0 | 0.00% | 18.6 | 1.82% | 0.00 | spirit vale wiki | 改 title/description |
| /guides/endgame-guide | 134 | 0 | 0.00% | 33.7 | 0.67% | 0.00 | spirit vale wiki | 改 title/description |
| /guides/guild-guide | 120 | 2 | 1.67% | 13.0 | 1.82% | 0.92 | guild walkthrough | — |
| /guides/warrior-guide | 106 | 1 | 0.94% | 22.0 | 0.67% | 1.41 | beserler build spiritvale | — |

