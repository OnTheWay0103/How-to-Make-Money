# SpiritVale Wiki（spiritvalewiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-29 → 2026-12-26（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/necromancer-build-guide | 722 | 12 | 1.66% | 7.5 | 2.07% | 0.80 | spiritvale necromancer build | — |
| /guides/classes-guide | 492 | 5 | 1.02% | 22.2 | 0.42% | 2.41 | spirit vale wiki | — |
| /guides/gunslinger-guide | 484 | 6 | 1.24% | 9.1 | 2.07% | 0.60 | gunslinger guide | — |
| /guides | 474 | 2 | 0.42% | 32.7 | 0.42% | 1.00 | spirit valley guide | — |
| /guides/builds-guide | 455 | 1 | 0.22% | 29.8 | 0.42% | 0.52 | spiritvale builds | — |
| /guides/crafting-guide | 451 | 1 | 0.22% | 17.8 | 1.96% | 0.11 | spirit vale wiki | 改 title/description |
| /guides/knight-guide | 434 | 12 | 2.76% | 9.7 | 2.07% | 1.34 | spiritvale dragon knight build | — |
| /guides/shinobi-guide | 402 | 8 | 1.99% | 9.4 | 2.07% | 0.96 | shinobi build | — |
| /guides/class-leveling-guide | 345 | 7 | 2.03% | 13.4 | 1.96% | 1.03 | spirit vale leveling guide | — |
| /guides/class-tier-list | 340 | 8 | 2.35% | 7.2 | 2.07% | 1.14 | spirit wars tier list | — |
| /guides/weapons-guide | 327 | 4 | 1.22% | 19.8 | 1.96% | 0.62 | spirit vale wiki | — |
| /guides/solo-guide | 306 | 6 | 1.96% | 16.6 | 1.96% | 1.00 | solo | — |
| /guides/job-change-reset | 300 | 13 | 4.33% | 6.6 | 2.07% | 2.09 | spiritvale reset stats | — |
| /guides/advanced-artifacts-grimoires-guide | 279 | 6 | 2.15% | 8.9 | 2.07% | 1.04 | beserker grimroires spiritvale | — |
| / | 255 | 1 | 0.39% | 27.8 | 0.42% | 0.93 | spiritvale wiki | — |
| /guides/pets-mounts-guide | 252 | 5 | 1.98% | 7.6 | 2.07% | 0.96 | vale mounts | — |
| /guides/priest-guide | 246 | 4 | 1.63% | 12.3 | 1.96% | 0.83 | skillful priest | — |
| /guides/wizard-guide | 245 | 5 | 2.04% | 11.4 | 1.96% | 1.04 | spiritvale wizards always die | — |
| /guides/connection-server-guide | 237 | 1 | 0.42% | 5.8 | 2.07% | 0.20 | spiritvale packet loss | 改 title/description |
| /guides/warrior-guide | 218 | 3 | 1.38% | 15.8 | 1.96% | 0.70 | beserler build spiritvale | — |
| /guides/endgame-guide | 176 | 2 | 1.14% | 26.0 | 0.42% | 2.69 | spiritvale guild charter | — |
| /guides/beginner-guide | 143 | 3 | 2.10% | 14.1 | 1.96% | 1.07 | spirit valley walkthrough | — |
| /guides/dragon-knight-guide | 112 | 4 | 3.57% | 4.3 | 2.07% | 1.73 | spiritvale dragon knight build | — |
| /guides/party-exp-and-loot-sharing-guide | 109 | 1 | 0.92% | 7.7 | 2.07% | 0.44 | party exp | 改 title/description |
| /guides/fishing-system | 108 | 12 | 11.11% | 4.5 | 2.07% | 5.37 | fisch | — |
| /guides/guild-guide | 104 | 3 | 2.88% | 14.5 | 1.96% | 1.47 | spiritvale guild charter | — |

