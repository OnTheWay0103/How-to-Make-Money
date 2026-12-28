# Shift At Midnight Wiki（shiftatmidnightwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-30 → 2026-12-27（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/story-walkthrough | 17052 | 144 | 0.84% | 6.6 | 0.84% | 1.00 | shift at midnight clyde | — |
| /guides/enemy-bestiary | 7280 | 85 | 1.17% | 6.6 | 0.84% | 1.38 | shift at midnight bear | — |
| /guides/norbert-the-gnome-guide | 5677 | 56 | 0.99% | 5.0 | 0.84% | 1.17 | shift at midnight norbert | — |
| /guides/endings-guide | 2876 | 20 | 0.70% | 7.0 | 0.84% | 0.82 | shift at midnight ending | — |
| /guides/dentist-guide | 2875 | 21 | 0.73% | 5.5 | 0.84% | 0.86 | shift at midnight dentist | — |
| /guides/beginner-guide | 2054 | 15 | 0.73% | 9.8 | 0.84% | 0.86 | how to play shift at midnight | — |
| /guides/doppelganger-guide | 2015 | 10 | 0.50% | 6.7 | 0.84% | 0.59 | shift at midnight all doppelgangers | — |
| /guides/bug-fixes-stuck-items-softlocks | 1817 | 22 | 1.21% | 4.5 | 0.84% | 1.43 | shift at midnight stuck restocking | — |
| /guides/faq-content | 1688 | 2 | 0.12% | 8.3 | 0.84% | 0.14 | shift at midnight | 改 title/description |
| /guides/endings-explained-guide | 1638 | 12 | 0.73% | 7.2 | 0.84% | 0.87 | shift at midnight you owe us life | — |
| /guides/money-guide | 1611 | 31 | 1.92% | 5.9 | 0.84% | 2.28 | money shift game | — |
| /guides/new-customers-guide | 1379 | 7 | 0.51% | 7.0 | 0.84% | 0.60 | toby finch shift at midnight | — |
| /guides/pets-guide | 1370 | 10 | 0.73% | 5.9 | 0.84% | 0.86 | shift at midnight pet | — |
| / | 1201 | 11 | 0.92% | 12.5 | — | — | shift at midnight wiki | 样本不足 |
| /guides/multiplayer-faq-guide | 1193 | 0 | 0.00% | 5.9 | 0.84% | 0.00 | is shift at midnight 4 players | 改 title/description |
| /guides/after-night-13-guide | 561 | 15 | 2.67% | 6.9 | 0.84% | 3.17 | shift at midnight night 13 | — |
| /guides/entity-survival-guide | 460 | 2 | 0.43% | 5.1 | 0.84% | 0.51 | shift at midnight entity | — |
| /guides/controller-support-steam-deck-guide | 429 | 3 | 0.70% | 5.5 | 0.84% | 0.83 | shift at midnight controller support | — |
| /guides/failed-to-load-il2cpp-launch-error-guide | 419 | 2 | 0.48% | 7.3 | 0.84% | 0.57 | failed to load il2cpp | — |
| /tier-list | 338 | 15 | 4.44% | 5.9 | 0.84% | 5.26 | shift at midnight weapons | — |
| /guides/disconnected-from-host-guide | 330 | 11 | 3.33% | 4.2 | 0.84% | 3.95 | shift at midnight disconnected from host | — |
| /guides/customer-stuck-duplicate-guide | 330 | 0 | 0.00% | 4.5 | 0.84% | 0.00 | shift at midnight stuck stocking shelf | 改 title/description |
| /guides/forest-limbs-stuck-guide | 269 | 10 | 3.72% | 4.3 | 0.84% | 4.40 | shift at midnight limbs in forest | — |
| /guides/coop-items-disappearing-guide | 245 | 8 | 3.27% | 4.1 | 0.84% | 3.87 | shift at midnight cant pick up items | — |
| /guides/private-lobby-guide | 212 | 2 | 0.94% | 9.2 | 0.84% | 1.12 | shift at midnight join mid game | — |
| /guides/coop-strategy-guide | 185 | 2 | 1.08% | 7.2 | 0.84% | 1.28 | does shift at midnight have proximity chat | — |
| /guides/night-wont-end-after-entity-guide | 182 | 4 | 2.20% | 4.8 | 0.84% | 2.60 | what happens if i die | — |
| /guides/emotion-scanner-missing-guide | 161 | 1 | 0.62% | 5.4 | 0.84% | 0.74 | shift at midnight emotion detector | — |
| /guides/music-box-location-guide | 129 | 2 | 1.55% | 8.5 | 0.84% | 1.84 | shift at midnight music box location | — |
| /guides/customers-walking-out-doppelgangers-guide | 116 | 2 | 1.72% | 6.5 | 0.84% | 2.04 | who gets off at midnight | — |
| /guides/outdoor-tasks-forest-guide | 113 | 0 | 0.00% | 4.1 | 0.84% | 0.00 | shift at midnight forest | 改 title/description |
| /guides/final-chase-too-hard-guide | 112 | 0 | 0.00% | 5.2 | 0.84% | 0.00 | last shift at midnight | 改 title/description |
| /guides/character-customization-guide | 103 | 1 | 0.97% | 5.1 | 0.84% | 1.15 | how | — |
| /guides/spin-wheel-guide | 102 | 3 | 2.94% | 5.0 | 0.84% | 3.48 | shift at midnight heart of tokens | — |

