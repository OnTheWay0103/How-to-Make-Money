# SpiritVale Wiki（spiritvalewiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-02 → 2026-12-29（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/necromancer-build-guide | 745 | 12 | 1.61% | 6.9 | 2.33% | 0.69 | spiritvale necromancer build | — |
| /guides/cards-guide | 593 | 5 | 0.84% | 19.1 | 1.61% | 0.52 | spiritvale cards | — |
| /guides/gunslinger-guide | 494 | 6 | 1.21% | 9.0 | 2.33% | 0.52 | gunslinger guide | — |
| /guides/classes-guide | 484 | 5 | 1.03% | 21.1 | 0.67% | 1.54 | spirit vale classes | — |
| /guides/builds-guide | 446 | 3 | 0.67% | 28.6 | 0.67% | 1.00 | spiritvale builds | — |
| /guides/crafting-guide | 439 | 2 | 0.46% | 16.2 | 1.61% | 0.28 | spirit vale wiki | 改 title/description |
| /guides/knight-guide | 431 | 12 | 2.78% | 9.6 | 2.33% | 1.19 | spiritvale dragon knight build | — |
| /guides | 424 | 2 | 0.47% | 32.8 | 0.67% | 0.70 | spirit valley guide | — |
| /guides/shinobi-guide | 368 | 9 | 2.45% | 8.8 | 2.33% | 1.05 | shinobi build | — |
| /guides/class-tier-list | 355 | 10 | 2.82% | 7.0 | 2.33% | 1.21 | spirit wars tier list | — |
| /guides/weapons-guide | 341 | 4 | 1.17% | 19.5 | 1.61% | 0.73 | spirit vale wiki | — |
| /guides/combat-controls-guide | 332 | 2 | 0.60% | 9.5 | 2.33% | 0.26 | wie mache ich das ? | 改 title/description |
| /guides/class-leveling-guide | 331 | 8 | 2.42% | 13.2 | 1.61% | 1.50 | spirit vale leveling guide | — |
| /guides/job-change-reset | 322 | 13 | 4.04% | 6.5 | 2.33% | 1.73 | spiritvale reset stats | — |
| /guides/solo-guide | 310 | 5 | 1.61% | 15.9 | 1.61% | 1.00 | solo | — |
| /guides/advanced-artifacts-grimoires-guide | 300 | 7 | 2.33% | 8.5 | 2.33% | 1.00 | beserker grimroires spiritvale | — |
| / | 257 | 1 | 0.39% | 25.3 | 0.67% | 0.58 | spiritvale wiki | — |
| /guides/pets-mounts-guide | 253 | 5 | 1.98% | 7.4 | 2.33% | 0.85 | vale mounts | — |
| /guides/connection-server-guide | 236 | 1 | 0.42% | 5.8 | 2.33% | 0.18 | spiritvale jitter | 改 title/description |
| /guides/warrior-guide | 236 | 5 | 2.12% | 15.3 | 1.61% | 1.31 | beserler build spiritvale | — |
| /guides/priest-guide | 229 | 4 | 1.75% | 11.8 | 1.61% | 1.08 | skillful priest | — |
| /guides/endgame-guide | 171 | 2 | 1.17% | 23.7 | 0.67% | 1.74 | spiritvale guild charter | — |
| /guides/dragon-knight-guide | 162 | 5 | 3.09% | 4.2 | 2.33% | 1.32 | spirit vale dragon knight | — |
| /guides/beginner-guide | 142 | 4 | 2.82% | 13.1 | 1.61% | 1.75 | spirit valley walkthrough | — |
| /guides/fishing-system | 117 | 13 | 11.11% | 4.6 | 2.33% | 4.76 | fisch | — |
| /guides/party-exp-and-loot-sharing-guide | 111 | 1 | 0.90% | 7.5 | 2.33% | 0.39 | party exp | 改 title/description |
| /guides/dungeon-guide | 105 | 0 | 0.00% | 15.6 | 1.61% | 0.00 | spirit valley walkthrough | 改 title/description |

