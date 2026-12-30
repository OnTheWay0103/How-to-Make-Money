# GROUND BRANCH Wiki（groundbranchwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-02 → 2026-12-29（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/groundbranch-weapons | 1332 | 21 | 1.58% | 6.7 | 1.17% | 1.35 | ground branch weapons | — |
| /guides/groundbranch-multiplayer-coop | 1056 | 6 | 0.57% | 6.1 | 1.17% | 0.49 | ground branch multiplayer | 改 title/description |
| /guides/groundbranch-maps | 956 | 43 | 4.50% | 4.5 | 1.17% | 3.85 | ground branch maps | — |
| /guides/groundbranch-settings-controls | 873 | 16 | 1.83% | 6.2 | 1.17% | 1.57 | ground branch console commands | — |
| /guides/groundbranch-beginner-guide | 649 | 4 | 0.62% | 7.5 | 1.17% | 0.53 | ground branch walkthrough | — |
| /guides/groundbranch-mods | 557 | 8 | 1.44% | 7.1 | 1.17% | 1.23 | ground branch mods | — |
| /guides/ground-branch-vs-operator | 443 | 4 | 0.90% | 5.3 | 1.17% | 0.77 | ground branch vs operator | — |
| /guides/groundbranch-release-faq | 407 | 0 | 0.00% | 8.2 | 1.17% | 0.00 | is ground branch coming to console | 改 title/description |
| / | 364 | 15 | 4.12% | 6.5 | 1.17% | 3.52 | ground branch wiki | — |
| /guides/groundbranch-game-modes | 214 | 1 | 0.47% | 8.3 | 1.17% | 0.40 | — | 改 title/description |
| /guides | 120 | 2 | 1.67% | 12.7 | — | — | ground branch wiki | 样本不足 |

