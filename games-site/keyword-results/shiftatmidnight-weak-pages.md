# Shift At Midnight Wiki（shiftatmidnightwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-26 → 2026-12-23（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/story-walkthrough | 16526 | 141 | 0.85% | 6.9 | 0.97% | 0.88 | shift at midnight clyde | — |
| /guides/enemy-bestiary | 6998 | 74 | 1.06% | 6.8 | 0.97% | 1.09 | shift at midnight bear | — |
| /guides/norbert-the-gnome-guide | 5630 | 56 | 0.99% | 5.0 | 0.97% | 1.03 | shift at midnight norbert | — |
| /guides/dentist-guide | 2815 | 26 | 0.92% | 5.5 | 0.97% | 0.96 | the dentist shift at midnight | — |
| /guides/endings-guide | 2557 | 18 | 0.70% | 7.4 | 0.97% | 0.73 | shift at midnight ending | — |
| /guides/beginner-guide | 2138 | 14 | 0.65% | 9.9 | 0.97% | 0.68 | how to play shift at midnight | — |
| /guides/doppelganger-guide | 2065 | 16 | 0.77% | 6.7 | 0.97% | 0.80 | shift at midnight doppelganger | — |
| /guides/endings-explained-guide | 2060 | 15 | 0.73% | 7.0 | 0.97% | 0.75 | shift at midnight you owe us life | — |
| /guides/bug-fixes-stuck-items-softlocks | 1594 | 21 | 1.32% | 4.8 | 0.97% | 1.36 | shift at midnight menu bug | — |
| /guides/money-guide | 1592 | 38 | 2.39% | 6.0 | 0.97% | 2.47 | money shift game | — |
| / | 1324 | 9 | 0.68% | 12.3 | — | — | shift at midnight wiki | 样本不足 |
| /guides/new-customers-guide | 1305 | 3 | 0.23% | 7.0 | 0.97% | 0.24 | frank park shift at midnight | 改 title/description |
| /guides/faq-content | 1269 | 2 | 0.16% | 8.5 | 0.97% | 0.16 | shift at midnight | 改 title/description |
| /guides/pets-guide | 1165 | 9 | 0.77% | 6.0 | 0.97% | 0.80 | shift at midnight pets | — |
| /guides/multiplayer-faq-guide | 695 | 2 | 0.29% | 6.2 | 0.97% | 0.30 | is shift at midnight 4 players | 改 title/description |
| /guides/after-night-13-guide | 526 | 15 | 2.85% | 7.1 | 0.97% | 2.95 | shift at midnight night 13 | — |
| /guides/entity-survival-guide | 438 | 1 | 0.23% | 5.3 | 0.97% | 0.24 | shift at midnight entity | 改 title/description |
| /guides/driver-flamez-guide | 414 | 16 | 3.86% | 4.0 | 0.97% | 4.00 | flamez shift at midnight | — |
| /guides/controller-support-steam-deck-guide | 359 | 3 | 0.84% | 6.5 | 0.97% | 0.86 | shift at midnight controller support | — |
| /tier-list | 264 | 8 | 3.03% | 5.9 | 0.97% | 3.14 | shift at midnight weapons | — |
| /guides/forest-limbs-stuck-guide | 258 | 11 | 4.26% | 4.1 | 0.97% | 4.41 | shift at midnight limbs in forest | — |
| /guides/disconnected-from-host-guide | 233 | 11 | 4.72% | 4.1 | 0.97% | 4.89 | shift at midnight disconnected from host | — |
| /guides/customer-stuck-duplicate-guide | 211 | 0 | 0.00% | 4.8 | 0.97% | 0.00 | shift at midnight stuck stocking shelf | 改 title/description |
| /guides/private-lobby-guide | 207 | 2 | 0.97% | 9.2 | 0.97% | 1.00 | shift at midnight join mid game | — |
| /guides/coop-strategy-guide | 190 | 3 | 1.58% | 7.1 | 0.97% | 1.63 | shift at midnight coop | — |
| /guides/coop-items-disappearing-guide | 167 | 6 | 3.59% | 4.4 | 0.97% | 3.72 | shift at midnight cant pick up items | — |
| /guides/emotion-scanner-missing-guide | 140 | 0 | 0.00% | 5.6 | 0.97% | 0.00 | shift at midnight emotion detector | 改 title/description |
| /guides/music-box-location-guide | 126 | 2 | 1.59% | 8.6 | 0.97% | 1.64 | shift at midnight music box location | — |
| /guides/night-wont-end-after-entity-guide | 120 | 3 | 2.50% | 4.8 | 0.97% | 2.59 | — | — |
| /guides/customers-walking-out-doppelgangers-guide | 114 | 2 | 1.75% | 6.4 | 0.97% | 1.82 | who gets off at midnight | — |

