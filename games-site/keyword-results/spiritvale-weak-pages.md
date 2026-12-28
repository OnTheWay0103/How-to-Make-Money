# SpiritVale Wiki（spiritvalewiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-30 → 2026-12-27（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/necromancer-build-guide | 712 | 12 | 1.69% | 7.3 | 2.37% | 0.71 | spiritvale necromancer build | — |
| /guides/cards-guide | 595 | 5 | 0.84% | 19.7 | 1.72% | 0.49 | spirit vale cards | 改 title/description |
| /guides/gunslinger-guide | 487 | 6 | 1.23% | 9.0 | 2.37% | 0.52 | gunslinger guide | — |
| /guides/classes-guide | 483 | 5 | 1.04% | 21.4 | 0.66% | 1.57 | spirit vale classes | — |
| /guides/builds-guide | 454 | 3 | 0.66% | 28.9 | 0.66% | 1.00 | spiritvale builds | — |
| /guides | 452 | 2 | 0.44% | 32.6 | 0.66% | 0.67 | spirit valley guide | — |
| /guides/crafting-guide | 441 | 1 | 0.23% | 17.0 | 1.72% | 0.13 | spirit vale wiki | 改 title/description |
| /guides/knight-guide | 425 | 12 | 2.82% | 9.6 | 2.37% | 1.19 | spiritvale dragon knight build | — |
| /guides/shinobi-guide | 379 | 9 | 2.37% | 9.1 | 2.37% | 1.00 | shinobi build | — |
| /guides/class-tier-list | 344 | 10 | 2.91% | 7.1 | 2.37% | 1.22 | spirit wars tier list | — |
| /guides/weapons-guide | 333 | 4 | 1.20% | 19.5 | 1.72% | 0.70 | spirit vale wiki | — |
| /guides/class-leveling-guide | 331 | 7 | 2.11% | 13.2 | 1.72% | 1.23 | spirit vale leveling guide | — |
| /guides/combat-controls-guide | 322 | 1 | 0.31% | 9.7 | 2.37% | 0.13 | wie mache ich das ? | 改 title/description |
| /guides/solo-guide | 308 | 5 | 1.62% | 16.3 | 1.72% | 0.94 | solo | — |
| /guides/job-change-reset | 305 | 14 | 4.59% | 6.6 | 2.37% | 1.93 | spiritvale reset stats | — |
| /guides/advanced-artifacts-grimoires-guide | 288 | 7 | 2.43% | 8.7 | 2.37% | 1.02 | beserker grimroires spiritvale | — |
| / | 245 | 1 | 0.41% | 27.0 | 0.66% | 0.62 | spiritvale wiki | — |
| /guides/pets-mounts-guide | 244 | 5 | 2.05% | 7.5 | 2.37% | 0.86 | vale mounts | — |
| /guides/wizard-guide | 240 | 5 | 2.08% | 11.4 | 1.72% | 1.21 | spiritvale wizards always die | — |
| /guides/connection-server-guide | 233 | 1 | 0.43% | 5.9 | 2.37% | 0.18 | spiritvale packet loss | 改 title/description |
| /guides/priest-guide | 232 | 4 | 1.72% | 12.2 | 1.72% | 1.00 | skillful priest | — |
| /guides/warrior-guide | 224 | 4 | 1.79% | 15.6 | 1.72% | 1.04 | beserler build spiritvale | — |
| /guides/endgame-guide | 174 | 2 | 1.15% | 24.1 | 0.66% | 1.74 | spiritvale guild charter | — |
| /guides/beginner-guide | 138 | 3 | 2.17% | 13.6 | 1.72% | 1.26 | spirit valley walkthrough | — |
| /guides/dragon-knight-guide | 135 | 4 | 2.96% | 4.2 | 2.37% | 1.25 | spirit vale dragon knight | — |
| /guides/fishing-system | 114 | 14 | 12.28% | 4.5 | 2.37% | 5.17 | fisch | — |
| /guides/party-exp-and-loot-sharing-guide | 109 | 1 | 0.92% | 7.6 | 2.37% | 0.39 | party exp | 改 title/description |
| /guides/guild-guide | 105 | 3 | 2.86% | 13.1 | 1.72% | 1.66 | spiritvale guild charter | — |
| /guides/dungeon-guide | 101 | 0 | 0.00% | 15.6 | 1.72% | 0.00 | spirit valley walkthrough | 改 title/description |

