# SpiritVale Wiki（spiritvalewiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-14 → 2026-12-11（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/necromancer-build-guide | 868 | 18 | 2.07% | 7.2 | 2.31% | 0.90 | spiritvale necromancer build | — |
| /guides/cards-guide | 586 | 4 | 0.68% | 23.0 | 0.68% | 1.00 | spirit vale cards | — |
| /guides/summoner-guide | 575 | 15 | 2.61% | 11.8 | 1.78% | 1.47 | spiritvale summoner build | — |
| /guides | 525 | 3 | 0.57% | 32.1 | 0.68% | 0.84 | spirit valley guide | — |
| /guides/builds-guide | 454 | 4 | 0.88% | 32.1 | 0.68% | 1.29 | spiritvale builds | — |
| /guides/classes-guide | 449 | 3 | 0.67% | 23.4 | 0.68% | 0.98 | spiritvale reset stats | — |
| /guides/knight-guide | 440 | 22 | 5.00% | 9.2 | 2.31% | 2.17 | spiritvale dragon knight build | — |
| /guides/crafting-guide | 432 | 1 | 0.23% | 19.0 | 1.78% | 0.13 | spirit vale wiki | 改 title/description |
| /guides/shinobi-guide | 391 | 8 | 2.05% | 9.5 | 2.31% | 0.89 | shinobi build | — |
| /guides/combat-controls-guide | 304 | 6 | 1.97% | 11.4 | 1.78% | 1.11 | how do you fight? | — |
| /guides/job-change-reset | 290 | 13 | 4.48% | 6.6 | 2.31% | 1.94 | spiritvale reset stats | — |
| /guides/solo-guide | 278 | 6 | 2.16% | 18.2 | 1.78% | 1.21 | solo | — |
| /guides/class-leveling-guide | 272 | 3 | 1.10% | 15.1 | 1.78% | 0.62 | spirit vale leveling guide | — |
| /guides/priest-guide | 270 | 10 | 3.70% | 11.8 | 1.78% | 2.08 | spirit vale class tier list | — |
| /guides/class-tier-list | 260 | 7 | 2.69% | 6.9 | 2.31% | 1.17 | spirit wars tier list | — |
| /guides/advanced-artifacts-grimoires-guide | 260 | 6 | 2.31% | 8.9 | 2.31% | 1.00 | bone legion | — |
| /guides/wizard-guide | 225 | 4 | 1.78% | 12.7 | 1.78% | 1.00 | spirit vale wizard build | — |
| / | 224 | 3 | 1.34% | 28.6 | 0.68% | 1.96 | spiritvale wiki | — |
| /guides/pets-mounts-guide | 221 | 7 | 3.17% | 6.5 | 2.31% | 1.37 | — | — |
| /guides/weapons-guide | 193 | 2 | 1.04% | 26.5 | 0.68% | 1.52 | spirit vale wiki | — |
| /guides/connection-server-guide | 190 | 0 | 0.00% | 6.4 | 2.31% | 0.00 | spiritvale ping | 改 title/description |
| /guides/dark-fortress-guide | 181 | 0 | 0.00% | 26.1 | 0.68% | 0.00 | duskveil band wikipedia | 改 title/description |
| /guides/party-exp-and-loot-sharing-guide | 145 | 0 | 0.00% | 8.9 | 2.31% | 0.00 | xp sharing | 改 title/description |
| /guides/beginner-guide | 142 | 0 | 0.00% | 19.5 | 1.78% | 0.00 | spirit vale wiki | 改 title/description |
| /guides/endgame-guide | 131 | 0 | 0.00% | 33.9 | 0.68% | 0.00 | spirit vale wiki | 改 title/description |
| /guides/guild-guide | 119 | 2 | 1.68% | 13.2 | 1.78% | 0.95 | guild walkthrough | — |
| /guides/warrior-guide | 101 | 1 | 0.99% | 22.3 | 0.68% | 1.45 | beserler build spiritvale | — |

