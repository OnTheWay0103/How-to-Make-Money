# Shift At Midnight Wiki（shiftatmidnightwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-02 → 2026-12-29（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/story-walkthrough | 17526 | 144 | 0.82% | 6.6 | 0.83% | 1.00 | shift at midnight clyde | — |
| /guides/enemy-bestiary | 7402 | 90 | 1.22% | 6.4 | 0.83% | 1.47 | shift at midnight bear | — |
| /guides/norbert-the-gnome-guide | 5583 | 58 | 1.04% | 4.9 | 0.83% | 1.26 | shift at midnight norbert | — |
| /guides/endings-guide | 2996 | 22 | 0.73% | 6.9 | 0.83% | 0.89 | shift at midnight best ending | — |
| /guides/dentist-guide | 2872 | 21 | 0.73% | 5.5 | 0.83% | 0.89 | shift at midnight dentist | — |
| /guides/beginner-guide | 2083 | 16 | 0.77% | 9.6 | 0.83% | 0.93 | how to play shift at midnight | — |
| /guides/doppelganger-guide | 2014 | 10 | 0.50% | 6.6 | 0.83% | 0.60 | shift at midnight doppelganger | — |
| /guides/bug-fixes-stuck-items-softlocks | 1889 | 23 | 1.22% | 4.5 | 0.83% | 1.47 | shift at midnight stuck restocking | — |
| /guides/faq-content | 1798 | 4 | 0.22% | 8.2 | 0.83% | 0.27 | shift at midnight | 改 title/description |
| /guides/money-guide | 1656 | 30 | 1.81% | 5.8 | 0.83% | 2.19 | money shift game | — |
| /guides/endings-explained-guide | 1560 | 12 | 0.77% | 7.3 | 0.83% | 0.93 | is the dentist the mayor shift at midnight | — |
| /guides/pets-guide | 1455 | 12 | 0.82% | 5.8 | 0.83% | 1.00 | shift at midnight pet | — |
| /guides/new-customers-guide | 1415 | 8 | 0.57% | 7.1 | 0.83% | 0.68 | toby finch shift at midnight | — |
| /guides/multiplayer-faq-guide | 1326 | 1 | 0.08% | 5.9 | 0.83% | 0.09 | is shift at midnight 4 players | 改 title/description |
| / | 1152 | 11 | 0.95% | 12.5 | — | — | shift at midnight wiki | 样本不足 |
| /guides/after-night-13-guide | 578 | 15 | 2.60% | 6.8 | 0.83% | 3.14 | shift at midnight night 13 | — |
| /guides/failed-to-load-il2cpp-launch-error-guide | 507 | 4 | 0.79% | 7.6 | 0.83% | 0.96 | failed to load il2cpp | — |
| /guides/entity-survival-guide | 481 | 3 | 0.62% | 5.1 | 0.83% | 0.76 | shift at midnight entity | — |
| /guides/controller-support-steam-deck-guide | 453 | 3 | 0.66% | 5.3 | 0.83% | 0.80 | shift at midnight controller support | — |
| /tier-list | 359 | 14 | 3.90% | 5.7 | 0.83% | 4.72 | shift at midnight weapons | — |
| /guides/customer-stuck-duplicate-guide | 357 | 0 | 0.00% | 4.5 | 0.83% | 0.00 | shift at midnight stuck stocking shelf | 改 title/description |
| /guides/disconnected-from-host-guide | 353 | 12 | 3.40% | 4.2 | 0.83% | 4.12 | shift at midnight disconnected from host | — |
| /guides/forest-limbs-stuck-guide | 279 | 11 | 3.94% | 4.1 | 0.83% | 4.78 | shift at midnight limbs in forest | — |
| /guides/coop-items-disappearing-guide | 265 | 8 | 3.02% | 4.0 | 0.83% | 3.66 | shift at midnight cant pick up items | — |
| /guides/private-lobby-guide | 214 | 2 | 0.93% | 9.2 | 0.83% | 1.13 | shift at midnight join mid game | — |
| /guides/night-wont-end-after-entity-guide | 194 | 4 | 2.06% | 4.8 | 0.83% | 2.50 | what happens if i die | — |
| /guides/coop-strategy-guide | 184 | 2 | 1.09% | 7.3 | 0.83% | 1.32 | does shift at midnight have proximity chat | — |
| /guides/emotion-scanner-missing-guide | 176 | 1 | 0.57% | 5.4 | 0.83% | 0.69 | shift at midnight emotion detector | — |
| /guides/final-chase-too-hard-guide | 132 | 3 | 2.27% | 5.0 | 0.83% | 2.75 | last shift at midnight | — |
| /guides/outdoor-tasks-forest-guide | 124 | 0 | 0.00% | 4.2 | 0.83% | 0.00 | shift at midnight forest | 改 title/description |
| /guides/music-box-location-guide | 121 | 1 | 0.83% | 8.5 | 0.83% | 1.00 | shift at midnight music box location | — |
| /guides/spin-wheel-guide | 110 | 3 | 2.73% | 4.9 | 0.83% | 3.30 | shift at midnight heart of tokens | — |
| /guides/customers-walking-out-doppelgangers-guide | 108 | 2 | 1.85% | 6.8 | 0.83% | 2.24 | who gets off at midnight | — |
| /guides/character-customization-guide | 102 | 2 | 1.96% | 5.0 | 0.83% | 2.37 | shift at midnight hats | — |
| /guides/traps-disappearing-guide | 100 | 0 | 0.00% | 5.9 | 0.83% | 0.00 | shift at midnight stuck stocking | 改 title/description |

