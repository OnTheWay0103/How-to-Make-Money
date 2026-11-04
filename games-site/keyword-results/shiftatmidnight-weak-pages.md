# Shift At Midnight Wiki（shiftatmidnightwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-10-06 → 2026-11-02（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/story-walkthrough | 15627 | 327 | 2.09% | 5.3 | 1.07% | 1.96 | shift at midnight night 11 | — |
| /guides/enemy-bestiary | 8247 | 94 | 1.14% | 5.7 | 1.07% | 1.07 | shift at midnight bear | — |
| /guides/norbert-the-gnome-guide | 3285 | 22 | 0.67% | 6.2 | 1.07% | 0.63 | norbert shift at midnight | — |
| /guides/endings-explained-guide | 2756 | 31 | 1.12% | 5.9 | 1.07% | 1.06 | the dentist shift at midnight | — |
| /guides/money-guide | 2213 | 46 | 2.08% | 6.1 | 1.07% | 1.95 | shift at midnight money | — |
| /guides/endings-guide | 1697 | 10 | 0.59% | 5.8 | 1.07% | 0.55 | night shift endings | — |
| /guides/beginner-guide | 1605 | 9 | 0.56% | 6.7 | 1.07% | 0.53 | shift at midnight controls | — |
| / | 1578 | 20 | 1.27% | 6.9 | 1.07% | 1.19 | shift at midnight wiki | — |
| /guides/dentist-guide | 995 | 12 | 1.21% | 4.9 | 1.07% | 1.13 | the dentist shift at midnight | — |
| /guides/doppelganger-guide | 696 | 7 | 1.01% | 6.6 | 1.07% | 0.94 | shift at midnight imposters | — |
| /guides/speedrun-guide | 594 | 10 | 1.68% | 7.7 | 1.07% | 1.58 | shift at midnight speedrun | — |
| /guides/faq-content | 334 | 0 | 0.00% | 7.3 | 1.07% | 0.00 | shift at midnight | 改 title/description |
| /guides/multiplayer-faq-guide | 232 | 1 | 0.43% | 7.4 | 1.07% | 0.40 | . | 改 title/description |
| /guides/entity-survival-guide | 203 | 1 | 0.49% | 6.2 | 1.07% | 0.46 | shift at midnight the entity | 改 title/description |
| /tier-list | 149 | 7 | 4.70% | 5.1 | 1.07% | 4.41 | shift at midnight weapons | — |
| /guides/coop-strategy-guide | 108 | 1 | 0.93% | 6.2 | 1.07% | 0.87 | shift at midnight character customization | — |

