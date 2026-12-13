# Shift At Midnight Wiki（shiftatmidnightwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-15 → 2026-12-12（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/story-walkthrough | 16635 | 156 | 0.94% | 7.0 | 1.08% | 0.87 | shift at midnight | — |
| /guides/enemy-bestiary | 6772 | 67 | 0.99% | 7.0 | 1.08% | 0.92 | shift at midnight bear | — |
| /guides/norbert-the-gnome-guide | 4908 | 52 | 1.06% | 5.2 | 1.08% | 0.99 | shift at midnight norbert | — |
| /guides/dentist-guide | 3048 | 29 | 0.95% | 5.7 | 1.08% | 0.88 | the dentist shift at midnight | — |
| /guides/endings-explained-guide | 2468 | 20 | 0.81% | 6.5 | 1.08% | 0.75 | shift at midnight you owe us life | — |
| /guides/beginner-guide | 2215 | 9 | 0.41% | 9.7 | 1.08% | 0.38 | how to play shift at midnight | 改 title/description |
| /guides/endings-guide | 2063 | 15 | 0.73% | 8.3 | 1.08% | 0.68 | final warning the never ending shift | — |
| /guides/doppelganger-guide | 1628 | 23 | 1.41% | 7.0 | 1.08% | 1.31 | shift at midnight all doppelgangers | — |
| /guides/money-guide | 1627 | 36 | 2.21% | 6.0 | 1.08% | 2.06 | shift at midnight money | — |
| / | 1358 | 8 | 0.59% | 12.3 | — | — | shift at midnight wiki | 样本不足 |
| /guides/bug-fixes-stuck-items-softlocks | 1204 | 27 | 2.24% | 4.8 | 1.08% | 2.09 | shift at midnight stuck stocking | — |
| /guides/new-customers-guide | 1028 | 3 | 0.29% | 7.3 | 1.08% | 0.27 | toby finch shift at midnight | 改 title/description |
| /guides/pets-guide | 864 | 10 | 1.16% | 6.5 | 1.08% | 1.08 | shift at midnight pets | — |
| /guides/speedrun-guide | 651 | 7 | 1.08% | 9.7 | 1.08% | 1.00 | shift at midnight speedrun | — |
| /guides/after-night-13-guide | 390 | 14 | 3.59% | 8.0 | 1.08% | 3.34 | shift at midnight night 13 | — |
| /guides/entity-survival-guide | 387 | 3 | 0.78% | 5.6 | 1.08% | 0.72 | shift at midnight entity | — |
| /guides/controller-support-steam-deck-guide | 371 | 4 | 1.08% | 6.5 | 1.08% | 1.00 | shift at midnight controller support | — |
| /guides/antler-men-forest-folk-guide | 273 | 16 | 5.86% | 4.0 | 1.08% | 5.45 | shift at midnight antler guy | — |
| /tier-list | 249 | 6 | 2.41% | 5.4 | 1.08% | 2.24 | shift at midnight weapons | — |
| /guides/multiplayer-faq-guide | 220 | 2 | 0.91% | 6.5 | 1.08% | 0.85 | is shift at midnight split screen | — |
| /guides/forest-limbs-stuck-guide | 211 | 8 | 3.79% | 4.0 | 1.08% | 3.53 | shift at midnight limbs in forest | — |
| /guides/private-lobby-guide | 203 | 2 | 0.99% | 9.3 | 1.08% | 0.92 | shift at midnight join mid game | — |
| /guides/restocking-stuck-guide | 154 | 6 | 3.90% | 4.3 | 1.08% | 3.62 | shift at midnight stuck stocking shelf | — |
| /guides/coop-strategy-guide | 153 | 1 | 0.65% | 6.3 | 1.08% | 0.61 | shift at midnight coop | — |
| /guides/music-box-location-guide | 125 | 2 | 1.60% | 8.6 | 1.08% | 1.49 | shift at midnight music box location | — |
| /guides/customers-walking-out-doppelgangers-guide | 111 | 2 | 1.80% | 6.5 | 1.08% | 1.68 | who gets off at midnight | — |

