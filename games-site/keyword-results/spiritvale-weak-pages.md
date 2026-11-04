# SpiritVale Wiki（spiritvalewiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-10-06 → 2026-11-02（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/necromancer-build-guide | 1271 | 45 | 3.54% | 4.5 | 2.54% | 1.40 | spiritvale necromancer build | — |
| /guides/builds-guide | 586 | 12 | 2.05% | 9.2 | 2.54% | 0.81 | spiritvale build | — |
| /guides/cards-guide | 547 | 10 | 1.83% | 7.5 | 2.54% | 0.72 | spirit vale card | — |
| /guides/gunslinger-guide | 508 | 15 | 2.95% | 5.7 | 2.54% | 1.16 | spiritvale gunslinger build | — |
| /guides/knight-guide | 498 | 24 | 4.82% | 6.8 | 2.54% | 1.90 | spiritvale knight build | — |
| /guides/classes-guide | 402 | 4 | 1.00% | 9.4 | 2.54% | 0.39 | spirit vale wiki | 改 title/description |
| /guides/shinobi-guide | 398 | 14 | 3.52% | 5.7 | 2.54% | 1.39 | spiritvale shinobi build | — |
| /guides/crafting-guide | 398 | 3 | 0.75% | 6.8 | 2.54% | 0.30 | masterwork core spirit vale | 改 title/description |
| /guides/class-tier-list | 390 | 17 | 4.36% | 6.4 | 2.54% | 1.72 | spirit wars tier list | — |
| /guides/job-change-reset | 380 | 10 | 2.63% | 4.6 | 2.54% | 1.04 | spirit vale reset stats | — |
| /guides/solo-guide | 373 | 5 | 1.34% | 6.2 | 2.54% | 0.53 | spiritvale solo boss | — |
| /guides/combat-controls-guide | 352 | 4 | 1.14% | 4.8 | 2.54% | 0.45 | auto attack chain spirit vale | 改 title/description |
| /guides/leveling-guide | 291 | 17 | 5.84% | 4.5 | 2.54% | 2.30 | spiritvale leveling guide | — |
| /guides/wizard-guide | 287 | 7 | 2.44% | 6.1 | 2.54% | 0.96 | spiritvale wizard build | — |
| /guides/pets-mounts-guide | 241 | 1 | 0.41% | 4.4 | 2.54% | 0.16 | spirit vale pet | 改 title/description |
| /guides/connection-server-guide | 233 | 1 | 0.43% | 6.2 | 2.54% | 0.17 | spiritvale lag | 改 title/description |
| /guides/summoner-guide | 228 | 8 | 3.51% | 6.2 | 2.54% | 1.38 | spirit vale summoner build | — |
| /guides/priest-guide | 219 | 8 | 3.65% | 5.8 | 2.54% | 1.44 | spirit vale priest build | — |
| /guides | 161 | 0 | 0.00% | 19.1 | — | — | resonance core spirit vale | 样本不足 |

