# Shift At Midnight Wiki（shiftatmidnightwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-12 → 2026-12-09（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/story-walkthrough | 17900 | 189 | 1.06% | 6.9 | 1.11% | 0.95 | shift at midnight | — |
| /guides/enemy-bestiary | 7046 | 73 | 1.04% | 6.8 | 1.11% | 0.93 | shift at midnight bear | — |
| /guides/norbert-the-gnome-guide | 4808 | 54 | 1.12% | 5.2 | 1.11% | 1.01 | shift at midnight norbert | — |
| /guides/dentist-guide | 3188 | 33 | 1.04% | 5.7 | 1.11% | 0.93 | the dentist shift at midnight | — |
| /guides/endings-explained-guide | 2564 | 30 | 1.17% | 6.3 | 1.11% | 1.05 | shift at midnight you owe us life | — |
| /guides/beginner-guide | 2234 | 10 | 0.45% | 9.6 | 1.11% | 0.40 | how to play shift at midnight | 改 title/description |
| /guides/endings-guide | 1959 | 7 | 0.36% | 8.3 | 1.11% | 0.32 | final warning the never ending shift | 改 title/description |
| /guides/money-guide | 1732 | 42 | 2.42% | 5.9 | 1.11% | 2.18 | shift at midnight money | — |
| /guides/doppelganger-guide | 1597 | 21 | 1.31% | 7.2 | 1.11% | 1.18 | shift at midnight all doppelgangers | — |
| / | 1412 | 7 | 0.50% | 11.9 | — | — | shift at midnight wiki | 样本不足 |
| /guides/bug-fixes-stuck-items-softlocks | 1080 | 25 | 2.31% | 4.8 | 1.11% | 2.08 | shift at midnight stuck stocking | — |
| /guides/new-customers-guide | 929 | 3 | 0.32% | 7.4 | 1.11% | 0.29 | troy howes shift at midnight | 改 title/description |
| /guides/pets-guide | 790 | 8 | 1.01% | 6.6 | 1.11% | 0.91 | shift at midnight pets | — |
| /guides/speedrun-guide | 724 | 8 | 1.10% | 9.9 | 1.11% | 0.99 | shift at midnight speedrun | — |
| /guides/entity-survival-guide | 409 | 3 | 0.73% | 5.6 | 1.11% | 0.66 | shift at midnight entity | — |
| /guides/after-night-13-guide | 398 | 14 | 3.52% | 7.9 | 1.11% | 3.16 | shift at midnight night 13 | — |
| /guides/faq-content | 374 | 1 | 0.27% | 10.0 | 1.11% | 0.24 | shift at midnight title | 改 title/description |
| /guides/controller-support-steam-deck-guide | 326 | 4 | 1.23% | 6.8 | 1.11% | 1.10 | shift at midnight controller support | — |
| /guides/multiplayer-faq-guide | 258 | 2 | 0.78% | 6.3 | 1.11% | 0.70 | is shift at midnight split screen | — |
| /tier-list | 248 | 5 | 2.02% | 5.1 | 1.11% | 1.81 | shift at midnight weapons | — |
| /guides/antler-men-forest-folk-guide | 220 | 14 | 6.36% | 4.3 | 1.11% | 5.71 | shift at midnight antler guy | — |
| /guides/forest-limbs-stuck-guide | 199 | 8 | 4.02% | 4.0 | 1.11% | 3.61 | shift at midnight limbs in forest | — |
| /guides/private-lobby-guide | 187 | 1 | 0.53% | 9.6 | 1.11% | 0.48 | shift at midnight join mid game | 改 title/description |
| /guides/restocking-stuck-guide | 153 | 6 | 3.92% | 4.3 | 1.11% | 3.52 | shift at midnight stuck stocking shelf | — |
| /guides/coop-strategy-guide | 148 | 1 | 0.68% | 6.6 | 1.11% | 0.61 | shift at midnight character customization | — |
| /guides/music-box-location-guide | 123 | 2 | 1.63% | 8.6 | 1.11% | 1.46 | shift at midnight music box location | — |
| /guides/customers-walking-out-doppelgangers-guide | 111 | 2 | 1.80% | 6.5 | 1.11% | 1.62 | who gets off at midnight | — |

