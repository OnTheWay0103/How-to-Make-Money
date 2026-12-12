# GROUND BRANCH Wiki（groundbranchwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-14 → 2026-12-11（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/groundbranch-settings-controls | 1109 | 24 | 2.16% | 6.6 | 1.88% | 1.15 | ground branch console commands | — |
| /guides/groundbranch-weapons | 1047 | 28 | 2.67% | 6.0 | 1.88% | 1.42 | ground branch weapons | — |
| /guides/groundbranch-beginner-guide | 798 | 15 | 1.88% | 8.6 | 1.88% | 1.00 | ground branch wiki | — |
| /guides/groundbranch-multiplayer-coop | 783 | 3 | 0.38% | 7.3 | 1.88% | 0.20 | ground branch multiplayer | 改 title/description |
| /guides/groundbranch-maps | 693 | 32 | 4.62% | 4.8 | 1.88% | 2.46 | ground branch maps | — |
| /guides/groundbranch-mods | 452 | 4 | 0.88% | 8.1 | 1.88% | 0.47 | ground branch mods | 改 title/description |
| /guides/groundbranch-game-modes | 342 | 4 | 1.17% | 7.4 | 1.88% | 0.62 | ground branch operations missions | — |
| /guides/groundbranch-release-faq | 321 | 0 | 0.00% | 9.0 | 1.88% | 0.00 | is ground branch coming to console | 改 title/description |
| / | 196 | 6 | 3.06% | 7.2 | 1.88% | 1.63 | ground branch wiki | — |
| /guides | 132 | 3 | 2.27% | 13.7 | — | — | ground branch wiki | 样本不足 |

