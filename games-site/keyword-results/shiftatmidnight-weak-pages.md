# Shift At Midnight Wiki（shiftatmidnightwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-03 → 2026-12-30（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/story-walkthrough | 18210 | 148 | 0.81% | 6.4 | 0.87% | 0.93 | shift at midnight clyde | — |
| /guides/enemy-bestiary | 7634 | 89 | 1.17% | 6.1 | 0.87% | 1.33 | shift at midnight bear | — |
| /guides/norbert-the-gnome-guide | 5437 | 61 | 1.12% | 4.8 | 0.87% | 1.28 | shift at midnight norbert | — |
| /guides/endings-guide | 3261 | 25 | 0.77% | 6.4 | 0.87% | 0.88 | shift at midnight ending | — |
| /guides/dentist-guide | 2911 | 23 | 0.79% | 5.4 | 0.87% | 0.90 | shift at midnight dentist | — |
| /guides/beginner-guide | 2110 | 16 | 0.76% | 9.1 | 0.87% | 0.87 | how to play shift at midnight | — |
| /guides/bug-fixes-stuck-items-softlocks | 2040 | 28 | 1.37% | 4.3 | 0.87% | 1.57 | shift at midnight stuck restocking | — |
| /guides/doppelganger-guide | 2017 | 10 | 0.50% | 6.5 | 0.87% | 0.57 | shift at midnight doppelganger | — |
| /guides/faq-content | 1968 | 4 | 0.20% | 8.1 | 0.87% | 0.23 | shift at midnight | 改 title/description |
| /guides/money-guide | 1781 | 31 | 1.74% | 5.6 | 0.87% | 1.99 | money shift game | — |
| /guides/pets-guide | 1601 | 14 | 0.87% | 5.7 | 0.87% | 1.00 | shift at midnight pet | — |
| /guides/multiplayer-faq-guide | 1540 | 1 | 0.06% | 5.7 | 0.87% | 0.07 | is shift at midnight 4 players | 改 title/description |
| /guides/new-customers-guide | 1511 | 11 | 0.73% | 7.0 | 0.87% | 0.83 | toby finch shift at midnight | — |
| /guides/endings-explained-guide | 1370 | 10 | 0.73% | 7.4 | 0.87% | 0.83 | shift at midnight you owe us life | — |
| / | 1103 | 12 | 1.09% | 12.0 | — | — | shift at midnight wiki | 样本不足 |
| /guides/driver-flamez-guide | 874 | 26 | 2.97% | 4.1 | 0.87% | 3.40 | shift at midnight flamez car | — |
| /guides/failed-to-load-il2cpp-launch-error-guide | 664 | 4 | 0.60% | 7.6 | 0.87% | 0.69 | failed to load il2cpp | — |
| /guides/after-night-13-guide | 618 | 17 | 2.75% | 6.8 | 0.87% | 3.15 | shift at midnight night 13 | — |
| /guides/speedrun-guide | 554 | 6 | 1.08% | 9.2 | 0.87% | 1.24 | shift at midnight speedrun | — |
| /guides/controller-support-steam-deck-guide | 494 | 3 | 0.61% | 5.2 | 0.87% | 0.69 | shift at midnight controller support | — |
| /guides/entity-survival-guide | 484 | 3 | 0.62% | 5.1 | 0.87% | 0.71 | shift at midnight entity | — |
| /guides/disconnected-from-host-guide | 411 | 13 | 3.16% | 4.3 | 0.87% | 3.62 | shift at midnight disconnected from host | — |
| /guides/customer-stuck-duplicate-guide | 406 | 0 | 0.00% | 4.6 | 0.87% | 0.00 | shift at midnight stuck stocking shelf | 改 title/description |
| /tier-list | 386 | 15 | 3.89% | 5.5 | 0.87% | 4.44 | shift at midnight weapons | — |
| /guides/forest-limbs-stuck-guide | 297 | 10 | 3.37% | 4.1 | 0.87% | 3.85 | shift at midnight limbs in forest | — |
| /guides/night-wont-end-after-entity-guide | 220 | 5 | 2.27% | 4.6 | 0.87% | 2.60 | what happens if i die | — |
| /guides/private-lobby-guide | 208 | 2 | 0.96% | 9.2 | 0.87% | 1.10 | shift at midnight join mid game | — |
| /guides/emotion-scanner-missing-guide | 186 | 1 | 0.54% | 5.4 | 0.87% | 0.61 | shift at midnight emotion detector | — |
| /guides/coop-strategy-guide | 185 | 2 | 1.08% | 7.7 | 0.87% | 1.24 | does shift at midnight have proximity chat | — |
| /guides/final-chase-too-hard-guide | 149 | 3 | 2.01% | 5.1 | 0.87% | 2.30 | last shift at midnight | — |
| /guides/outdoor-tasks-forest-guide | 149 | 0 | 0.00% | 4.4 | 0.87% | 0.00 | shift at midnight forest | 改 title/description |
| /guides/spin-wheel-guide | 127 | 3 | 2.36% | 5.2 | 0.87% | 2.70 | shift at midnight heart of tokens | — |
| /guides/traps-disappearing-guide | 104 | 0 | 0.00% | 5.9 | 0.87% | 0.00 | shift at midnight stuck stocking | 改 title/description |
| /guides/save-not-syncing-steam-cloud-guide | 102 | 1 | 0.98% | 5.5 | 0.87% | 1.12 | shift at midnight save file | — |

