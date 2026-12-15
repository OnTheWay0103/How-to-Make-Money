# SpiritVale Wiki（spiritvalewiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-17 → 2026-12-14（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/necromancer-build-guide | 804 | 15 | 1.87% | 7.4 | 2.26% | 0.83 | spiritvale necromancer build | — |
| /guides/summoner-guide | 634 | 16 | 2.52% | 11.6 | 2.13% | 1.19 | spiritvale summoner build | — |
| /guides/cards-guide | 609 | 5 | 0.82% | 22.5 | 0.82% | 1.00 | spirit vale cards | — |
| /guides | 541 | 3 | 0.55% | 31.9 | 0.82% | 0.68 | spirit valley guide | — |
| /guides/leveling-guide | 483 | 13 | 2.69% | 11.1 | 2.13% | 1.27 | spirit vale leveling guide | — |
| /guides/classes-guide | 477 | 3 | 0.63% | 23.6 | 0.82% | 0.77 | spiritvale reset stats | — |
| /guides/builds-guide | 475 | 4 | 0.84% | 31.3 | 0.82% | 1.03 | spiritvale builds | — |
| /guides/knight-guide | 460 | 23 | 5.00% | 9.3 | 2.26% | 2.22 | spiritvale dragon knight build | — |
| /guides/crafting-guide | 440 | 1 | 0.23% | 18.9 | 2.13% | 0.11 | spirit vale wiki | 改 title/description |
| /guides/shinobi-guide | 406 | 9 | 2.22% | 9.3 | 2.26% | 0.98 | shinobi build | — |
| /guides/job-change-reset | 307 | 12 | 3.91% | 6.4 | 2.26% | 1.73 | spiritvale reset stats | — |
| /guides/class-leveling-guide | 302 | 5 | 1.66% | 14.2 | 2.13% | 0.78 | spirit vale leveling guide | — |
| /guides/class-tier-list | 266 | 6 | 2.26% | 7.0 | 2.26% | 1.00 | spirit wars tier list | — |
| /guides/priest-guide | 265 | 9 | 3.40% | 12.1 | 2.13% | 1.60 | spirit vale class tier list | — |
| /guides/advanced-artifacts-grimoires-guide | 263 | 7 | 2.66% | 8.9 | 2.26% | 1.18 | bone legion | — |
| /guides/solo-guide | 261 | 6 | 2.30% | 19.5 | 2.13% | 1.08 | solo | — |
| / | 246 | 3 | 1.22% | 27.8 | 0.82% | 1.49 | spiritvale wiki | — |
| /guides/weapons-guide | 229 | 2 | 0.87% | 24.1 | 0.82% | 1.06 | spirit vale wiki | — |
| /guides/connection-server-guide | 215 | 0 | 0.00% | 6.0 | 2.26% | 0.00 | spiritvale fps boost | 改 title/description |
| /guides/pets-mounts-guide | 210 | 6 | 2.86% | 7.8 | 2.26% | 1.27 | vale mounts | — |
| /guides/wizard-guide | 205 | 4 | 1.95% | 13.4 | 2.13% | 0.92 | spirit vale wizard build | — |
| /guides/dark-fortress-guide | 190 | 0 | 0.00% | 25.5 | 0.82% | 0.00 | duskveil band wikipedia | 改 title/description |
| /guides/endgame-guide | 139 | 1 | 0.72% | 32.8 | 0.82% | 0.88 | spiritvale guild charter | — |
| /guides/party-exp-and-loot-sharing-guide | 137 | 0 | 0.00% | 8.9 | 2.26% | 0.00 | xp sharing | 改 title/description |
| /guides/guild-guide | 120 | 2 | 1.67% | 12.9 | 2.13% | 0.78 | guild walkthrough | — |
| /guides/warrior-guide | 113 | 1 | 0.88% | 21.1 | 0.82% | 1.08 | beserler build spiritvale | — |

