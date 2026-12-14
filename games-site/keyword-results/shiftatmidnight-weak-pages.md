# Shift At Midnight Wiki（shiftatmidnightwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-16 → 2026-12-13（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/story-walkthrough | 16373 | 156 | 0.95% | 7.0 | 0.99% | 0.97 | shift at midnight | — |
| /guides/enemy-bestiary | 6650 | 64 | 0.96% | 7.0 | 0.99% | 0.98 | shift at midnight bear | — |
| /guides/norbert-the-gnome-guide | 4937 | 49 | 0.99% | 5.2 | 0.99% | 1.01 | shift at midnight norbert | — |
| /guides/dentist-guide | 3019 | 28 | 0.93% | 5.7 | 0.99% | 0.94 | the dentist shift at midnight | — |
| /guides/endings-explained-guide | 2450 | 18 | 0.73% | 6.6 | 0.99% | 0.75 | shift at midnight you owe us life | — |
| /guides/beginner-guide | 2208 | 11 | 0.50% | 9.8 | 0.99% | 0.51 | how to play shift at midnight | — |
| /guides/endings-guide | 2088 | 15 | 0.72% | 8.3 | 0.99% | 0.73 | final warning the never ending shift | — |
| /guides/doppelganger-guide | 1663 | 21 | 1.26% | 6.9 | 0.99% | 1.28 | shift at midnight all doppelgangers | — |
| /guides/money-guide | 1639 | 33 | 2.01% | 6.1 | 0.99% | 2.04 | money shift game | — |
| / | 1345 | 8 | 0.59% | 12.4 | — | — | shift at midnight wiki | 样本不足 |
| /guides/bug-fixes-stuck-items-softlocks | 1224 | 24 | 1.96% | 4.8 | 0.99% | 1.99 | shift at midnight stuck stocking | — |
| /guides/new-customers-guide | 1042 | 3 | 0.29% | 7.2 | 0.99% | 0.29 | toby finch shift at midnight | 改 title/description |
| /guides/pets-guide | 891 | 8 | 0.90% | 6.4 | 0.99% | 0.91 | shift at midnight pets | — |
| /guides/speedrun-guide | 636 | 9 | 1.42% | 9.8 | 0.99% | 1.44 | shift at midnight speedrun | — |
| /guides/entity-survival-guide | 393 | 3 | 0.76% | 5.6 | 0.99% | 0.77 | shift at midnight entity | — |
| /guides/after-night-13-guide | 390 | 15 | 3.85% | 7.9 | 0.99% | 3.90 | shift at midnight night 13 | — |
| /guides/controller-support-steam-deck-guide | 372 | 4 | 1.08% | 6.5 | 0.99% | 1.09 | shift at midnight controller support | — |
| /tier-list | 248 | 6 | 2.42% | 5.5 | 0.99% | 2.46 | shift at midnight weapons | — |
| /guides/multiplayer-faq-guide | 222 | 2 | 0.90% | 6.5 | 0.99% | 0.91 | is shift at midnight split screen | — |
| /guides/private-lobby-guide | 203 | 2 | 0.99% | 9.3 | 0.99% | 1.00 | shift at midnight join mid game | — |
| /guides/restocking-stuck-guide | 154 | 6 | 3.90% | 4.3 | 0.99% | 3.95 | shift at midnight stuck stocking shelf | — |
| /guides/coop-strategy-guide | 153 | 1 | 0.65% | 6.3 | 0.99% | 0.66 | shift at midnight coop | — |
| /guides/music-box-location-guide | 125 | 2 | 1.60% | 8.6 | 0.99% | 1.62 | shift at midnight music box location | — |
| /guides/customers-walking-out-doppelgangers-guide | 111 | 2 | 1.80% | 6.5 | 0.99% | 1.83 | who gets off at midnight | — |

