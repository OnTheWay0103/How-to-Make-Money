# Shift At Midnight Wiki（shiftatmidnightwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-19 → 2026-12-16（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/story-walkthrough | 16675 | 153 | 0.92% | 7.0 | 1.06% | 0.87 | shift at midnight | — |
| /guides/enemy-bestiary | 6844 | 69 | 1.01% | 7.0 | 1.06% | 0.95 | shift at midnight bear | — |
| /guides/norbert-the-gnome-guide | 5262 | 51 | 0.97% | 5.1 | 1.06% | 0.92 | shift at midnight norbert | — |
| /guides/dentist-guide | 3071 | 32 | 1.04% | 5.7 | 1.06% | 0.98 | the dentist shift at midnight | — |
| /guides/endings-explained-guide | 2513 | 18 | 0.72% | 6.6 | 1.06% | 0.68 | shift at midnight you owe us life | — |
| /guides/endings-guide | 2281 | 16 | 0.70% | 8.0 | 1.06% | 0.66 | final warning the never ending shift | — |
| /guides/beginner-guide | 2252 | 12 | 0.53% | 9.7 | 1.06% | 0.50 | how to play shift at midnight | — |
| /guides/doppelganger-guide | 1909 | 20 | 1.05% | 6.7 | 1.06% | 0.99 | shift at midnight doppelganger | — |
| /guides/money-guide | 1660 | 34 | 2.05% | 6.2 | 1.06% | 1.93 | money shift game | — |
| /guides/bug-fixes-stuck-items-softlocks | 1377 | 27 | 1.96% | 4.7 | 1.06% | 1.85 | shift at midnight menu bug | — |
| / | 1372 | 10 | 0.73% | 12.2 | — | — | shift at midnight wiki | 样本不足 |
| /guides/new-customers-guide | 1157 | 2 | 0.17% | 7.2 | 1.06% | 0.16 | frank park shift at midnight | 改 title/description |
| /guides/pets-guide | 1006 | 9 | 0.89% | 6.3 | 1.06% | 0.85 | shift at midnight pets | — |
| /guides/speedrun-guide | 626 | 7 | 1.12% | 9.9 | 1.06% | 1.06 | shift at midnight speedrun | — |
| /guides/after-night-13-guide | 450 | 15 | 3.33% | 8.0 | 1.06% | 3.15 | shift at midnight night 13 | — |
| /guides/entity-survival-guide | 412 | 2 | 0.49% | 5.6 | 1.06% | 0.46 | shift at midnight entity | 改 title/description |
| /guides/controller-support-steam-deck-guide | 374 | 4 | 1.07% | 6.5 | 1.06% | 1.01 | shift at midnight controller support | — |
| /guides/forest-limbs-stuck-guide | 261 | 10 | 3.83% | 4.2 | 1.06% | 3.62 | shift at midnight limbs in forest | — |
| /tier-list | 251 | 7 | 2.79% | 5.6 | 1.06% | 2.63 | shift at midnight weapons | — |
| /guides/multiplayer-faq-guide | 229 | 2 | 0.87% | 6.6 | 1.06% | 0.83 | is shift at midnight split screen | — |
| /guides/private-lobby-guide | 203 | 2 | 0.99% | 9.3 | 1.06% | 0.93 | shift at midnight join mid game | — |
| /guides/coop-strategy-guide | 168 | 3 | 1.79% | 6.6 | 1.06% | 1.69 | shift at midnight coop | — |
| /guides/restocking-stuck-guide | 154 | 6 | 3.90% | 4.3 | 1.06% | 3.68 | shift at midnight stuck stocking shelf | — |
| /guides/music-box-location-guide | 125 | 2 | 1.60% | 8.6 | 1.06% | 1.51 | shift at midnight music box location | — |
| /guides/disconnected-from-host-guide | 118 | 6 | 5.08% | 4.0 | 1.06% | 4.80 | shift at midnight disconnected from host | — |
| /guides/customers-walking-out-doppelgangers-guide | 111 | 2 | 1.80% | 6.5 | 1.06% | 1.70 | who gets off at midnight | — |
| /guides/coop-items-disappearing-guide | 105 | 5 | 4.76% | 4.0 | 1.06% | 4.50 | shift at midnight cant pick up items | — |

