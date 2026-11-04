# Go-Go Town! Wiki（gotownwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-10-06 → 2026-11-02（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/coop-multiplayer-guide | 2742 | 33 | 1.20% | 4.5 | 1.64% | 0.73 | go go town cross platform | — |
| /guides/automation-guide | 2512 | 50 | 1.99% | 5.1 | 1.64% | 1.21 | go go town courier | — |
| /guides/beginner-guide | 2500 | 29 | 1.16% | 6.7 | 1.64% | 0.71 | go go town | — |
| /guides/best-layout-guide | 1712 | 139 | 8.12% | 5.0 | 1.64% | 4.95 | go go town layout ideas | — |
| /guides/building-unlock-guide | 889 | 15 | 1.69% | 6.5 | 1.64% | 1.03 | ego tech app go go town | — |
| / | 859 | 14 | 1.63% | 7.0 | 1.64% | 0.99 | go go town | — |
| /guides/crafting-production-guide | 356 | 4 | 1.12% | 5.6 | 1.64% | 0.69 | refined mana go go town | — |
| /guides/faq-guide | 339 | 6 | 1.77% | 6.9 | 1.64% | 1.08 | go go town xbox release date | — |
| /guides/one-point-zero-update-guide | 122 | 2 | 1.64% | 6.0 | 1.64% | 1.00 | go go town roadmap | — |

