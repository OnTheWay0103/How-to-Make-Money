# GROUND BRANCH Wiki（groundbranchwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-17 → 2026-12-14（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/groundbranch-settings-controls | 1110 | 23 | 2.07% | 6.5 | 1.53% | 1.35 | ground branch console commands | — |
| /guides/groundbranch-weapons | 1071 | 30 | 2.80% | 6.1 | 1.53% | 1.83 | ground branch weapons | — |
| /guides/groundbranch-multiplayer-coop | 798 | 4 | 0.50% | 7.2 | 1.53% | 0.33 | ground branch multiplayer | 改 title/description |
| /guides/groundbranch-beginner-guide | 782 | 12 | 1.53% | 8.6 | 1.53% | 1.00 | ground branch wiki | — |
| /guides/groundbranch-maps | 722 | 37 | 5.12% | 4.8 | 1.53% | 3.34 | ground branch maps | — |
| /guides/groundbranch-mods | 507 | 5 | 0.99% | 7.9 | 1.53% | 0.64 | ground branch mods | — |
| /guides/groundbranch-release-faq | 357 | 0 | 0.00% | 8.9 | 1.53% | 0.00 | is ground branch coming to console | 改 title/description |
| / | 212 | 6 | 2.83% | 7.3 | 1.53% | 1.84 | ground branch wiki | — |
| /guides/groundbranch-game-modes | 182 | 2 | 1.10% | 7.8 | 1.53% | 0.72 | ground branch onyx flame intel locations | — |
| /guides | 146 | 3 | 2.05% | 13.6 | — | — | ground branch wiki | 样本不足 |

