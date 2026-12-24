# SpiritVale Wiki（spiritvalewiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-26 → 2026-12-23（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/necromancer-build-guide | 741 | 13 | 1.75% | 7.9 | 1.85% | 0.95 | spiritvale necromancer build | — |
| /guides | 508 | 3 | 0.59% | 32.1 | 0.82% | 0.72 | spirit valley guide | — |
| /guides/classes-guide | 497 | 5 | 1.01% | 22.4 | 0.82% | 1.23 | spirit vale wiki | — |
| /guides/builds-guide | 481 | 4 | 0.83% | 30.5 | 0.82% | 1.02 | spiritvale builds | — |
| /guides/crafting-guide | 470 | 1 | 0.21% | 18.3 | 1.75% | 0.12 | spirit vale wiki | 改 title/description |
| /guides/gunslinger-guide | 469 | 5 | 1.07% | 9.6 | 1.85% | 0.58 | gunslinger guide | — |
| /guides/knight-guide | 467 | 13 | 2.78% | 9.8 | 1.85% | 1.50 | spiritvale dragon knight build | — |
| /guides/shinobi-guide | 411 | 8 | 1.95% | 9.4 | 1.85% | 1.05 | shinobi build | — |
| /guides/class-leveling-guide | 356 | 7 | 1.97% | 13.0 | 1.75% | 1.12 | spirit vale leveling guide | — |
| /guides/class-tier-list | 321 | 8 | 2.49% | 7.3 | 1.85% | 1.35 | spirit wars tier list | — |
| /guides/combat-controls-guide | 320 | 3 | 0.94% | 11.1 | 1.75% | 0.53 | wie mache ich das ? | — |
| /guides/job-change-reset | 314 | 14 | 4.46% | 6.6 | 1.85% | 2.41 | spiritvale reset stats | — |
| /guides/solo-guide | 284 | 8 | 2.82% | 18.1 | 1.75% | 1.61 | solo | — |
| /guides/advanced-artifacts-grimoires-guide | 273 | 4 | 1.47% | 8.8 | 1.85% | 0.79 | beserker grimroires spiritvale | — |
| / | 249 | 2 | 0.80% | 29.4 | 0.82% | 0.98 | spiritvale wiki | — |
| /guides/priest-guide | 241 | 5 | 2.07% | 13.2 | 1.75% | 1.18 | spirit priest | — |
| /guides/dark-fortress-guide | 237 | 0 | 0.00% | 21.5 | 0.82% | 0.00 | how to counter this | 改 title/description |
| /guides/pets-mounts-guide | 235 | 7 | 2.98% | 7.8 | 1.85% | 1.61 | vale mounts | — |
| /guides/wizard-guide | 235 | 4 | 1.70% | 12.3 | 1.75% | 0.97 | spiritvale wizards always die | — |
| /guides/connection-server-guide | 228 | 1 | 0.44% | 5.9 | 1.85% | 0.24 | spiritvale packet loss | 改 title/description |
| /guides/warrior-guide | 188 | 3 | 1.60% | 16.7 | 1.75% | 0.91 | beserler build spiritvale | — |
| /guides/endgame-guide | 171 | 2 | 1.17% | 27.0 | 0.82% | 1.43 | spiritvale guild charter | — |
| /guides/beginner-guide | 137 | 3 | 2.19% | 14.8 | 1.75% | 1.25 | spirit vale leveling guide | — |
| /guides/party-exp-and-loot-sharing-guide | 127 | 1 | 0.79% | 8.1 | 1.85% | 0.43 | party exp | 改 title/description |
| /guides/guild-guide | 114 | 2 | 1.75% | 13.5 | 1.75% | 1.00 | spiritvale guild charter | — |

