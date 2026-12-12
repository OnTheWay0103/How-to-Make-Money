# Shift At Midnight Wiki（shiftatmidnightwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-14 → 2026-12-11（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/story-walkthrough | 17091 | 163 | 0.95% | 7.0 | 1.06% | 0.90 | shift at midnight | — |
| /guides/enemy-bestiary | 6918 | 67 | 0.97% | 6.9 | 1.06% | 0.91 | shift at midnight bear | — |
| /guides/norbert-the-gnome-guide | 4911 | 52 | 1.06% | 5.2 | 1.06% | 1.00 | shift at midnight norbert | — |
| /guides/dentist-guide | 3134 | 31 | 0.99% | 5.7 | 1.06% | 0.93 | the dentist shift at midnight | — |
| /guides/endings-explained-guide | 2517 | 24 | 0.95% | 6.5 | 1.06% | 0.90 | shift at midnight you owe us life | — |
| /guides/beginner-guide | 2261 | 11 | 0.49% | 9.7 | 1.06% | 0.46 | how to play shift at midnight | 改 title/description |
| /guides/endings-guide | 2041 | 14 | 0.69% | 8.3 | 1.06% | 0.65 | final warning the never ending shift | — |
| /guides/money-guide | 1634 | 38 | 2.33% | 5.9 | 1.06% | 2.19 | shift at midnight money | — |
| /guides/doppelganger-guide | 1622 | 22 | 1.36% | 7.0 | 1.06% | 1.28 | shift at midnight all doppelgangers | — |
| / | 1399 | 9 | 0.64% | 12.2 | — | — | shift at midnight wiki | 样本不足 |
| /guides/bug-fixes-stuck-items-softlocks | 1149 | 26 | 2.26% | 4.8 | 1.06% | 2.13 | shift at midnight stuck stocking | — |
| /guides/new-customers-guide | 992 | 3 | 0.30% | 7.4 | 1.06% | 0.29 | troy howes shift at midnight | 改 title/description |
| /guides/pets-guide | 848 | 9 | 1.06% | 6.5 | 1.06% | 1.00 | shift at midnight pets | — |
| /guides/speedrun-guide | 678 | 8 | 1.18% | 9.8 | 1.06% | 1.11 | shift at midnight speedrun | — |
| /guides/after-night-13-guide | 401 | 13 | 3.24% | 7.9 | 1.06% | 3.06 | shift at midnight night 13 | — |
| /guides/entity-survival-guide | 401 | 3 | 0.75% | 5.6 | 1.06% | 0.71 | shift at midnight entity | — |
| /guides/controller-support-steam-deck-guide | 364 | 4 | 1.10% | 6.5 | 1.06% | 1.04 | shift at midnight controller support | — |
| /guides/faq-content | 354 | 1 | 0.28% | 10.0 | 1.06% | 0.27 | shift at midnight title | 改 title/description |
| /guides/antler-men-forest-folk-guide | 260 | 16 | 6.15% | 4.1 | 1.06% | 5.81 | shift at midnight antler guy | — |
| /tier-list | 248 | 5 | 2.02% | 5.4 | 1.06% | 1.90 | shift at midnight weapons | — |
| /guides/multiplayer-faq-guide | 236 | 2 | 0.85% | 6.4 | 1.06% | 0.80 | is shift at midnight split screen | — |
| /guides/forest-limbs-stuck-guide | 208 | 8 | 3.85% | 4.1 | 1.06% | 3.63 | shift at midnight limbs in forest | — |
| /guides/private-lobby-guide | 203 | 2 | 0.99% | 9.3 | 1.06% | 0.93 | shift at midnight join mid game | — |
| /guides/restocking-stuck-guide | 154 | 6 | 3.90% | 4.3 | 1.06% | 3.68 | shift at midnight stuck stocking shelf | — |
| /guides/coop-strategy-guide | 154 | 1 | 0.65% | 6.8 | 1.06% | 0.61 | shift at midnight coop | — |
| /guides/music-box-location-guide | 123 | 2 | 1.63% | 8.6 | 1.06% | 1.53 | shift at midnight music box location | — |
| /guides/customers-walking-out-doppelgangers-guide | 111 | 2 | 1.80% | 6.5 | 1.06% | 1.70 | who gets off at midnight | — |

