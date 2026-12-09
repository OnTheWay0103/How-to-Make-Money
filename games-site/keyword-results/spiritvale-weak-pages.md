# SpiritVale Wiki（spiritvalewiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-11 → 2026-12-08（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/necromancer-build-guide | 864 | 18 | 2.08% | 7.1 | 2.54% | 0.82 | spiritvale necromancer build | — |
| /guides/cards-guide | 509 | 5 | 0.98% | 22.3 | 0.86% | 1.14 | spirit vale cards | — |
| /guides/summoner-guide | 502 | 14 | 2.79% | 11.2 | 1.79% | 1.56 | spiritvale summoner build | — |
| /guides | 479 | 3 | 0.63% | 31.5 | 0.86% | 0.73 | spirit valley guide | — |
| /guides/knight-guide | 442 | 30 | 6.79% | 8.3 | 2.54% | 2.67 | spiritvale dragon knight build | — |
| /guides/leveling-guide | 434 | 12 | 2.76% | 9.6 | 2.54% | 1.09 | spirit vale leveling guide | — |
| /guides/builds-guide | 411 | 4 | 0.97% | 32.3 | 0.86% | 1.13 | spiritvale builds | — |
| /guides/classes-guide | 402 | 3 | 0.75% | 22.4 | 0.86% | 0.87 | spiritvale reset stats | — |
| /guides/shinobi-guide | 389 | 9 | 2.31% | 8.8 | 2.54% | 0.91 | shinobi build | — |
| /guides/crafting-guide | 372 | 1 | 0.27% | 17.9 | 1.79% | 0.15 | spirit vale wiki | 改 title/description |
| /guides/job-change-reset | 282 | 11 | 3.90% | 6.3 | 2.54% | 1.54 | spiritvale reset stats | — |
| /guides/priest-guide | 260 | 11 | 4.23% | 11.2 | 1.79% | 2.37 | spirit vale class tier list | — |
| /guides/solo-guide | 252 | 7 | 2.78% | 17.6 | 1.79% | 1.55 | spirit vale class tier list | — |
| /guides/class-tier-list | 242 | 9 | 3.72% | 7.0 | 2.54% | 1.46 | spirit wars tier list | — |
| /guides/class-leveling-guide | 226 | 3 | 1.33% | 13.7 | 1.79% | 0.74 | spirit vale leveling guide | — |
| /guides/advanced-artifacts-grimoires-guide | 222 | 4 | 1.80% | 8.9 | 2.54% | 0.71 | bone legion | — |
| /guides/wizard-guide | 213 | 4 | 1.88% | 12.2 | 1.79% | 1.05 | spirit vale wizard build | — |
| /guides/pets-mounts-guide | 204 | 6 | 2.94% | 6.3 | 2.54% | 1.16 | 你確定? | — |
| / | 203 | 3 | 1.48% | 26.6 | 0.86% | 1.72 | spiritvale wiki | — |
| /guides/connection-server-guide | 186 | 0 | 0.00% | 6.3 | 2.54% | 0.00 | spiritvale fps drop | 改 title/description |
| /guides/dark-fortress-guide | 157 | 0 | 0.00% | 25.1 | 0.86% | 0.00 | duskveil band wikipedia | 改 title/description |
| /guides/party-exp-and-loot-sharing-guide | 146 | 0 | 0.00% | 8.4 | 2.54% | 0.00 | ragnarok online party exp share | 改 title/description |
| /guides/weapons-guide | 143 | 2 | 1.40% | 24.6 | 0.86% | 1.63 | spirit vale wiki | — |
| /guides/beginner-guide | 135 | 0 | 0.00% | 19.6 | 1.79% | 0.00 | spirit vale wiki | 改 title/description |
| /guides/guild-guide | 118 | 2 | 1.69% | 12.2 | 1.79% | 0.95 | guild walkthrough | — |
| /guides/endgame-guide | 114 | 0 | 0.00% | 34.5 | 0.86% | 0.00 | spirit vale wiki | 改 title/description |

