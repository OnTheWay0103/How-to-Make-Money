# Shift At Midnight Wiki（shiftatmidnightwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-24 → 2026-12-21（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/story-walkthrough | 16283 | 147 | 0.90% | 6.9 | 1.00% | 0.90 | shift at midnight clyde | — |
| /guides/enemy-bestiary | 6892 | 75 | 1.09% | 6.8 | 1.00% | 1.09 | shift at midnight bear | — |
| /guides/norbert-the-gnome-guide | 5540 | 56 | 1.01% | 5.0 | 1.00% | 1.01 | shift at midnight norbert | — |
| /guides/dentist-guide | 2802 | 28 | 1.00% | 5.5 | 1.00% | 1.00 | the dentist shift at midnight | — |
| /guides/endings-guide | 2487 | 17 | 0.68% | 7.6 | 1.00% | 0.68 | shift at midnight ending | — |
| /guides/beginner-guide | 2159 | 12 | 0.56% | 9.9 | 1.00% | 0.56 | how to play shift at midnight | — |
| /guides/endings-explained-guide | 2139 | 16 | 0.75% | 6.9 | 1.00% | 0.75 | shift at midnight you owe us life | — |
| /guides/doppelganger-guide | 2022 | 16 | 0.79% | 6.7 | 1.00% | 0.79 | shift at midnight all doppelgangers | — |
| /guides/money-guide | 1585 | 38 | 2.40% | 6.1 | 1.00% | 2.40 | money shift game | — |
| /guides/bug-fixes-stuck-items-softlocks | 1540 | 21 | 1.36% | 4.7 | 1.00% | 1.36 | shift at midnight menu bug | — |
| / | 1355 | 11 | 0.81% | 12.1 | — | — | shift at midnight wiki | 样本不足 |
| /guides/new-customers-guide | 1265 | 2 | 0.16% | 7.0 | 1.00% | 0.16 | frank park shift at midnight | 改 title/description |
| /guides/faq-content | 1162 | 2 | 0.17% | 8.6 | 1.00% | 0.17 | shift at midnight | 改 title/description |
| /guides/pets-guide | 1118 | 9 | 0.81% | 6.0 | 1.00% | 0.81 | shift at midnight pets | — |
| /guides/multiplayer-faq-guide | 581 | 2 | 0.34% | 6.1 | 1.00% | 0.34 | is shift at midnight 4 players | 改 title/description |
| /guides/after-night-13-guide | 519 | 16 | 3.08% | 7.2 | 1.00% | 3.09 | shift at midnight night 13 | — |
| /guides/entity-survival-guide | 427 | 2 | 0.47% | 5.4 | 1.00% | 0.47 | shift at midnight entity | 改 title/description |
| /guides/controller-support-steam-deck-guide | 356 | 3 | 0.84% | 6.5 | 1.00% | 0.84 | shift at midnight controller support | — |
| /guides/forest-limbs-stuck-guide | 264 | 11 | 4.17% | 4.1 | 1.00% | 4.17 | shift at midnight limbs in forest | — |
| /tier-list | 237 | 7 | 2.95% | 6.0 | 1.00% | 2.96 | shift at midnight all weapons | — |
| /guides/disconnected-from-host-guide | 211 | 11 | 5.21% | 4.1 | 1.00% | 5.22 | shift at midnight disconnected from host | — |
| /guides/private-lobby-guide | 206 | 2 | 0.97% | 9.3 | 1.00% | 0.97 | shift at midnight join mid game | — |
| /guides/customer-stuck-duplicate-guide | 195 | 0 | 0.00% | 4.9 | 1.00% | 0.00 | shift at midnight stuck stocking shelf | 改 title/description |
| /guides/coop-strategy-guide | 185 | 3 | 1.62% | 6.8 | 1.00% | 1.62 | shift at midnight coop | — |
| /guides/coop-items-disappearing-guide | 149 | 6 | 4.03% | 4.5 | 1.00% | 4.03 | shift at midnight cant pick up items | — |
| /guides/restocking-stuck-guide | 133 | 6 | 4.51% | 4.4 | 1.00% | 4.51 | shift at midnight stuck on loading screen | — |
| /guides/emotion-scanner-missing-guide | 130 | 0 | 0.00% | 5.5 | 1.00% | 0.00 | shift at midnight emotion detector | 改 title/description |
| /guides/music-box-location-guide | 126 | 2 | 1.59% | 8.6 | 1.00% | 1.59 | shift at midnight music box location | — |
| /guides/customers-walking-out-doppelgangers-guide | 113 | 2 | 1.77% | 6.5 | 1.00% | 1.77 | who gets off at midnight | — |
| /guides/night-wont-end-after-entity-guide | 103 | 2 | 1.94% | 5.1 | 1.00% | 1.94 | — | — |

