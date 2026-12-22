# Shift At Midnight Wiki（shiftatmidnightwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-24 → 2026-12-21（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/story-walkthrough | 15996 | 143 | 0.89% | 7.0 | 0.97% | 0.92 | shift at midnight | — |
| /guides/enemy-bestiary | 6685 | 69 | 1.03% | 6.9 | 0.97% | 1.06 | shift at midnight bear | — |
| /guides/norbert-the-gnome-guide | 5426 | 54 | 1.00% | 5.1 | 0.97% | 1.02 | shift at midnight norbert | — |
| /guides/dentist-guide | 2801 | 27 | 0.96% | 5.5 | 0.97% | 0.99 | the dentist shift at midnight | — |
| /guides/endings-guide | 2404 | 18 | 0.75% | 7.7 | 0.97% | 0.77 | shift at midnight ending | — |
| /guides/endings-explained-guide | 2210 | 17 | 0.77% | 6.8 | 0.97% | 0.79 | shift at midnight you owe us life | — |
| /guides/beginner-guide | 2159 | 12 | 0.56% | 9.8 | 0.97% | 0.57 | how to play shift at midnight | — |
| /guides/doppelganger-guide | 2006 | 17 | 0.85% | 6.7 | 0.97% | 0.87 | shift at midnight all doppelgangers | — |
| /guides/money-guide | 1552 | 37 | 2.38% | 6.1 | 0.97% | 2.45 | money shift game | — |
| /guides/bug-fixes-stuck-items-softlocks | 1486 | 21 | 1.41% | 4.8 | 0.97% | 1.45 | shift at midnight menu bug | — |
| / | 1348 | 10 | 0.74% | 12.2 | — | — | shift at midnight wiki | 样本不足 |
| /guides/new-customers-guide | 1236 | 2 | 0.16% | 7.1 | 0.97% | 0.17 | frank park shift at midnight | 改 title/description |
| /guides/pets-guide | 1050 | 9 | 0.86% | 6.1 | 0.97% | 0.88 | shift at midnight pets | — |
| /guides/faq-content | 1037 | 1 | 0.10% | 8.8 | 0.97% | 0.10 | shift at midnight | 改 title/description |
| /guides/after-night-13-guide | 501 | 17 | 3.39% | 7.3 | 0.97% | 3.49 | shift at midnight night 13 | — |
| /guides/multiplayer-faq-guide | 451 | 2 | 0.44% | 6.2 | 0.97% | 0.46 | shift at midnight local co op | 改 title/description |
| /guides/entity-survival-guide | 408 | 2 | 0.49% | 5.5 | 0.97% | 0.50 | shift at midnight entity | — |
| /guides/controller-support-steam-deck-guide | 354 | 3 | 0.85% | 6.5 | 0.97% | 0.87 | shift at midnight controller support | — |
| /guides/forest-limbs-stuck-guide | 272 | 10 | 3.68% | 4.1 | 0.97% | 3.78 | shift at midnight limbs in forest | — |
| /tier-list | 226 | 6 | 2.65% | 6.0 | 0.97% | 2.73 | shift at midnight weapons | — |
| /guides/private-lobby-guide | 204 | 2 | 0.98% | 9.3 | 0.97% | 1.01 | shift at midnight join mid game | — |
| /guides/disconnected-from-host-guide | 185 | 9 | 4.86% | 4.1 | 0.97% | 5.00 | shift at midnight disconnected from host | — |
| /guides/coop-strategy-guide | 184 | 3 | 1.63% | 6.9 | 0.97% | 1.68 | shift at midnight coop | — |
| /guides/customer-stuck-duplicate-guide | 176 | 0 | 0.00% | 5.0 | 0.97% | 0.00 | shift at midnight stuck stocking shelf | 改 title/description |
| /guides/restocking-stuck-guide | 149 | 6 | 4.03% | 4.4 | 0.97% | 4.14 | shift at midnight stuck stocking shelf | — |
| /guides/coop-items-disappearing-guide | 136 | 6 | 4.41% | 4.4 | 0.97% | 4.54 | shift at midnight cant pick up items | — |
| /guides/music-box-location-guide | 126 | 2 | 1.59% | 8.6 | 0.97% | 1.63 | shift at midnight music box location | — |
| /guides/emotion-scanner-missing-guide | 117 | 0 | 0.00% | 5.5 | 0.97% | 0.00 | shift at midnight emotion detector | 改 title/description |
| /guides/customers-walking-out-doppelgangers-guide | 112 | 2 | 1.79% | 6.5 | 0.97% | 1.84 | who gets off at midnight | — |

