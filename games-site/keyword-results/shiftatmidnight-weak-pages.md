# Shift At Midnight Wiki（shiftatmidnightwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-18 → 2026-12-15（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/story-walkthrough | 16202 | 149 | 0.92% | 7.0 | 1.07% | 0.86 | shift at midnight | — |
| /guides/enemy-bestiary | 6599 | 65 | 0.98% | 7.1 | 1.07% | 0.92 | shift at midnight bear | — |
| /guides/norbert-the-gnome-guide | 5102 | 52 | 1.02% | 5.2 | 1.07% | 0.95 | shift at midnight norbert | — |
| /guides/dentist-guide | 2983 | 32 | 1.07% | 5.7 | 1.07% | 1.00 | the dentist shift at midnight | — |
| /guides/endings-explained-guide | 2440 | 18 | 0.74% | 6.7 | 1.07% | 0.69 | shift at midnight you owe us life | — |
| /guides/beginner-guide | 2222 | 12 | 0.54% | 9.7 | 1.07% | 0.50 | how to play shift at midnight | — |
| /guides/endings-guide | 2141 | 14 | 0.65% | 8.3 | 1.07% | 0.61 | final warning the never ending shift | — |
| /guides/doppelganger-guide | 1746 | 19 | 1.09% | 6.8 | 1.07% | 1.02 | shift at midnight doppelganger | — |
| /guides/money-guide | 1628 | 33 | 2.03% | 6.2 | 1.07% | 1.89 | money shift game | — |
| / | 1330 | 8 | 0.60% | 12.4 | — | — | shift at midnight wiki | 样本不足 |
| /guides/bug-fixes-stuck-items-softlocks | 1255 | 25 | 1.99% | 4.7 | 1.07% | 1.86 | shift at midnight menu bug | — |
| /guides/new-customers-guide | 1093 | 2 | 0.18% | 7.2 | 1.07% | 0.17 | toby finch shift at midnight | 改 title/description |
| /guides/pets-guide | 930 | 9 | 0.97% | 6.5 | 1.07% | 0.90 | shift at midnight pets | — |
| /guides/speedrun-guide | 630 | 8 | 1.27% | 9.9 | 1.07% | 1.19 | shift at midnight speedrun | — |
| /guides/entity-survival-guide | 402 | 3 | 0.75% | 5.6 | 1.07% | 0.70 | shift at midnight entity | — |
| /guides/faq-content | 397 | 1 | 0.25% | 11.2 | — | — | shift at midnight | 样本不足 |
| /guides/after-night-13-guide | 396 | 15 | 3.79% | 8.0 | 1.07% | 3.54 | shift at midnight night 13 | — |
| /guides/controller-support-steam-deck-guide | 374 | 4 | 1.07% | 6.5 | 1.07% | 1.00 | shift at midnight controller support | — |
| /tier-list | 249 | 7 | 2.81% | 5.5 | 1.07% | 2.62 | shift at midnight weapons | — |
| /guides/forest-limbs-stuck-guide | 247 | 9 | 3.64% | 4.1 | 1.07% | 3.40 | shift at midnight limbs in forest | — |
| /guides/multiplayer-faq-guide | 219 | 2 | 0.91% | 6.5 | 1.07% | 0.85 | is shift at midnight split screen | — |
| /guides/private-lobby-guide | 203 | 2 | 0.99% | 9.3 | 1.07% | 0.92 | shift at midnight join mid game | — |
| /guides/coop-strategy-guide | 159 | 3 | 1.89% | 6.7 | 1.07% | 1.76 | shift at midnight coop | — |
| /guides/restocking-stuck-guide | 154 | 6 | 3.90% | 4.3 | 1.07% | 3.64 | shift at midnight stuck stocking shelf | — |
| /guides/music-box-location-guide | 125 | 2 | 1.60% | 8.6 | 1.07% | 1.49 | shift at midnight music box location | — |
| /guides/customers-walking-out-doppelgangers-guide | 111 | 2 | 1.80% | 6.5 | 1.07% | 1.68 | who gets off at midnight | — |

