# Shift At Midnight Wiki（shiftatmidnightwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-10 → 2026-12-07（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/story-walkthrough | 18064 | 204 | 1.13% | 6.3 | 1.08% | 1.04 | shift at midnight | — |
| /guides/enemy-bestiary | 6975 | 72 | 1.03% | 6.1 | 1.08% | 0.96 | shift at midnight bear | — |
| /guides/norbert-the-gnome-guide | 4710 | 60 | 1.27% | 5.1 | 1.08% | 1.18 | norbert shift at midnight | — |
| /guides/dentist-guide | 3163 | 30 | 0.95% | 5.6 | 1.08% | 0.88 | the dentist shift at midnight | — |
| /guides/endings-explained-guide | 2506 | 30 | 1.20% | 5.6 | 1.08% | 1.11 | shift at midnight you owe us life | — |
| /guides/beginner-guide | 2096 | 9 | 0.43% | 7.2 | 1.08% | 0.40 | how to play shift at midnight | 改 title/description |
| /guides/endings-guide | 1789 | 5 | 0.28% | 6.9 | 1.08% | 0.26 | final warning the never ending shift | 改 title/description |
| /guides/money-guide | 1719 | 40 | 2.33% | 5.3 | 1.08% | 2.15 | shift at midnight money | — |
| /guides/doppelganger-guide | 1572 | 21 | 1.34% | 6.8 | 1.08% | 1.24 | shift at midnight all doppelgangers | — |
| / | 1352 | 8 | 0.59% | 9.8 | 1.08% | 0.55 | shift at midnight wiki | — |
| /guides/bug-fixes-stuck-items-softlocks | 973 | 22 | 2.26% | 4.5 | 1.08% | 2.09 | shift at midnight menu bug | — |
| /guides/new-customers-guide | 835 | 3 | 0.36% | 7.0 | 1.08% | 0.33 | troy howes shift at midnight | 改 title/description |
| /guides/speedrun-guide | 715 | 10 | 1.40% | 8.4 | 1.08% | 1.29 | shift at midnight speedrun | — |
| /guides/pets-guide | 706 | 7 | 0.99% | 5.9 | 1.08% | 0.92 | shift at midnight pets | — |
| /guides/entity-survival-guide | 404 | 3 | 0.74% | 5.6 | 1.08% | 0.69 | shift at midnight entity | — |
| /guides/faq-content | 371 | 1 | 0.27% | 8.4 | 1.08% | 0.25 | shift at midnight title | 改 title/description |
| /guides/after-night-13-guide | 359 | 10 | 2.79% | 6.8 | 1.08% | 2.58 | shift at midnight night 13 | — |
| /guides/controller-support-steam-deck-guide | 276 | 4 | 1.45% | 7.3 | 1.08% | 1.34 | shift at midnight controller support | — |
| /guides/multiplayer-faq-guide | 261 | 2 | 0.77% | 5.3 | 1.08% | 0.71 | is shift at midnight split screen | — |
| /tier-list | 252 | 3 | 1.19% | 5.2 | 1.08% | 1.10 | shift at midnight weapons | — |
| /guides/restocking-stuck-guide | 153 | 6 | 3.92% | 4.3 | 1.08% | 3.63 | shift at midnight stuck stocking shelf | — |
| /guides/coop-strategy-guide | 136 | 1 | 0.74% | 6.4 | 1.08% | 0.68 | shift at midnight character customization | — |
| /guides/private-lobby-guide | 132 | 1 | 0.76% | 5.8 | 1.08% | 0.70 | shift at midnight join mid game | — |
| /guides/music-box-location-guide | 118 | 2 | 1.69% | 8.3 | 1.08% | 1.57 | shift at midnight music box location | — |
| /guides/serve-doppelgangers-money-guide | 104 | 0 | 0.00% | 3.0 | — | — | you sure? | 样本不足 |

