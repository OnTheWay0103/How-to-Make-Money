# Shift At Midnight Wiki（shiftatmidnightwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-21 → 2026-12-18（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/story-walkthrough | 16031 | 151 | 0.94% | 7.0 | 0.98% | 0.96 | shift at midnight | — |
| /guides/enemy-bestiary | 6646 | 64 | 0.96% | 7.0 | 0.98% | 0.98 | shift at midnight bear | — |
| /guides/norbert-the-gnome-guide | 5225 | 51 | 0.98% | 5.1 | 0.98% | 0.99 | shift at midnight norbert | — |
| /guides/dentist-guide | 2850 | 28 | 0.98% | 5.6 | 0.98% | 1.00 | the dentist shift at midnight | — |
| /guides/endings-explained-guide | 2352 | 17 | 0.72% | 6.7 | 0.98% | 0.74 | shift at midnight you owe us life | — |
| /guides/endings-guide | 2289 | 17 | 0.74% | 7.9 | 0.98% | 0.76 | final warning the never ending shift | — |
| /guides/beginner-guide | 2183 | 12 | 0.55% | 9.8 | 0.98% | 0.56 | how to play shift at midnight | — |
| /guides/doppelganger-guide | 1965 | 19 | 0.97% | 6.7 | 0.98% | 0.98 | shift at midnight all doppelgangers | — |
| /guides/money-guide | 1597 | 34 | 2.13% | 6.2 | 0.98% | 2.17 | money shift game | — |
| /guides/bug-fixes-stuck-items-softlocks | 1379 | 26 | 1.89% | 4.8 | 0.98% | 1.92 | shift at midnight menu bug | — |
| / | 1330 | 9 | 0.68% | 12.2 | — | — | shift at midnight wiki | 样本不足 |
| /guides/new-customers-guide | 1166 | 2 | 0.17% | 7.1 | 0.98% | 0.17 | frank park shift at midnight | 改 title/description |
| /guides/pets-guide | 1013 | 10 | 0.99% | 6.2 | 0.98% | 1.00 | shift at midnight pets | — |
| /guides/faq-content | 763 | 1 | 0.13% | 9.5 | 0.98% | 0.13 | shift at midnight | 改 title/description |
| /guides/after-night-13-guide | 462 | 17 | 3.68% | 7.9 | 0.98% | 3.75 | shift at midnight night 13 | — |
| /guides/entity-survival-guide | 396 | 2 | 0.51% | 5.5 | 0.98% | 0.51 | shift at midnight entity | — |
| /guides/controller-support-steam-deck-guide | 374 | 4 | 1.07% | 6.5 | 0.98% | 1.09 | shift at midnight controller support | — |
| /guides/forest-limbs-stuck-guide | 263 | 10 | 3.80% | 4.2 | 0.98% | 3.87 | shift at midnight limbs in forest | — |
| /tier-list | 242 | 6 | 2.48% | 5.7 | 0.98% | 2.52 | shift at midnight weapons | — |
| /guides/multiplayer-faq-guide | 238 | 2 | 0.84% | 6.2 | 0.98% | 0.86 | shift at midnight split screen | — |
| /guides/private-lobby-guide | 203 | 2 | 0.99% | 9.3 | 0.98% | 1.00 | shift at midnight join mid game | — |
| /guides/coop-strategy-guide | 171 | 3 | 1.75% | 6.6 | 0.98% | 1.79 | shift at midnight coop | — |
| /guides/restocking-stuck-guide | 155 | 6 | 3.87% | 4.3 | 0.98% | 3.94 | shift at midnight stuck stocking shelf | — |
| /guides/disconnected-from-host-guide | 135 | 6 | 4.44% | 4.3 | 0.98% | 4.52 | shift at midnight disconnected from host | — |
| /guides/music-box-location-guide | 125 | 2 | 1.60% | 8.6 | 0.98% | 1.63 | shift at midnight music box location | — |
| /guides/customers-walking-out-doppelgangers-guide | 111 | 2 | 1.80% | 6.5 | 0.98% | 1.83 | who gets off at midnight | — |
| /guides/customer-stuck-duplicate-guide | 110 | 0 | 0.00% | 4.9 | 0.98% | 0.00 | shift at midnight stuck stocking shelf | 改 title/description |
| /guides/emotion-scanner-missing-guide | 105 | 0 | 0.00% | 5.8 | 0.98% | 0.00 | shift at midnight emotion detector | 改 title/description |

