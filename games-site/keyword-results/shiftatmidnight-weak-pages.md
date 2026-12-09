# Shift At Midnight Wiki（shiftatmidnightwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-11 → 2026-12-08（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/story-walkthrough | 18029 | 195 | 1.08% | 6.7 | 1.09% | 0.99 | shift at midnight | — |
| /guides/enemy-bestiary | 7087 | 75 | 1.06% | 6.7 | 1.09% | 0.97 | shift at midnight bear | — |
| /guides/norbert-the-gnome-guide | 4798 | 55 | 1.15% | 5.1 | 1.09% | 1.05 | norbert shift at midnight | — |
| /guides/dentist-guide | 3184 | 33 | 1.04% | 5.7 | 1.09% | 0.95 | the dentist shift at midnight | — |
| /guides/endings-explained-guide | 2559 | 28 | 1.09% | 6.1 | 1.09% | 1.00 | shift at midnight you owe us life | — |
| /guides/beginner-guide | 2214 | 10 | 0.45% | 9.1 | 1.09% | 0.41 | how to play shift at midnight | 改 title/description |
| /guides/endings-guide | 1884 | 7 | 0.37% | 8.0 | 1.09% | 0.34 | final warning the never ending shift | 改 title/description |
| /guides/money-guide | 1734 | 41 | 2.36% | 5.8 | 1.09% | 2.16 | shift at midnight money | — |
| /guides/doppelganger-guide | 1587 | 21 | 1.32% | 7.1 | 1.09% | 1.21 | shift at midnight all doppelgangers | — |
| / | 1405 | 8 | 0.57% | 11.5 | — | — | shift at midnight wiki | 样本不足 |
| /guides/bug-fixes-stuck-items-softlocks | 1042 | 25 | 2.40% | 4.8 | 1.09% | 2.19 | shift at midnight stuck stocking | — |
| /guides/new-customers-guide | 881 | 3 | 0.34% | 7.3 | 1.09% | 0.31 | troy howes shift at midnight | 改 title/description |
| /guides/pets-guide | 758 | 8 | 1.06% | 6.4 | 1.09% | 0.96 | shift at midnight pets | — |
| /guides/speedrun-guide | 718 | 10 | 1.39% | 9.2 | 1.09% | 1.27 | shift at midnight speedrun | — |
| /guides/entity-survival-guide | 413 | 3 | 0.73% | 5.6 | 1.09% | 0.66 | shift at midnight entity | — |
| /guides/faq-content | 378 | 1 | 0.26% | 9.5 | 1.09% | 0.24 | shift at midnight title | 改 title/description |
| /guides/after-night-13-guide | 373 | 11 | 2.95% | 7.3 | 1.09% | 2.70 | shift at midnight night 13 | — |
| /guides/controller-support-steam-deck-guide | 297 | 4 | 1.35% | 7.1 | 1.09% | 1.23 | shift at midnight controller support | — |
| /guides/multiplayer-faq-guide | 261 | 2 | 0.77% | 6.1 | 1.09% | 0.70 | is shift at midnight split screen | — |
| /tier-list | 251 | 4 | 1.59% | 5.2 | 1.09% | 1.46 | shift at midnight weapons | — |
| /guides/forest-limbs-stuck-guide | 190 | 8 | 4.21% | 4.0 | 1.09% | 3.85 | shift at midnight limbs in forest | — |
| /guides/private-lobby-guide | 165 | 1 | 0.61% | 8.9 | 1.09% | 0.55 | shift at midnight join mid game | — |
| /guides/restocking-stuck-guide | 153 | 6 | 3.92% | 4.3 | 1.09% | 3.58 | shift at midnight stuck stocking shelf | — |
| /guides/coop-strategy-guide | 146 | 1 | 0.68% | 6.5 | 1.09% | 0.63 | shift at midnight character customization | — |
| /guides/music-box-location-guide | 123 | 2 | 1.63% | 8.6 | 1.09% | 1.49 | shift at midnight music box location | — |
| /guides/customers-walking-out-doppelgangers-guide | 109 | 2 | 1.83% | 6.5 | 1.09% | 1.68 | who gets off at midnight | — |

