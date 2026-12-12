# GROUND BRANCH Wiki（groundbranchwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-14 → 2026-12-11（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/groundbranch-settings-controls | 1086 | 23 | 2.12% | 6.6 | 1.80% | 1.18 | ground branch console commands | — |
| /guides/groundbranch-weapons | 1021 | 29 | 2.84% | 6.1 | 1.80% | 1.58 | ground branch weapons | — |
| /guides/groundbranch-beginner-guide | 777 | 14 | 1.80% | 8.7 | 1.80% | 1.00 | ground branch wiki | — |
| /guides/groundbranch-multiplayer-coop | 770 | 3 | 0.39% | 7.3 | 1.80% | 0.22 | ground branch multiplayer | 改 title/description |
| /guides/groundbranch-maps | 671 | 31 | 4.62% | 4.7 | 1.80% | 2.56 | ground branch maps | — |
| /guides/groundbranch-mods | 440 | 3 | 0.68% | 8.1 | 1.80% | 0.38 | ground branch mods | 改 title/description |
| /guides/groundbranch-game-modes | 342 | 4 | 1.17% | 7.2 | 1.80% | 0.65 | ground branch operations missions | — |
| /guides/groundbranch-release-faq | 317 | 0 | 0.00% | 9.1 | 1.80% | 0.00 | is ground branch coming to console | 改 title/description |
| / | 188 | 5 | 2.66% | 7.2 | 1.80% | 1.48 | ground branch wiki | — |
| /guides | 126 | 3 | 2.38% | 13.0 | — | — | ground branch wiki | 样本不足 |

