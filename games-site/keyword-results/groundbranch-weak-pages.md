# GROUND BRANCH Wiki（groundbranchwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-01 → 2026-12-28（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/groundbranch-weapons | 1307 | 20 | 1.53% | 6.9 | 1.11% | 1.38 | ground branch weapons | — |
| /guides/groundbranch-multiplayer-coop | 1011 | 5 | 0.49% | 6.2 | 1.11% | 0.45 | ground branch multiplayer | 改 title/description |
| /guides/groundbranch-maps | 927 | 44 | 4.75% | 4.5 | 1.11% | 4.29 | ground branch maps | — |
| /guides/groundbranch-settings-controls | 874 | 16 | 1.83% | 6.1 | 1.11% | 1.65 | ground branch console commands | — |
| /guides/groundbranch-beginner-guide | 650 | 4 | 0.62% | 7.5 | 1.11% | 0.56 | ground branch walkthrough | — |
| /guides/groundbranch-mods | 540 | 7 | 1.30% | 7.0 | 1.11% | 1.17 | ground branch mods | — |
| /guides/groundbranch-release-faq | 405 | 0 | 0.00% | 8.3 | 1.11% | 0.00 | is ground branch coming to console | 改 title/description |
| / | 358 | 14 | 3.91% | 6.7 | 1.11% | 3.53 | ground branch wiki | — |
| /guides/ground-branch-vs-operator | 352 | 3 | 0.85% | 5.3 | 1.11% | 0.77 | ground branch vs operator | — |
| /guides/groundbranch-game-modes | 218 | 2 | 0.92% | 8.3 | 1.11% | 0.83 | — | — |
| /guides | 119 | 2 | 1.68% | 13.2 | — | — | ground branch wiki | 样本不足 |

