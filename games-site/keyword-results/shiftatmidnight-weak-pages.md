# Shift At Midnight Wiki（shiftatmidnightwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-23 → 2026-12-20（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/story-walkthrough | 15923 | 145 | 0.91% | 7.0 | 0.97% | 0.94 | shift at midnight | — |
| /guides/enemy-bestiary | 6689 | 69 | 1.03% | 7.0 | 0.97% | 1.07 | shift at midnight bear | — |
| /guides/norbert-the-gnome-guide | 5317 | 51 | 0.96% | 5.1 | 0.97% | 0.99 | shift at midnight norbert | — |
| /guides/dentist-guide | 2796 | 27 | 0.97% | 5.5 | 0.97% | 1.00 | the dentist shift at midnight | — |
| /guides/endings-guide | 2353 | 18 | 0.76% | 7.8 | 0.97% | 0.79 | shift at midnight ending | — |
| /guides/endings-explained-guide | 2297 | 17 | 0.74% | 6.8 | 0.97% | 0.77 | shift at midnight you owe us life | — |
| /guides/beginner-guide | 2189 | 12 | 0.55% | 9.8 | 0.97% | 0.57 | how to play shift at midnight | — |
| /guides/doppelganger-guide | 1987 | 18 | 0.91% | 6.7 | 0.97% | 0.94 | shift at midnight doppelganger | — |
| /guides/money-guide | 1583 | 36 | 2.27% | 6.1 | 0.97% | 2.36 | money shift game | — |
| /guides/bug-fixes-stuck-items-softlocks | 1408 | 23 | 1.63% | 4.8 | 0.97% | 1.69 | shift at midnight menu bug | — |
| / | 1346 | 9 | 0.67% | 12.1 | — | — | shift at midnight wiki | 样本不足 |
| /guides/new-customers-guide | 1199 | 2 | 0.17% | 7.1 | 0.97% | 0.17 | frank park shift at midnight | 改 title/description |
| /guides/pets-guide | 1036 | 10 | 0.97% | 6.2 | 0.97% | 1.00 | shift at midnight pets | — |
| /guides/faq-content | 887 | 1 | 0.11% | 9.1 | 0.97% | 0.12 | shift at midnight | 改 title/description |
| /guides/after-night-13-guide | 469 | 17 | 3.62% | 7.5 | 0.97% | 3.75 | shift at midnight night 13 | — |
| /guides/entity-survival-guide | 399 | 3 | 0.75% | 5.5 | 0.97% | 0.78 | shift at midnight entity | — |
| /guides/controller-support-steam-deck-guide | 368 | 3 | 0.82% | 6.5 | 0.97% | 0.84 | shift at midnight controller support | — |
| /guides/multiplayer-faq-guide | 332 | 2 | 0.60% | 6.5 | 0.97% | 0.62 | shift at midnight local co op | — |
| /guides/forest-limbs-stuck-guide | 270 | 10 | 3.70% | 4.2 | 0.97% | 3.84 | shift at midnight limbs in forest | — |
| /tier-list | 237 | 6 | 2.53% | 5.8 | 0.97% | 2.62 | shift at midnight weapons | — |
| /guides/private-lobby-guide | 203 | 2 | 0.99% | 9.3 | 0.97% | 1.02 | shift at midnight join mid game | — |
| /guides/coop-strategy-guide | 180 | 3 | 1.67% | 6.8 | 0.97% | 1.73 | shift at midnight coop | — |
| /guides/disconnected-from-host-guide | 167 | 8 | 4.79% | 4.1 | 0.97% | 4.96 | shift at midnight disconnected from host | — |
| /guides/restocking-stuck-guide | 155 | 6 | 3.87% | 4.3 | 0.97% | 4.01 | shift at midnight stuck stocking shelf | — |
| /guides/customer-stuck-duplicate-guide | 144 | 0 | 0.00% | 5.0 | 0.97% | 0.00 | shift at midnight stuck stocking shelf | 改 title/description |
| /guides/coop-items-disappearing-guide | 125 | 6 | 4.80% | 4.2 | 0.97% | 4.97 | shift at midnight cant pick up items | — |
| /guides/music-box-location-guide | 125 | 2 | 1.60% | 8.6 | 0.97% | 1.66 | shift at midnight music box location | — |
| /guides/customers-walking-out-doppelgangers-guide | 111 | 2 | 1.80% | 6.5 | 0.97% | 1.87 | who gets off at midnight | — |
| /guides/emotion-scanner-missing-guide | 111 | 0 | 0.00% | 5.7 | 0.97% | 0.00 | shift at midnight emotion detector | 改 title/description |

