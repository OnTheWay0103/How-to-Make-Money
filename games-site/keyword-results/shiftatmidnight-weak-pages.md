# Shift At Midnight Wiki（shiftatmidnightwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-29 → 2026-12-26（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/story-walkthrough | 16855 | 144 | 0.85% | 6.7 | 0.85% | 1.00 | shift at midnight clyde | — |
| /guides/enemy-bestiary | 7258 | 82 | 1.13% | 6.7 | 0.85% | 1.32 | shift at midnight bear | — |
| /guides/norbert-the-gnome-guide | 5799 | 55 | 0.95% | 5.0 | 0.85% | 1.11 | shift at midnight norbert | — |
| /guides/dentist-guide | 2868 | 21 | 0.73% | 5.5 | 0.85% | 0.86 | the dentist shift at midnight | — |
| /guides/endings-guide | 2798 | 20 | 0.71% | 7.1 | 0.85% | 0.84 | shift at midnight ending | — |
| /guides/beginner-guide | 2044 | 14 | 0.68% | 10.0 | 0.85% | 0.80 | how to play shift at midnight | — |
| /guides/doppelganger-guide | 2040 | 12 | 0.59% | 6.7 | 0.85% | 0.69 | shift at midnight all doppelgangers | — |
| /guides/bug-fixes-stuck-items-softlocks | 1770 | 22 | 1.24% | 4.6 | 0.85% | 1.45 | shift at midnight stuck restocking | — |
| /guides/endings-explained-guide | 1735 | 13 | 0.75% | 7.2 | 0.85% | 0.88 | shift at midnight you owe us life | — |
| /guides/money-guide | 1613 | 33 | 2.05% | 5.9 | 0.85% | 2.39 | money shift game | — |
| /guides/faq-content | 1587 | 2 | 0.13% | 8.3 | 0.85% | 0.15 | shift at midnight | 改 title/description |
| /guides/new-customers-guide | 1348 | 6 | 0.45% | 7.0 | 0.85% | 0.52 | toby finch shift at midnight | — |
| /guides/pets-guide | 1301 | 11 | 0.85% | 6.0 | 0.85% | 0.99 | shift at midnight pet | — |
| / | 1229 | 11 | 0.90% | 12.5 | — | — | shift at midnight wiki | 样本不足 |
| /guides/multiplayer-faq-guide | 1056 | 0 | 0.00% | 6.1 | 0.85% | 0.00 | is shift at midnight 4 players | 改 title/description |
| /guides/after-night-13-guide | 544 | 14 | 2.57% | 6.9 | 0.85% | 3.01 | shift at midnight night 13 | — |
| /guides/entity-survival-guide | 454 | 1 | 0.22% | 5.2 | 0.85% | 0.26 | shift at midnight entity | 改 title/description |
| /guides/controller-support-steam-deck-guide | 405 | 3 | 0.74% | 5.7 | 0.85% | 0.87 | shift at midnight controller support | — |
| /tier-list | 319 | 11 | 3.45% | 5.9 | 0.85% | 4.04 | shift at midnight weapons | — |
| /guides/disconnected-from-host-guide | 312 | 11 | 3.53% | 4.2 | 0.85% | 4.13 | shift at midnight disconnected from host | — |
| /guides/customer-stuck-duplicate-guide | 311 | 0 | 0.00% | 4.6 | 0.85% | 0.00 | shift at midnight stuck stocking shelf | 改 title/description |
| /guides/failed-to-load-il2cpp-launch-error-guide | 300 | 1 | 0.33% | 7.4 | 0.85% | 0.39 | failed to load il2cpp | 改 title/description |
| /guides/forest-limbs-stuck-guide | 265 | 10 | 3.77% | 4.2 | 0.85% | 4.42 | shift at midnight limbs in forest | — |
| /guides/coop-items-disappearing-guide | 218 | 8 | 3.67% | 4.2 | 0.85% | 4.30 | shift at midnight cant pick up items | — |
| /guides/private-lobby-guide | 210 | 2 | 0.95% | 9.2 | 0.85% | 1.11 | shift at midnight join mid game | — |
| /guides/coop-strategy-guide | 190 | 2 | 1.05% | 7.2 | 0.85% | 1.23 | does shift at midnight have proximity chat | — |
| /guides/night-wont-end-after-entity-guide | 172 | 4 | 2.33% | 4.8 | 0.85% | 2.72 | what happens if i die | — |
| /guides/emotion-scanner-missing-guide | 154 | 1 | 0.65% | 5.4 | 0.85% | 0.76 | shift at midnight emotion detector | — |
| /guides/music-box-location-guide | 128 | 2 | 1.56% | 8.6 | 0.85% | 1.83 | shift at midnight music box location | — |
| /guides/customers-walking-out-doppelgangers-guide | 116 | 2 | 1.72% | 6.5 | 0.85% | 2.02 | who gets off at midnight | — |
| /guides/final-chase-too-hard-guide | 104 | 0 | 0.00% | 5.3 | 0.85% | 0.00 | last shift at midnight | 改 title/description |
| /guides/character-customization-guide | 103 | 1 | 0.97% | 5.1 | 0.85% | 1.14 | how | — |

