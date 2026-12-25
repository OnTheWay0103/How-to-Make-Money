# GROUND BRANCH Wiki（groundbranchwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-27 → 2026-12-24（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/groundbranch-weapons | 1203 | 27 | 2.24% | 6.6 | 1.36% | 1.65 | ground branch weapons | — |
| /guides/groundbranch-settings-controls | 982 | 17 | 1.73% | 6.1 | 1.36% | 1.27 | ground branch console commands | — |
| /guides/groundbranch-maps | 887 | 47 | 5.30% | 4.5 | 1.36% | 3.88 | ground branch maps | — |
| /guides/groundbranch-multiplayer-coop | 870 | 6 | 0.69% | 6.4 | 1.36% | 0.51 | ground branch multiplayer | — |
| /guides/groundbranch-beginner-guide | 733 | 10 | 1.36% | 7.7 | 1.36% | 1.00 | ground branch wiki | — |
| /guides/groundbranch-mods | 601 | 6 | 1.00% | 6.9 | 1.36% | 0.73 | ground branch mods | — |
| /guides/groundbranch-release-faq | 406 | 0 | 0.00% | 8.6 | 1.36% | 0.00 | is ground branch coming to console | 改 title/description |
| / | 312 | 12 | 3.85% | 6.7 | 1.36% | 2.82 | ground branch wiki | — |
| /guides/groundbranch-game-modes | 200 | 2 | 1.00% | 8.7 | 1.36% | 0.73 | — | — |
| /guides | 129 | 3 | 2.33% | 13.1 | — | — | ground branch wiki | 样本不足 |

