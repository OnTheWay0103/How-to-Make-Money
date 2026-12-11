# Shift At Midnight Wiki（shiftatmidnightwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-13 → 2026-12-10（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/story-walkthrough | 17565 | 180 | 1.02% | 6.9 | 1.06% | 0.96 | shift at midnight | — |
| /guides/enemy-bestiary | 7032 | 73 | 1.04% | 6.9 | 1.06% | 0.98 | shift at midnight bear | — |
| /guides/norbert-the-gnome-guide | 4865 | 53 | 1.09% | 5.2 | 1.06% | 1.02 | shift at midnight norbert | — |
| /guides/dentist-guide | 3170 | 32 | 1.01% | 5.7 | 1.06% | 0.95 | the dentist shift at midnight | — |
| /guides/endings-explained-guide | 2519 | 25 | 0.99% | 6.4 | 1.06% | 0.93 | shift at midnight you owe us life | — |
| /guides/beginner-guide | 2251 | 11 | 0.49% | 9.7 | 1.06% | 0.46 | how to play shift at midnight | 改 title/description |
| /guides/endings-guide | 2006 | 8 | 0.40% | 8.4 | 1.06% | 0.37 | final warning the never ending shift | 改 title/description |
| /guides/money-guide | 1685 | 40 | 2.37% | 5.9 | 1.06% | 2.23 | shift at midnight money | — |
| /guides/doppelganger-guide | 1601 | 23 | 1.44% | 7.2 | 1.06% | 1.35 | shift at midnight all doppelgangers | — |
| / | 1418 | 8 | 0.56% | 12.2 | — | — | shift at midnight wiki | 样本不足 |
| /guides/bug-fixes-stuck-items-softlocks | 1117 | 26 | 2.33% | 4.9 | 1.06% | 2.19 | shift at midnight stuck stocking | — |
| /guides/new-customers-guide | 961 | 3 | 0.31% | 7.4 | 1.06% | 0.29 | troy howes shift at midnight | 改 title/description |
| /guides/pets-guide | 828 | 8 | 0.97% | 6.5 | 1.06% | 0.91 | shift at midnight pets | — |
| /guides/speedrun-guide | 704 | 8 | 1.14% | 9.8 | 1.06% | 1.07 | shift at midnight speedrun | — |
| /guides/after-night-13-guide | 409 | 14 | 3.42% | 7.9 | 1.06% | 3.22 | shift at midnight night 13 | — |
| /guides/entity-survival-guide | 406 | 3 | 0.74% | 5.6 | 1.06% | 0.69 | shift at midnight entity | — |
| /guides/faq-content | 375 | 1 | 0.27% | 9.9 | 1.06% | 0.25 | shift at midnight title | 改 title/description |
| /guides/controller-support-steam-deck-guide | 353 | 4 | 1.13% | 6.6 | 1.06% | 1.07 | shift at midnight controller support | — |
| /tier-list | 251 | 5 | 1.99% | 5.4 | 1.06% | 1.87 | shift at midnight weapons | — |
| /guides/multiplayer-faq-guide | 243 | 2 | 0.82% | 6.3 | 1.06% | 0.77 | is shift at midnight split screen | — |
| /guides/antler-men-forest-folk-guide | 239 | 16 | 6.69% | 4.1 | 1.06% | 6.29 | shift at midnight antler guy | — |
| /guides/forest-limbs-stuck-guide | 204 | 8 | 3.92% | 4.1 | 1.06% | 3.69 | shift at midnight limbs in forest | — |
| /guides/private-lobby-guide | 199 | 2 | 1.01% | 9.4 | 1.06% | 0.94 | shift at midnight join mid game | — |
| /guides/restocking-stuck-guide | 153 | 6 | 3.92% | 4.3 | 1.06% | 3.69 | shift at midnight stuck stocking shelf | — |
| /guides/coop-strategy-guide | 151 | 1 | 0.66% | 6.6 | 1.06% | 0.62 | shift at midnight coop | — |
| /guides/music-box-location-guide | 123 | 2 | 1.63% | 8.6 | 1.06% | 1.53 | shift at midnight music box location | — |
| /guides/customers-walking-out-doppelgangers-guide | 111 | 2 | 1.80% | 6.5 | 1.06% | 1.69 | who gets off at midnight | — |

