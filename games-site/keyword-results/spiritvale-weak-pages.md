# SpiritVale Wiki（spiritvalewiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-24 → 2026-12-21（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/necromancer-build-guide | 778 | 13 | 1.67% | 7.7 | 1.90% | 0.88 | spiritvale necromancer build | — |
| /guides/cards-guide | 609 | 4 | 0.66% | 21.2 | 0.80% | 0.82 | spiritvale cards | — |
| /guides | 521 | 3 | 0.58% | 32.3 | 0.80% | 0.72 | spirit valley guide | — |
| /guides/leveling-guide | 515 | 10 | 1.94% | 11.1 | 1.94% | 1.00 | spirit vale leveling guide | — |
| /guides/classes-guide | 500 | 4 | 0.80% | 23.3 | 0.80% | 1.00 | spiritvale reset stats | — |
| /guides/builds-guide | 480 | 5 | 1.04% | 31.1 | 0.80% | 1.30 | spiritvale builds | — |
| /guides/crafting-guide | 460 | 0 | 0.00% | 18.7 | 1.94% | 0.00 | spirit vale wiki | 改 title/description |
| /guides/knight-guide | 456 | 12 | 2.63% | 9.8 | 1.90% | 1.39 | spiritvale dragon knight build | — |
| /guides/gunslinger-guide | 448 | 4 | 0.89% | 9.8 | 1.90% | 0.47 | gunslinger guide | 改 title/description |
| /guides/shinobi-guide | 421 | 8 | 1.90% | 9.4 | 1.90% | 1.00 | shinobi build | — |
| /guides/class-leveling-guide | 356 | 7 | 1.97% | 13.4 | 1.94% | 1.01 | spirit vale leveling guide | — |
| /guides/job-change-reset | 314 | 14 | 4.46% | 6.6 | 1.90% | 2.35 | spiritvale reset stats | — |
| /guides/class-tier-list | 308 | 7 | 2.27% | 7.4 | 1.90% | 1.20 | spirit wars tier list | — |
| /guides/weapons-guide | 285 | 5 | 1.75% | 21.4 | 0.80% | 2.18 | spirit vale wiki | — |
| /guides/solo-guide | 283 | 8 | 2.83% | 18.4 | 1.94% | 1.46 | solo | — |
| /guides/advanced-artifacts-grimoires-guide | 264 | 5 | 1.89% | 8.6 | 1.90% | 1.00 | beserker grimroires spiritvale | — |
| /guides/priest-guide | 257 | 7 | 2.72% | 12.7 | 1.94% | 1.40 | spirit vale class tier list | — |
| / | 248 | 2 | 0.81% | 29.1 | 0.80% | 1.00 | spiritvale wiki | — |
| /guides/dark-fortress-guide | 230 | 0 | 0.00% | 21.8 | 0.80% | 0.00 | duskveil band wikipedia | 改 title/description |
| /guides/wizard-guide | 226 | 4 | 1.77% | 12.6 | 1.94% | 0.91 | spiritvale wizard build | — |
| /guides/pets-mounts-guide | 223 | 6 | 2.69% | 7.9 | 1.90% | 1.42 | vale mounts | — |
| /guides/connection-server-guide | 221 | 0 | 0.00% | 5.8 | 1.90% | 0.00 | spiritvale packet loss | 改 title/description |
| /guides/warrior-guide | 174 | 2 | 1.15% | 17.2 | 1.94% | 0.59 | beserler build spiritvale | — |
| /guides/endgame-guide | 164 | 2 | 1.22% | 28.4 | 0.80% | 1.52 | spiritvale guild charter | — |
| /guides/beginner-guide | 139 | 3 | 2.16% | 16.6 | 1.94% | 1.11 | spirit vale wiki | — |
| /guides/party-exp-and-loot-sharing-guide | 124 | 1 | 0.81% | 8.2 | 1.90% | 0.43 | party exp | 改 title/description |
| /guides/guild-guide | 118 | 2 | 1.69% | 13.1 | 1.94% | 0.87 | spiritvale guild charter | — |

