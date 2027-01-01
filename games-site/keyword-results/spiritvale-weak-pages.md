# SpiritVale Wiki（spiritvalewiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-04 → 2026-12-31（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **主判定表只用 GSC 的 CTR 口径**（批 1）；GA4 sessions / 参与率的联合判定见文末「GA4 落地页参与率」节（2027-01-01 起，批 2）——取不到 GA4 时不显示该节，MUST NOT 假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/summoner-guide | 837 | 18 | 2.15% | 9.0 | 2.12% | 1.02 | spiritvale summoner build | — |
| /guides/necromancer-build-guide | 767 | 15 | 1.96% | 6.3 | 2.12% | 0.92 | spiritvale necromancer build | — |
| /guides/cards-guide | 563 | 7 | 1.24% | 17.2 | 1.24% | 1.00 | spiritvale cards | — |
| /guides/leveling-guide | 528 | 11 | 2.08% | 9.5 | 2.12% | 0.98 | spirit vale leveling guide | — |
| /guides/gunslinger-guide | 491 | 6 | 1.22% | 8.3 | 2.12% | 0.58 | gunslinger guide | — |
| /guides/crafting-guide | 404 | 2 | 0.50% | 15.4 | 1.24% | 0.40 | spirit vale wiki | 改 title/description |
| /guides/knight-guide | 398 | 9 | 2.26% | 8.9 | 2.12% | 1.07 | spiritvale dragon knight build | — |
| /guides/builds-guide | 384 | 4 | 1.04% | 26.4 | 0.87% | 1.19 | spiritvale builds | — |
| /guides/class-tier-list | 381 | 10 | 2.62% | 7.2 | 2.12% | 1.24 | spirit wars tier list | — |
| /guides/weapons-guide | 353 | 4 | 1.13% | 19.2 | 1.24% | 0.91 | spirit vale wiki | — |
| /guides/shinobi-guide | 352 | 8 | 2.27% | 8.5 | 2.12% | 1.07 | shinobi build | — |
| /guides/combat-controls-guide | 346 | 2 | 0.58% | 7.8 | 2.12% | 0.27 | wie mache ich das ? | 改 title/description |
| /guides | 338 | 1 | 0.30% | 33.1 | 0.87% | 0.34 | spiritvale classes | 改 title/description |
| /guides/class-leveling-guide | 335 | 9 | 2.69% | 12.5 | 1.24% | 2.16 | spiritvale classes | — |
| /guides/solo-guide | 321 | 5 | 1.56% | 14.2 | 1.24% | 1.25 | solo | — |
| /guides/job-change-reset | 317 | 12 | 3.79% | 6.5 | 2.12% | 1.79 | spiritvale reset stats | — |
| /guides/advanced-artifacts-grimoires-guide | 304 | 8 | 2.63% | 8.3 | 2.12% | 1.24 | beserker grimroires spiritvale | — |
| / | 283 | 2 | 0.71% | 21.2 | 0.87% | 0.81 | spiritvale wiki | — |
| /guides/warrior-guide | 254 | 6 | 2.36% | 14.9 | 1.24% | 1.90 | beserler build spiritvale | — |
| /guides/pets-mounts-guide | 244 | 5 | 2.05% | 6.5 | 2.12% | 0.97 | vale mounts | — |
| /guides/connection-server-guide | 243 | 1 | 0.41% | 5.3 | 2.12% | 0.19 | spiritvale jitter | 改 title/description |
| /guides/priest-guide | 235 | 4 | 1.70% | 11.3 | 1.24% | 1.37 | skillful priest | — |
| /guides/wizard-guide | 214 | 4 | 1.87% | 9.9 | 2.12% | 0.88 | spiritvale wizards always die | — |
| /guides/dark-fortress-guide | 205 | 0 | 0.00% | 16.5 | 1.24% | 0.00 | spiritvale bosses | 改 title/description |
| /guides/dragon-knight-guide | 204 | 9 | 4.41% | 4.5 | 2.12% | 2.08 | spirit vale dragon knight | — |
| /guides/endgame-guide | 175 | 2 | 1.14% | 21.2 | 0.87% | 1.31 | spiritvale guild charter | — |
| /guides/beginner-guide | 165 | 4 | 2.42% | 12.6 | 1.24% | 1.95 | how to reset stats spiritvale | — |
| /guides/dungeon-guide | 120 | 0 | 0.00% | 14.9 | 1.24% | 0.00 | spirit valley walkthrough | 改 title/description |
| /guides/fishing-system | 108 | 11 | 10.19% | 4.8 | 2.12% | 4.81 | fisch | — |
| /guides/party-exp-and-loot-sharing-guide | 106 | 1 | 0.94% | 6.5 | 2.12% | 0.45 | party exp | 改 title/description |
| /guides/updates-patch-notes | 100 | 0 | 0.00% | 13.5 | 1.24% | 0.00 | spiritvale jitter | 改 title/description |

## GA4 落地页参与率（§4.2 批 2：词页不匹配，2027-01-01 加）

- 口径：GSC 弱页行 join GA4 topPages（pagePath，近 30 天）；sessions ≥ 20 且 engagementRate 比本站参与率中位数（36.9%）低 10 个百分点以上 → 判「词页不匹配」。
- 动作三选一：改首段直答 / 拆页（词跨两个意图）/ 补内容（词比页深）。sessions < 20 不服判定（样本不足）。
- 只 join 得到 GA4 topPages 里出现的页（每站 top 10 PV 页），不在 top 10 的弱页不显示。

| 落地页 | GSC CTR | GA4 sessions | GA4 参与率 | 差值 vs 中位数 | 判定 |
|---|---|---:|---:|---:|---|
| /guides/weapons-guide | 1.13% | 35 | 45.71% | 8.8pt | — |
| /guides | 0.30% | 30 | 33.33% | -3.6pt | — |
| / | 0.71% | 180 | 16.11% | -20.8pt | 词页不匹配：改首段直答 / 补内容 |
| /guides/beginner-guide | 2.42% | 21 | 47.62% | 10.7pt | — |

