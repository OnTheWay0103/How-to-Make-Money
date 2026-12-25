# Shift At Midnight Wiki（shiftatmidnightwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-27 → 2026-12-24（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/story-walkthrough | 16709 | 139 | 0.83% | 6.8 | 0.94% | 0.88 | shift at midnight clyde | — |
| /guides/enemy-bestiary | 7134 | 78 | 1.09% | 6.8 | 0.94% | 1.16 | shift at midnight bear | — |
| /guides/norbert-the-gnome-guide | 5707 | 56 | 0.98% | 5.0 | 0.94% | 1.04 | shift at midnight norbert | — |
| /guides/dentist-guide | 2823 | 26 | 0.92% | 5.4 | 0.94% | 0.98 | the dentist shift at midnight | — |
| /guides/endings-guide | 2647 | 20 | 0.76% | 7.3 | 0.94% | 0.80 | shift at midnight ending | — |
| /guides/beginner-guide | 2126 | 15 | 0.71% | 10.0 | 0.94% | 0.75 | how to play shift at midnight | — |
| /guides/doppelganger-guide | 2081 | 16 | 0.77% | 6.7 | 0.94% | 0.81 | shift at midnight doppelganger | — |
| /guides/endings-explained-guide | 1970 | 15 | 0.76% | 7.0 | 0.94% | 0.81 | shift at midnight you owe us life | — |
| /guides/bug-fixes-stuck-items-softlocks | 1641 | 21 | 1.28% | 4.7 | 0.94% | 1.36 | shift at midnight menu bug | — |
| /guides/money-guide | 1571 | 35 | 2.23% | 6.0 | 0.94% | 2.36 | money shift game | — |
| /guides/faq-content | 1379 | 2 | 0.15% | 8.5 | 0.94% | 0.15 | shift at midnight | 改 title/description |
| /guides/new-customers-guide | 1327 | 3 | 0.23% | 7.0 | 0.94% | 0.24 | toby finch shift at midnight | 改 title/description |
| / | 1311 | 9 | 0.69% | 12.4 | — | — | shift at midnight wiki | 样本不足 |
| /guides/pets-guide | 1171 | 10 | 0.85% | 6.0 | 0.94% | 0.91 | shift at midnight pets | — |
| /guides/multiplayer-faq-guide | 778 | 2 | 0.26% | 6.1 | 0.94% | 0.27 | is shift at midnight 4 players | 改 title/description |
| /guides/after-night-13-guide | 538 | 13 | 2.42% | 7.0 | 0.94% | 2.56 | shift at midnight night 13 | — |
| /guides/entity-survival-guide | 451 | 1 | 0.22% | 5.2 | 0.94% | 0.23 | shift at midnight entity | 改 title/description |
| /guides/controller-support-steam-deck-guide | 369 | 3 | 0.81% | 6.3 | 0.94% | 0.86 | shift at midnight controller support | — |
| /tier-list | 282 | 9 | 3.19% | 5.9 | 0.94% | 3.38 | shift at midnight weapons | — |
| /guides/disconnected-from-host-guide | 255 | 11 | 4.31% | 4.1 | 0.94% | 4.57 | shift at midnight disconnected from host | — |
| /guides/forest-limbs-stuck-guide | 254 | 11 | 4.33% | 4.1 | 0.94% | 4.59 | shift at midnight limbs in forest | — |
| /guides/customer-stuck-duplicate-guide | 229 | 0 | 0.00% | 4.7 | 0.94% | 0.00 | shift at midnight stuck stocking shelf | 改 title/description |
| /guides/private-lobby-guide | 207 | 2 | 0.97% | 9.2 | 0.94% | 1.02 | shift at midnight join mid game | — |
| /guides/coop-strategy-guide | 193 | 3 | 1.55% | 7.1 | 0.94% | 1.65 | shift at midnight coop | — |
| /guides/coop-items-disappearing-guide | 183 | 6 | 3.28% | 4.3 | 0.94% | 3.47 | shift at midnight cant pick up items | — |
| /guides/emotion-scanner-missing-guide | 139 | 0 | 0.00% | 5.7 | 0.94% | 0.00 | shift at midnight emotion detector | 改 title/description |
| /guides/night-wont-end-after-entity-guide | 135 | 3 | 2.22% | 4.8 | 0.94% | 2.36 | — | — |
| /guides/music-box-location-guide | 126 | 2 | 1.59% | 8.6 | 0.94% | 1.68 | shift at midnight music box location | — |
| /guides/customers-walking-out-doppelgangers-guide | 116 | 2 | 1.72% | 6.5 | 0.94% | 1.83 | who gets off at midnight | — |

