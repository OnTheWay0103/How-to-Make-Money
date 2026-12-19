# Shift At Midnight Wiki（shiftatmidnightwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-21 → 2026-12-18（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/story-walkthrough | 16221 | 151 | 0.93% | 7.0 | 1.02% | 0.91 | shift at midnight | — |
| /guides/enemy-bestiary | 6687 | 65 | 0.97% | 7.0 | 1.02% | 0.96 | shift at midnight bear | — |
| /guides/norbert-the-gnome-guide | 5157 | 50 | 0.97% | 5.1 | 1.02% | 0.95 | shift at midnight norbert | — |
| /guides/dentist-guide | 2948 | 30 | 1.02% | 5.7 | 1.02% | 1.00 | the dentist shift at midnight | — |
| /guides/endings-explained-guide | 2443 | 18 | 0.74% | 6.7 | 1.02% | 0.72 | shift at midnight you owe us life | — |
| /guides/endings-guide | 2245 | 16 | 0.71% | 8.0 | 1.02% | 0.70 | final warning the never ending shift | — |
| /guides/beginner-guide | 2204 | 12 | 0.54% | 9.8 | 1.02% | 0.54 | how to play shift at midnight | — |
| /guides/doppelganger-guide | 1889 | 19 | 1.01% | 6.8 | 1.02% | 0.99 | shift at midnight doppelganger | — |
| /guides/money-guide | 1626 | 34 | 2.09% | 6.2 | 1.02% | 2.05 | money shift game | — |
| /guides/bug-fixes-stuck-items-softlocks | 1343 | 27 | 2.01% | 4.8 | 1.02% | 1.98 | shift at midnight menu bug | — |
| / | 1340 | 10 | 0.75% | 12.2 | — | — | shift at midnight wiki | 样本不足 |
| /guides/new-customers-guide | 1142 | 2 | 0.18% | 7.2 | 1.02% | 0.17 | frank park shift at midnight | 改 title/description |
| /guides/pets-guide | 996 | 9 | 0.90% | 6.3 | 1.02% | 0.89 | shift at midnight pets | — |
| /guides/after-night-13-guide | 444 | 15 | 3.38% | 8.0 | 1.02% | 3.32 | shift at midnight night 13 | — |
| /guides/entity-survival-guide | 387 | 2 | 0.52% | 5.6 | 1.02% | 0.51 | shift at midnight entity | — |
| /guides/controller-support-steam-deck-guide | 374 | 4 | 1.07% | 6.5 | 1.02% | 1.05 | shift at midnight controller support | — |
| /guides/forest-limbs-stuck-guide | 261 | 10 | 3.83% | 4.2 | 1.02% | 3.77 | shift at midnight limbs in forest | — |
| /tier-list | 247 | 6 | 2.43% | 5.7 | 1.02% | 2.39 | shift at midnight weapons | — |
| /guides/multiplayer-faq-guide | 216 | 2 | 0.93% | 6.7 | 1.02% | 0.91 | is shift at midnight split screen | — |
| /guides/private-lobby-guide | 203 | 2 | 0.99% | 9.3 | 1.02% | 0.97 | shift at midnight join mid game | — |
| /guides/coop-strategy-guide | 165 | 3 | 1.82% | 6.6 | 1.02% | 1.79 | shift at midnight coop | — |
| /guides/restocking-stuck-guide | 154 | 6 | 3.90% | 4.3 | 1.02% | 3.83 | shift at midnight stuck stocking shelf | — |
| /guides/music-box-location-guide | 125 | 2 | 1.60% | 8.6 | 1.02% | 1.57 | shift at midnight music box location | — |
| /guides/disconnected-from-host-guide | 118 | 6 | 5.08% | 4.0 | 1.02% | 5.00 | shift at midnight disconnected from host | — |
| /guides/customers-walking-out-doppelgangers-guide | 111 | 2 | 1.80% | 6.5 | 1.02% | 1.77 | who gets off at midnight | — |
| /guides/coop-items-disappearing-guide | 105 | 5 | 4.76% | 4.0 | 1.02% | 4.68 | shift at midnight cant pick up items | — |

