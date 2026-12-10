# GROUND BRANCH Wiki（groundbranchwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-12 → 2026-12-09（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/groundbranch-settings-controls | 1033 | 21 | 2.03% | 6.5 | 1.89% | 1.08 | ground branch console commands | — |
| /guides/groundbranch-weapons | 868 | 26 | 3.00% | 5.5 | 1.89% | 1.59 | ground branch weapons | — |
| /guides/groundbranch-beginner-guide | 742 | 14 | 1.89% | 8.7 | 1.89% | 1.00 | ground branch wiki | — |
| /guides/groundbranch-multiplayer-coop | 736 | 3 | 0.41% | 7.3 | 1.89% | 0.22 | ground branch multiplayer | 改 title/description |
| /guides/groundbranch-maps | 624 | 29 | 4.65% | 4.7 | 1.89% | 2.46 | ground branch maps | — |
| /guides/groundbranch-mods | 417 | 3 | 0.72% | 8.1 | 1.89% | 0.38 | ground branch mods | 改 title/description |
| /guides/groundbranch-game-modes | 325 | 3 | 0.92% | 6.8 | 1.89% | 0.49 | ground branch operations missions | 改 title/description |
| /guides/groundbranch-release-faq | 290 | 0 | 0.00% | 9.0 | 1.89% | 0.00 | is ground branch coming to console | 改 title/description |
| / | 177 | 5 | 2.82% | 6.9 | 1.89% | 1.50 | ground branch wiki | — |
| /guides | 116 | 3 | 2.59% | 11.3 | — | — | ground branch wiki | 样本不足 |

