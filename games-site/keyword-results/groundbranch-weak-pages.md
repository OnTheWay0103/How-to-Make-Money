# GROUND BRANCH Wiki（groundbranchwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-23 → 2026-12-20（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/groundbranch-weapons | 1135 | 27 | 2.38% | 6.5 | 1.61% | 1.48 | ground branch weapons | — |
| /guides/groundbranch-settings-controls | 1014 | 21 | 2.07% | 6.3 | 1.61% | 1.29 | ground branch console commands | — |
| /guides/groundbranch-maps | 808 | 42 | 5.20% | 4.5 | 1.61% | 3.24 | ground branch maps | — |
| /guides/groundbranch-multiplayer-coop | 808 | 6 | 0.74% | 6.7 | 1.61% | 0.46 | ground branch multiplayer | 改 title/description |
| /guides/groundbranch-beginner-guide | 747 | 12 | 1.61% | 8.1 | 1.61% | 1.00 | ground branch wiki | — |
| /guides/groundbranch-mods | 551 | 6 | 1.09% | 7.4 | 1.61% | 0.68 | ground branch mods | — |
| /guides/groundbranch-release-faq | 389 | 0 | 0.00% | 8.7 | 1.61% | 0.00 | is ground branch coming to console | 改 title/description |
| / | 275 | 11 | 4.00% | 6.8 | 1.61% | 2.49 | ground branch wiki | — |
| /guides/groundbranch-game-modes | 188 | 2 | 1.06% | 8.5 | 1.61% | 0.66 | — | — |
| /guides | 141 | 3 | 2.13% | 13.9 | — | — | ground branch wiki | 样本不足 |

