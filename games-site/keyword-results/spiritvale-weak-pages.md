# SpiritVale Wiki（spiritvalewiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-17 → 2026-12-14（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/necromancer-build-guide | 835 | 16 | 1.92% | 7.4 | 2.24% | 0.86 | spiritvale necromancer build | — |
| /guides/summoner-guide | 611 | 16 | 2.62% | 11.7 | 1.92% | 1.36 | spiritvale summoner build | — |
| /guides/cards-guide | 598 | 4 | 0.67% | 22.8 | 0.67% | 1.00 | spirit vale cards | — |
| /guides | 540 | 3 | 0.56% | 32.0 | 0.67% | 0.83 | spirit valley guide | — |
| /guides/classes-guide | 472 | 3 | 0.64% | 23.8 | 0.67% | 0.95 | spiritvale reset stats | — |
| /guides/builds-guide | 469 | 4 | 0.85% | 31.6 | 0.67% | 1.28 | spiritvale builds | — |
| /guides/leveling-guide | 468 | 12 | 2.56% | 11.2 | 1.92% | 1.33 | spirit vale leveling guide | — |
| /guides/knight-guide | 445 | 21 | 4.72% | 9.4 | 2.24% | 2.11 | spiritvale dragon knight build | — |
| /guides/crafting-guide | 437 | 1 | 0.23% | 19.0 | 1.92% | 0.12 | spirit vale wiki | 改 title/description |
| /guides/shinobi-guide | 400 | 8 | 2.00% | 9.4 | 2.24% | 0.89 | shinobi build | — |
| /guides/job-change-reset | 302 | 13 | 4.30% | 6.4 | 2.24% | 1.92 | spiritvale reset stats | — |
| /guides/class-leveling-guide | 291 | 3 | 1.03% | 14.6 | 1.92% | 0.54 | spirit vale leveling guide | — |
| /guides/priest-guide | 271 | 10 | 3.69% | 11.9 | 1.92% | 1.92 | spirit vale class tier list | — |
| /guides/advanced-artifacts-grimoires-guide | 268 | 6 | 2.24% | 8.8 | 2.24% | 1.00 | bone legion | — |
| /guides/class-tier-list | 261 | 6 | 2.30% | 7.0 | 2.24% | 1.03 | spirit wars tier list | — |
| /guides/solo-guide | 256 | 5 | 1.95% | 19.7 | 1.92% | 1.02 | solo | — |
| / | 235 | 3 | 1.28% | 28.6 | 0.67% | 1.91 | spiritvale wiki | — |
| /guides/pets-mounts-guide | 221 | 6 | 2.71% | 6.5 | 2.24% | 1.21 | — | — |
| /guides/weapons-guide | 211 | 2 | 0.95% | 25.6 | 0.67% | 1.42 | spirit vale wiki | — |
| /guides/wizard-guide | 208 | 4 | 1.92% | 13.3 | 1.92% | 1.00 | spirit vale wizard build | — |
| /guides/connection-server-guide | 198 | 0 | 0.00% | 6.2 | 2.24% | 0.00 | spiritvale fps drop | 改 title/description |
| /guides/dark-fortress-guide | 186 | 0 | 0.00% | 25.8 | 0.67% | 0.00 | duskveil band wikipedia | 改 title/description |
| /guides/party-exp-and-loot-sharing-guide | 143 | 0 | 0.00% | 9.0 | 2.24% | 0.00 | xp sharing | 改 title/description |
| /guides/endgame-guide | 136 | 0 | 0.00% | 33.6 | 0.67% | 0.00 | spirit vale wiki | 改 title/description |
| /guides/beginner-guide | 131 | 0 | 0.00% | 19.8 | 1.92% | 0.00 | spirit vale wiki | 改 title/description |
| /guides/guild-guide | 121 | 2 | 1.65% | 12.8 | 1.92% | 0.86 | guild walkthrough | — |
| /guides/warrior-guide | 112 | 1 | 0.89% | 21.3 | 0.67% | 1.33 | beserler build spiritvale | — |

