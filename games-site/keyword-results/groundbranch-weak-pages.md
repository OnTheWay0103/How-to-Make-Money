# GROUND BRANCH Wiki（groundbranchwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-01 → 2026-12-28（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/groundbranch-weapons | 1254 | 18 | 1.44% | 7.0 | 1.01% | 1.43 | ground branch weapons | — |
| /guides/groundbranch-multiplayer-coop | 950 | 5 | 0.53% | 6.3 | 1.01% | 0.52 | ground branch multiplayer | — |
| /guides/groundbranch-maps | 908 | 45 | 4.96% | 4.5 | 1.01% | 4.93 | ground branch maps | — |
| /guides/groundbranch-settings-controls | 877 | 15 | 1.71% | 6.2 | 1.01% | 1.70 | ground branch console commands | — |
| /guides/groundbranch-beginner-guide | 641 | 5 | 0.78% | 7.7 | 1.01% | 0.78 | ground branch walkthrough | — |
| /guides/groundbranch-mods | 549 | 6 | 1.09% | 7.0 | 1.01% | 1.09 | ground branch mods | — |
| /guides/groundbranch-release-faq | 400 | 0 | 0.00% | 8.3 | 1.01% | 0.00 | is ground branch coming to console | 改 title/description |
| / | 353 | 13 | 3.68% | 6.9 | 1.01% | 3.66 | ground branch wiki | — |
| /guides/ground-branch-vs-operator | 269 | 2 | 0.74% | 5.2 | 1.01% | 0.74 | ground branch vs operator | — |
| /guides/groundbranch-game-modes | 218 | 2 | 0.92% | 8.6 | 1.01% | 0.91 | — | — |
| /guides | 118 | 2 | 1.69% | 13.3 | — | — | ground branch wiki | 样本不足 |

