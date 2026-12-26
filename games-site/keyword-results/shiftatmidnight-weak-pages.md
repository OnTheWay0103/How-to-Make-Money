# Shift At Midnight Wiki（shiftatmidnightwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-28 → 2026-12-25（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/story-walkthrough | 16888 | 142 | 0.84% | 6.8 | 0.96% | 0.87 | shift at midnight clyde | — |
| /guides/enemy-bestiary | 7199 | 79 | 1.10% | 6.7 | 0.96% | 1.14 | shift at midnight bear | — |
| /guides/norbert-the-gnome-guide | 5905 | 57 | 0.97% | 5.0 | 0.96% | 1.00 | shift at midnight norbert | — |
| /guides/dentist-guide | 2853 | 24 | 0.84% | 5.5 | 0.96% | 0.87 | the dentist shift at midnight | — |
| /guides/endings-guide | 2784 | 20 | 0.72% | 7.1 | 0.96% | 0.75 | shift at midnight ending | — |
| /guides/doppelganger-guide | 2079 | 13 | 0.63% | 6.7 | 0.96% | 0.65 | shift at midnight doppelganger | — |
| /guides/endings-explained-guide | 1808 | 13 | 0.72% | 7.1 | 0.96% | 0.75 | shift at midnight you owe us life | — |
| /guides/bug-fixes-stuck-items-softlocks | 1734 | 21 | 1.21% | 4.6 | 0.96% | 1.26 | shift at midnight stuck restocking | — |
| /guides/money-guide | 1593 | 35 | 2.20% | 6.0 | 0.96% | 2.28 | money shift game | — |
| /guides/faq-content | 1509 | 2 | 0.13% | 8.4 | 0.96% | 0.14 | shift at midnight | 改 title/description |
| /guides/new-customers-guide | 1351 | 4 | 0.30% | 7.0 | 0.96% | 0.31 | toby finch shift at midnight | 改 title/description |
| /guides/pets-guide | 1282 | 10 | 0.78% | 6.0 | 0.96% | 0.81 | shift at midnight pet | — |
| / | 1273 | 11 | 0.86% | 12.4 | — | — | shift at midnight wiki | 样本不足 |
| /guides/multiplayer-faq-guide | 950 | 1 | 0.11% | 6.2 | 0.96% | 0.11 | is shift at midnight 4 players | 改 title/description |
| /guides/after-night-13-guide | 552 | 13 | 2.36% | 6.9 | 0.96% | 2.45 | shift at midnight night 13 | — |
| /guides/entity-survival-guide | 450 | 1 | 0.22% | 5.1 | 0.96% | 0.23 | shift at midnight entity | 改 title/description |
| /guides/controller-support-steam-deck-guide | 388 | 3 | 0.77% | 5.8 | 0.96% | 0.80 | shift at midnight controller support | — |
| /tier-list | 308 | 10 | 3.25% | 5.9 | 0.96% | 3.38 | shift at midnight weapons | — |
| /guides/disconnected-from-host-guide | 289 | 11 | 3.81% | 4.2 | 0.96% | 3.96 | shift at midnight disconnected from host | — |
| /guides/customer-stuck-duplicate-guide | 286 | 0 | 0.00% | 4.6 | 0.96% | 0.00 | shift at midnight stuck stocking shelf | 改 title/description |
| /guides/forest-limbs-stuck-guide | 264 | 11 | 4.17% | 4.3 | 0.96% | 4.33 | shift at midnight limbs in forest | — |
| /guides/private-lobby-guide | 208 | 2 | 0.96% | 9.2 | 0.96% | 1.00 | shift at midnight join mid game | — |
| /guides/coop-items-disappearing-guide | 207 | 7 | 3.38% | 4.1 | 0.96% | 3.52 | shift at midnight cant pick up items | — |
| /guides/coop-strategy-guide | 189 | 3 | 1.59% | 7.0 | 0.96% | 1.65 | shift at midnight coop | — |
| /guides/failed-to-load-il2cpp-launch-error-guide | 180 | 0 | 0.00% | 7.5 | 0.96% | 0.00 | failed to load il2cpp | 改 title/description |
| /guides/night-wont-end-after-entity-guide | 153 | 3 | 1.96% | 4.7 | 0.96% | 2.04 | what happens if i die | — |
| /guides/emotion-scanner-missing-guide | 146 | 1 | 0.68% | 5.6 | 0.96% | 0.71 | shift at midnight emotion detector | — |
| /guides/music-box-location-guide | 128 | 2 | 1.56% | 8.6 | 0.96% | 1.63 | shift at midnight music box location | — |
| /guides/customers-walking-out-doppelgangers-guide | 116 | 2 | 1.72% | 6.5 | 0.96% | 1.79 | who gets off at midnight | — |
| /guides/character-customization-guide | 101 | 1 | 0.99% | 5.1 | 0.96% | 1.03 | how | — |

