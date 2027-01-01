# SpiritVale Wiki（spiritvalewiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-03 → 2026-12-30（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **主判定表只用 GSC 的 CTR 口径**（批 1）；GA4 sessions / 参与率的联合判定见文末「GA4 落地页参与率」节（2027-01-01 起，批 2）——取不到 GA4 时不显示该节，MUST NOT 假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/summoner-guide | 850 | 19 | 2.24% | 9.7 | 2.29% | 0.98 | spiritvale summoner build | — |
| /guides/necromancer-build-guide | 761 | 12 | 1.58% | 6.6 | 2.29% | 0.69 | spiritvale necromancer build | — |
| /guides/cards-guide | 582 | 6 | 1.03% | 18.8 | 1.36% | 0.76 | spiritvale cards | — |
| /guides/gunslinger-guide | 491 | 6 | 1.22% | 8.6 | 2.29% | 0.53 | gunslinger guide | — |
| /guides/classes-guide | 472 | 7 | 1.48% | 21.1 | 0.93% | 1.59 | spirit vale classes | — |
| /guides/builds-guide | 428 | 4 | 0.93% | 28.0 | 0.93% | 1.00 | spiritvale builds | — |
| /guides/knight-guide | 427 | 12 | 2.81% | 9.4 | 2.29% | 1.23 | spiritvale dragon knight build | — |
| /guides/crafting-guide | 425 | 2 | 0.47% | 16.1 | 1.36% | 0.35 | spirit vale wiki | 改 title/description |
| /guides | 408 | 2 | 0.49% | 33.0 | 0.93% | 0.52 | spirit valley guide | — |
| /guides/class-tier-list | 381 | 10 | 2.62% | 7.1 | 2.29% | 1.15 | spirit wars tier list | — |
| /guides/shinobi-guide | 366 | 9 | 2.46% | 8.6 | 2.29% | 1.07 | shinobi build | — |
| /guides/combat-controls-guide | 349 | 2 | 0.57% | 9.3 | 2.29% | 0.25 | wie mache ich das ? | 改 title/description |
| /guides/weapons-guide | 348 | 4 | 1.15% | 19.4 | 1.36% | 0.85 | spirit vale wiki | — |
| /guides/class-leveling-guide | 325 | 9 | 2.77% | 13.4 | 1.36% | 2.04 | spirit vale leveling guide | — |
| /guides/job-change-reset | 324 | 14 | 4.32% | 6.5 | 2.29% | 1.89 | spiritvale reset stats | — |
| /guides/solo-guide | 320 | 5 | 1.56% | 15.0 | 1.36% | 1.15 | solo | — |
| /guides/advanced-artifacts-grimoires-guide | 299 | 7 | 2.34% | 8.4 | 2.29% | 1.02 | beserker grimroires spiritvale | — |
| / | 268 | 2 | 0.75% | 23.5 | 0.93% | 0.80 | spiritvale wiki | — |
| /guides/pets-mounts-guide | 252 | 5 | 1.98% | 7.4 | 2.29% | 0.87 | vale mounts | — |
| /guides/warrior-guide | 245 | 6 | 2.45% | 15.0 | 1.36% | 1.81 | beserler build spiritvale | — |
| /guides/connection-server-guide | 244 | 1 | 0.41% | 5.8 | 2.29% | 0.18 | spiritvale jitter | 改 title/description |
| /guides/priest-guide | 237 | 4 | 1.69% | 11.7 | 1.36% | 1.24 | skillful priest | — |
| /guides/dark-fortress-guide | 232 | 0 | 0.00% | 18.9 | 1.36% | 0.00 | spiritvale bosses | 改 title/description |
| /guides/dragon-knight-guide | 180 | 5 | 2.78% | 4.2 | 2.29% | 1.21 | spirit vale dragon knight | — |
| /guides/endgame-guide | 174 | 2 | 1.15% | 23.6 | 0.93% | 1.23 | spiritvale guild charter | — |
| /guides/beginner-guide | 143 | 4 | 2.80% | 12.9 | 1.36% | 2.06 | spiritvale guide | — |
| /guides/dungeon-guide | 116 | 0 | 0.00% | 15.4 | 1.36% | 0.00 | spirit valley walkthrough | 改 title/description |
| /guides/fishing-system | 112 | 14 | 12.50% | 5.0 | 2.29% | 5.46 | fisch | — |
| /guides/party-exp-and-loot-sharing-guide | 111 | 1 | 0.90% | 7.3 | 2.29% | 0.39 | party exp | 改 title/description |

## GA4 落地页参与率（§4.2 批 2：词页不匹配，2027-01-01 加）

- 口径：GSC 弱页行 join GA4 topPages（pagePath，近 30 天）；sessions ≥ 20 且 engagementRate 比本站参与率中位数（36.4%）低 10 个百分点以上 → 判「词页不匹配」。
- 动作三选一：改首段直答 / 拆页（词跨两个意图）/ 补内容（词比页深）。sessions < 20 不服判定（样本不足）。
- 只 join 得到 GA4 topPages 里出现的页（每站 top 10 PV 页），不在 top 10 的弱页不显示。

| 落地页 | GSC CTR | GA4 sessions | GA4 参与率 | 差值 vs 中位数 | 判定 |
|---|---|---:|---:|---:|---|
| /guides | 0.49% | 30 | 33.33% | -3.0pt | — |
| /guides/weapons-guide | 1.15% | 34 | 44.12% | 7.8pt | — |
| / | 0.75% | 174 | 13.79% | -22.6pt | 词页不匹配：改首段直答 / 补内容 |
| /guides/beginner-guide | 2.80% | 18 | 50.00% | 13.6pt | 样本不足 |

