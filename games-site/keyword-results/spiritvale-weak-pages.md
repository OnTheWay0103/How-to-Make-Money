# SpiritVale Wiki（spiritvalewiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-27 → 2026-12-24（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/necromancer-build-guide | 704 | 12 | 1.70% | 7.9 | 1.99% | 0.86 | spiritvale necromancer build | — |
| /guides/classes-guide | 501 | 5 | 1.00% | 22.4 | 0.60% | 1.65 | spirit vale wiki | — |
| /guides | 497 | 2 | 0.40% | 32.0 | 0.60% | 0.67 | spirit valley guide | — |
| /guides/gunslinger-guide | 478 | 5 | 1.05% | 9.3 | 1.99% | 0.53 | gunslinger guide | — |
| /guides/builds-guide | 475 | 2 | 0.42% | 30.2 | 0.60% | 0.70 | spiritvale builds | — |
| /guides/crafting-guide | 471 | 1 | 0.21% | 18.1 | 1.99% | 0.11 | spirit vale wiki | 改 title/description |
| /guides/knight-guide | 449 | 13 | 2.90% | 9.4 | 1.99% | 1.45 | spiritvale dragon knight build | — |
| /guides/shinobi-guide | 420 | 9 | 2.14% | 9.5 | 1.99% | 1.08 | shinobi build | — |
| /guides/class-leveling-guide | 351 | 7 | 1.99% | 13.4 | 1.99% | 1.00 | spirit vale leveling guide | — |
| /guides/class-tier-list | 325 | 8 | 2.46% | 7.2 | 1.99% | 1.24 | spirit wars tier list | — |
| /guides/combat-controls-guide | 311 | 3 | 0.96% | 11.2 | 1.99% | 0.48 | wie mache ich das ? | 改 title/description |
| /guides/job-change-reset | 309 | 14 | 4.53% | 6.5 | 1.99% | 2.28 | spiritvale reset stats | — |
| /guides/solo-guide | 283 | 7 | 2.47% | 17.7 | 1.99% | 1.24 | solo | — |
| /guides/advanced-artifacts-grimoires-guide | 272 | 5 | 1.84% | 8.9 | 1.99% | 0.92 | beserker grimroires spiritvale | — |
| / | 254 | 2 | 0.79% | 29.5 | 0.60% | 1.30 | spiritvale wiki | — |
| /guides/pets-mounts-guide | 244 | 7 | 2.87% | 7.7 | 1.99% | 1.44 | vale mounts | — |
| /guides/wizard-guide | 244 | 3 | 1.23% | 11.8 | 1.99% | 0.62 | spiritvale wizards always die | — |
| /guides/priest-guide | 239 | 5 | 2.09% | 13.0 | 1.99% | 1.05 | spirit priest | — |
| /guides/dark-fortress-guide | 237 | 0 | 0.00% | 21.1 | 0.60% | 0.00 | how to counter this | 改 title/description |
| /guides/connection-server-guide | 234 | 1 | 0.43% | 5.8 | 1.99% | 0.21 | spiritvale packet loss | 改 title/description |
| /guides/warrior-guide | 196 | 3 | 1.53% | 16.6 | 1.99% | 0.77 | beserler build spiritvale | — |
| /guides/endgame-guide | 167 | 2 | 1.20% | 27.4 | 0.60% | 1.98 | spiritvale guild charter | — |
| /guides/beginner-guide | 146 | 3 | 2.05% | 13.6 | 1.99% | 1.03 | spirit valley walkthrough | — |
| /guides/party-exp-and-loot-sharing-guide | 122 | 1 | 0.82% | 8.3 | 1.99% | 0.41 | party exp | 改 title/description |
| /guides/guild-guide | 109 | 3 | 2.75% | 14.0 | 1.99% | 1.38 | spiritvale guild charter | — |

