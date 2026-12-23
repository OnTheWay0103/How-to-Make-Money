# SpiritVale Wiki（spiritvalewiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-25 → 2026-12-22（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/necromancer-build-guide | 759 | 13 | 1.71% | 7.8 | 1.82% | 0.94 | spiritvale necromancer build | — |
| /guides/leveling-guide | 523 | 10 | 1.91% | 11.1 | 1.91% | 1.00 | spirit vale leveling guide | — |
| /guides | 514 | 3 | 0.58% | 31.7 | 1.00% | 0.58 | spirit valley guide | — |
| /guides/classes-guide | 498 | 5 | 1.00% | 23.0 | 1.00% | 1.00 | spiritvale reset stats | — |
| /guides/builds-guide | 479 | 5 | 1.04% | 31.0 | 1.00% | 1.04 | spiritvale builds | — |
| /guides/knight-guide | 466 | 13 | 2.79% | 9.7 | 1.82% | 1.53 | spiritvale dragon knight build | — |
| /guides/crafting-guide | 464 | 1 | 0.22% | 18.4 | 1.91% | 0.11 | spirit vale wiki | 改 title/description |
| /guides/gunslinger-guide | 458 | 4 | 0.87% | 9.7 | 1.82% | 0.48 | gunslinger guide | 改 title/description |
| /guides/shinobi-guide | 415 | 8 | 1.93% | 9.4 | 1.82% | 1.06 | shinobi build | — |
| /guides/class-leveling-guide | 358 | 7 | 1.96% | 13.0 | 1.91% | 1.02 | spirit vale leveling guide | — |
| /guides/job-change-reset | 316 | 14 | 4.43% | 6.6 | 1.82% | 2.43 | spiritvale reset stats | — |
| /guides/class-tier-list | 311 | 7 | 2.25% | 7.2 | 1.82% | 1.24 | spirit wars tier list | — |
| /guides/weapons-guide | 290 | 5 | 1.72% | 21.2 | 1.00% | 1.72 | spirit vale wiki | — |
| /guides/solo-guide | 277 | 8 | 2.89% | 18.5 | 1.91% | 1.51 | solo | — |
| /guides/advanced-artifacts-grimoires-guide | 263 | 4 | 1.52% | 8.6 | 1.82% | 0.84 | beserker grimroires spiritvale | — |
| /guides/priest-guide | 252 | 7 | 2.78% | 12.9 | 1.91% | 1.45 | spirit priest | — |
| / | 244 | 2 | 0.82% | 29.3 | 1.00% | 0.82 | spiritvale wiki | — |
| /guides/dark-fortress-guide | 236 | 0 | 0.00% | 21.4 | 1.00% | 0.00 | how to counter this | 改 title/description |
| /guides/wizard-guide | 232 | 4 | 1.72% | 12.5 | 1.91% | 0.90 | spiritvale wizards always die | — |
| /guides/pets-mounts-guide | 231 | 7 | 3.03% | 7.8 | 1.82% | 1.66 | vale mounts | — |
| /guides/connection-server-guide | 229 | 1 | 0.44% | 5.9 | 1.82% | 0.24 | spiritvale packet loss | 改 title/description |
| /guides/warrior-guide | 179 | 3 | 1.68% | 16.9 | 1.91% | 0.88 | beserler build spiritvale | — |
| /guides/endgame-guide | 168 | 2 | 1.19% | 27.3 | 1.00% | 1.19 | spiritvale guild charter | — |
| /guides/beginner-guide | 134 | 3 | 2.24% | 15.1 | 1.91% | 1.17 | spirit vale leveling guide | — |
| /guides/party-exp-and-loot-sharing-guide | 128 | 1 | 0.78% | 8.2 | 1.82% | 0.43 | party exp | 改 title/description |
| /guides/guild-guide | 115 | 2 | 1.74% | 13.4 | 1.91% | 0.91 | spiritvale guild charter | — |

