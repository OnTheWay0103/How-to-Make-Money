# GROUND BRANCH Wiki（groundbranchwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-10 → 2026-12-07（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/groundbranch-settings-controls | 893 | 19 | 2.13% | 6.6 | 1.96% | 1.09 | ground branch console commands | — |
| /guides/groundbranch-weapons | 733 | 26 | 3.55% | 5.2 | 1.96% | 1.81 | ground branch weapons | — |
| /guides/groundbranch-beginner-guide | 663 | 13 | 1.96% | 8.7 | 1.96% | 1.00 | ground branch wiki | — |
| /guides/groundbranch-multiplayer-coop | 634 | 2 | 0.32% | 7.3 | 1.96% | 0.16 | is ground branch multiplayer | 改 title/description |
| /guides/groundbranch-maps | 524 | 24 | 4.58% | 4.8 | 1.96% | 2.34 | ground branch maps | — |
| /guides/groundbranch-mods | 330 | 3 | 0.91% | 8.3 | 1.96% | 0.46 | ground branch mods | 改 title/description |
| /guides/groundbranch-game-modes | 287 | 3 | 1.05% | 6.5 | 1.96% | 0.53 | ground branch operations missions | — |
| /guides/groundbranch-release-faq | 246 | 0 | 0.00% | 9.0 | 1.96% | 0.00 | is ground branch coming to console | 改 title/description |
| / | 143 | 3 | 2.10% | 6.9 | 1.96% | 1.07 | ground branch wiki | — |

