# Shift At Midnight Wiki（shiftatmidnightwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-08 → 2026-12-05（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/story-walkthrough | 19512 | 251 | 1.29% | 5.9 | 1.25% | 1.03 | shift at midnight | — |
| /guides/enemy-bestiary | 7193 | 84 | 1.17% | 5.7 | 1.25% | 0.93 | shift at midnight bear | — |
| /guides/norbert-the-gnome-guide | 4348 | 65 | 1.49% | 4.9 | 1.25% | 1.19 | norbert shift at midnight | — |
| /guides/dentist-guide | 3271 | 42 | 1.28% | 5.4 | 1.25% | 1.03 | the dentist shift at midnight | — |
| /guides/endings-explained-guide | 2456 | 34 | 1.38% | 5.3 | 1.25% | 1.11 | shift at midnight you owe us life | — |
| /guides/beginner-guide | 2031 | 9 | 0.44% | 6.5 | 1.25% | 0.35 | how to play shift at midnight | 改 title/description |
| /guides/money-guide | 1837 | 38 | 2.07% | 5.4 | 1.25% | 1.65 | shift at midnight money | — |
| /guides/endings-guide | 1827 | 9 | 0.49% | 6.0 | 1.25% | 0.39 | final warning the never ending shift | 改 title/description |
| /guides/doppelganger-guide | 1423 | 20 | 1.41% | 6.5 | 1.25% | 1.12 | shift at midnight doppelganger | — |
| / | 1267 | 10 | 0.79% | 8.2 | 1.25% | 0.63 | shift at midnight wiki | — |
| /guides/speedrun-guide | 772 | 11 | 1.42% | 7.1 | 1.25% | 1.14 | shift at midnight speedrun | — |
| /guides/bug-fixes-stuck-items-softlocks | 735 | 19 | 2.59% | 4.4 | 1.25% | 2.07 | shift at midnight stuck stocking shelf | — |
| /guides/new-customers-guide | 601 | 3 | 0.50% | 6.6 | 1.25% | 0.40 | troy howes shift at midnight | 改 title/description |
| /guides/pets-guide | 556 | 6 | 1.08% | 5.6 | 1.25% | 0.86 | shift at midnight pets | — |
| /guides/faq-content | 411 | 0 | 0.00% | 7.2 | 1.25% | 0.00 | shift at midnight title | 改 title/description |
| /guides/entity-survival-guide | 377 | 4 | 1.06% | 5.5 | 1.25% | 0.85 | shift at midnight entity | — |
| /guides/multiplayer-faq-guide | 297 | 2 | 0.67% | 5.1 | 1.25% | 0.54 | is shift at midnight split screen | — |
| /guides/after-night-13-guide | 275 | 10 | 3.64% | 6.7 | 1.25% | 2.90 | shift at midnight post story mode | — |
| /tier-list | 212 | 3 | 1.42% | 5.2 | 1.25% | 1.13 | shift at midnight weapons | — |
| /guides/controller-support-steam-deck-guide | 164 | 2 | 1.22% | 8.1 | 1.25% | 0.97 | shift at midnight controller support | — |
| /guides/restocking-stuck-guide | 152 | 6 | 3.95% | 4.3 | 1.25% | 3.15 | shift at midnight stuck stocking shelf | — |
| /guides/coop-strategy-guide | 106 | 1 | 0.94% | 6.9 | 1.25% | 0.75 | shift at midnight character customization | — |

