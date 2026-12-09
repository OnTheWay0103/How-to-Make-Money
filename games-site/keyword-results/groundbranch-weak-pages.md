# GROUND BRANCH Wiki（groundbranchwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-11 → 2026-12-08（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/groundbranch-settings-controls | 991 | 20 | 2.02% | 6.6 | 1.93% | 1.05 | ground branch console commands | — |
| /guides/groundbranch-weapons | 825 | 26 | 3.15% | 5.4 | 1.93% | 1.63 | ground branch weapons | — |
| /guides/groundbranch-beginner-guide | 725 | 14 | 1.93% | 8.6 | 1.93% | 1.00 | ground branch wiki | — |
| /guides/groundbranch-multiplayer-coop | 710 | 3 | 0.42% | 7.1 | 1.93% | 0.22 | ground branch multiplayer | 改 title/description |
| /guides/groundbranch-maps | 599 | 26 | 4.34% | 4.7 | 1.93% | 2.25 | ground branch maps | — |
| /guides/groundbranch-mods | 377 | 3 | 0.80% | 8.1 | 1.93% | 0.41 | ground branch mods | 改 title/description |
| /guides/groundbranch-game-modes | 312 | 3 | 0.96% | 6.5 | 1.93% | 0.50 | ground branch operations missions | 改 title/description |
| /guides/groundbranch-release-faq | 277 | 0 | 0.00% | 9.0 | 1.93% | 0.00 | is ground branch coming to console | 改 title/description |
| / | 171 | 5 | 2.92% | 6.9 | 1.93% | 1.51 | ground branch wiki | — |
| /guides | 114 | 3 | 2.63% | 11.3 | — | — | ground branch wiki | 样本不足 |

