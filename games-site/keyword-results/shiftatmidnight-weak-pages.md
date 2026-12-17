# Shift At Midnight Wiki（shiftatmidnightwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-19 → 2026-12-16（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/story-walkthrough | 16101 | 143 | 0.89% | 7.0 | 1.05% | 0.85 | shift at midnight | — |
| /guides/enemy-bestiary | 6591 | 67 | 1.02% | 7.1 | 1.05% | 0.97 | shift at midnight bear | — |
| /guides/norbert-the-gnome-guide | 5130 | 50 | 0.97% | 5.2 | 1.05% | 0.93 | shift at midnight norbert | — |
| /guides/dentist-guide | 2955 | 31 | 1.05% | 5.7 | 1.05% | 1.00 | the dentist shift at midnight | — |
| /guides/endings-explained-guide | 2460 | 18 | 0.73% | 6.6 | 1.05% | 0.70 | shift at midnight you owe us life | — |
| /guides/beginner-guide | 2211 | 12 | 0.54% | 9.8 | 1.05% | 0.52 | how to play shift at midnight | — |
| /guides/endings-guide | 2174 | 15 | 0.69% | 8.2 | 1.05% | 0.66 | final warning the never ending shift | — |
| /guides/doppelganger-guide | 1796 | 20 | 1.11% | 6.8 | 1.05% | 1.06 | shift at midnight doppelganger | — |
| /guides/money-guide | 1626 | 32 | 1.97% | 6.2 | 1.05% | 1.88 | money shift game | — |
| / | 1333 | 10 | 0.75% | 12.3 | — | — | shift at midnight wiki | 样本不足 |
| /guides/bug-fixes-stuck-items-softlocks | 1307 | 27 | 2.07% | 4.7 | 1.05% | 1.97 | shift at midnight menu bug | — |
| /guides/new-customers-guide | 1110 | 2 | 0.18% | 7.2 | 1.05% | 0.17 | toby finch shift at midnight | 改 title/description |
| /guides/pets-guide | 952 | 9 | 0.95% | 6.4 | 1.05% | 0.90 | shift at midnight pets | — |
| /guides/after-night-13-guide | 410 | 15 | 3.66% | 8.2 | 1.05% | 3.49 | shift at midnight night 13 | — |
| /guides/entity-survival-guide | 398 | 2 | 0.50% | 5.6 | 1.05% | 0.48 | shift at midnight entity | 改 title/description |
| /guides/controller-support-steam-deck-guide | 374 | 4 | 1.07% | 6.5 | 1.05% | 1.02 | shift at midnight controller support | — |
| /guides/forest-limbs-stuck-guide | 257 | 10 | 3.89% | 4.2 | 1.05% | 3.71 | shift at midnight limbs in forest | — |
| /tier-list | 251 | 7 | 2.79% | 5.6 | 1.05% | 2.66 | shift at midnight weapons | — |
| /guides/multiplayer-faq-guide | 217 | 2 | 0.92% | 6.6 | 1.05% | 0.88 | is shift at midnight split screen | — |
| /guides/private-lobby-guide | 203 | 2 | 0.99% | 9.3 | 1.05% | 0.94 | shift at midnight join mid game | — |
| /guides/coop-strategy-guide | 159 | 3 | 1.89% | 6.7 | 1.05% | 1.80 | shift at midnight coop | — |
| /guides/restocking-stuck-guide | 154 | 6 | 3.90% | 4.3 | 1.05% | 3.71 | shift at midnight stuck stocking shelf | — |
| /guides/music-box-location-guide | 125 | 2 | 1.60% | 8.6 | 1.05% | 1.53 | shift at midnight music box location | — |
| /guides/customers-walking-out-doppelgangers-guide | 111 | 2 | 1.80% | 6.5 | 1.05% | 1.72 | who gets off at midnight | — |

