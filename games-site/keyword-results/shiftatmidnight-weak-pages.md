# Shift At Midnight Wiki（shiftatmidnightwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-17 → 2026-12-14（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/story-walkthrough | 16228 | 150 | 0.92% | 7.0 | 1.08% | 0.86 | shift at midnight | — |
| /guides/enemy-bestiary | 6656 | 63 | 0.95% | 7.1 | 1.08% | 0.88 | shift at midnight bear | — |
| /guides/norbert-the-gnome-guide | 5033 | 49 | 0.97% | 5.2 | 1.08% | 0.91 | shift at midnight norbert | — |
| /guides/dentist-guide | 3004 | 28 | 0.93% | 5.7 | 1.08% | 0.87 | the dentist shift at midnight | — |
| /guides/endings-explained-guide | 2452 | 18 | 0.73% | 6.6 | 1.08% | 0.68 | shift at midnight you owe us life | — |
| /guides/beginner-guide | 2245 | 12 | 0.53% | 9.7 | 1.08% | 0.50 | how to play shift at midnight | 改 title/description |
| /guides/endings-guide | 2116 | 14 | 0.66% | 8.3 | 1.08% | 0.62 | final warning the never ending shift | — |
| /guides/doppelganger-guide | 1715 | 20 | 1.17% | 6.9 | 1.08% | 1.08 | shift at midnight doppelganger | — |
| /guides/money-guide | 1634 | 34 | 2.08% | 6.1 | 1.08% | 1.94 | money shift game | — |
| / | 1332 | 7 | 0.53% | 12.4 | — | — | shift at midnight wiki | 样本不足 |
| /guides/bug-fixes-stuck-items-softlocks | 1244 | 24 | 1.93% | 4.8 | 1.08% | 1.79 | shift at midnight menu bug | — |
| /guides/new-customers-guide | 1064 | 2 | 0.19% | 7.2 | 1.08% | 0.17 | toby finch shift at midnight | 改 title/description |
| /guides/pets-guide | 914 | 8 | 0.88% | 6.4 | 1.08% | 0.81 | shift at midnight pets | — |
| /guides/speedrun-guide | 632 | 8 | 1.27% | 9.8 | 1.08% | 1.18 | shift at midnight speedrun | — |
| /guides/entity-survival-guide | 408 | 3 | 0.74% | 5.6 | 1.08% | 0.68 | shift at midnight entity | — |
| /guides/after-night-13-guide | 396 | 15 | 3.79% | 8.0 | 1.08% | 3.52 | shift at midnight night 13 | — |
| /guides/controller-support-steam-deck-guide | 372 | 4 | 1.08% | 6.5 | 1.08% | 1.00 | shift at midnight controller support | — |
| /guides/antler-men-forest-folk-guide | 348 | 19 | 5.46% | 4.1 | 1.08% | 5.08 | shift at midnight antler guy | — |
| /tier-list | 249 | 7 | 2.81% | 5.5 | 1.08% | 2.61 | shift at midnight weapons | — |
| /guides/forest-limbs-stuck-guide | 236 | 8 | 3.39% | 4.1 | 1.08% | 3.15 | shift at midnight limbs in forest | — |
| /guides/multiplayer-faq-guide | 225 | 2 | 0.89% | 6.5 | 1.08% | 0.83 | is shift at midnight split screen | — |
| /guides/private-lobby-guide | 203 | 2 | 0.99% | 9.3 | 1.08% | 0.92 | shift at midnight join mid game | — |
| /guides/coop-strategy-guide | 157 | 2 | 1.27% | 6.6 | 1.08% | 1.18 | shift at midnight coop | — |
| /guides/restocking-stuck-guide | 154 | 6 | 3.90% | 4.3 | 1.08% | 3.62 | shift at midnight stuck stocking shelf | — |
| /guides/music-box-location-guide | 125 | 2 | 1.60% | 8.6 | 1.08% | 1.49 | shift at midnight music box location | — |
| /guides/customers-walking-out-doppelgangers-guide | 111 | 2 | 1.80% | 6.5 | 1.08% | 1.68 | who gets off at midnight | — |

