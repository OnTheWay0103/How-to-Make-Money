# GROUND BRANCH Wiki（groundbranchwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-26 → 2026-12-23（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/groundbranch-weapons | 1174 | 27 | 2.30% | 6.6 | 1.52% | 1.51 | ground branch weapons | — |
| /guides/groundbranch-settings-controls | 1011 | 21 | 2.08% | 6.2 | 1.52% | 1.36 | ground branch console commands | — |
| /guides/groundbranch-multiplayer-coop | 855 | 6 | 0.70% | 6.5 | 1.52% | 0.46 | ground branch multiplayer | 改 title/description |
| /guides/groundbranch-maps | 835 | 44 | 5.27% | 4.5 | 1.52% | 3.46 | ground branch maps | — |
| /guides/groundbranch-beginner-guide | 722 | 11 | 1.52% | 7.9 | 1.52% | 1.00 | ground branch wiki | — |
| /guides/groundbranch-mods | 585 | 5 | 0.85% | 7.0 | 1.52% | 0.56 | ground branch mods | — |
| /guides/groundbranch-release-faq | 407 | 0 | 0.00% | 8.6 | 1.52% | 0.00 | is ground branch coming to console | 改 title/description |
| / | 299 | 12 | 4.01% | 6.8 | 1.52% | 2.63 | ground branch wiki | — |
| /guides/groundbranch-game-modes | 196 | 2 | 1.02% | 8.6 | 1.52% | 0.67 | — | — |
| /guides | 131 | 3 | 2.29% | 13.0 | — | — | ground branch wiki | 样本不足 |

