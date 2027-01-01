# GROUND BRANCH Wiki（groundbranchwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-04 → 2026-12-31（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **主判定表只用 GSC 的 CTR 口径**（批 1）；GA4 sessions / 参与率的联合判定见文末「GA4 落地页参与率」节（2027-01-01 起，批 2）——取不到 GA4 时不显示该节，MUST NOT 假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/groundbranch-weapons | 1390 | 20 | 1.44% | 6.6 | 1.23% | 1.17 | ground branch weapons | — |
| /guides/groundbranch-multiplayer-coop | 1083 | 8 | 0.74% | 6.0 | 1.23% | 0.60 | ground branch ai teammates | — |
| /guides/groundbranch-maps | 905 | 43 | 4.75% | 4.5 | 1.23% | 3.87 | ground branch maps | — |
| /guides/groundbranch-settings-controls | 851 | 14 | 1.65% | 6.0 | 1.23% | 1.34 | ground branch console commands | — |
| /guides/ground-branch-vs-operator | 589 | 6 | 1.02% | 5.4 | 1.23% | 0.83 | ground branch vs operator | — |
| /guides/groundbranch-beginner-guide | 587 | 5 | 0.85% | 7.1 | 1.23% | 0.69 | ground branch walkthrough | — |
| /guides/groundbranch-mods | 542 | 8 | 1.48% | 7.2 | 1.23% | 1.20 | ground branch modding | — |
| /guides/groundbranch-release-faq | 358 | 0 | 0.00% | 7.8 | 1.23% | 0.00 | is ground branch coming to console | 改 title/description |
| / | 341 | 16 | 4.69% | 6.7 | 1.23% | 3.82 | ground branch wiki | — |
| /guides/groundbranch-game-modes | 198 | 2 | 1.01% | 8.3 | 1.23% | 0.82 | — | — |
| /guides | 125 | 0 | 0.00% | 12.4 | — | — | ground branch wiki | 样本不足 |

## GA4 落地页参与率（§4.2 批 2：词页不匹配，2027-01-01 加）

- 口径：GSC 弱页行 join GA4 topPages（pagePath，近 30 天）；sessions ≥ 20 且 engagementRate 比本站参与率中位数（30.6%）低 10 个百分点以上 → 判「词页不匹配」。
- 动作三选一：改首段直答 / 拆页（词跨两个意图）/ 补内容（词比页深）。sessions < 20 不服判定（样本不足）。
- 只 join 得到 GA4 topPages 里出现的页（每站 top 10 PV 页），不在 top 10 的弱页不显示。

| 落地页 | GSC CTR | GA4 sessions | GA4 参与率 | 差值 vs 中位数 | 判定 |
|---|---|---:|---:|---:|---|
| /guides/groundbranch-weapons | 1.44% | 36 | 30.56% | 0.0pt | — |
| /guides/groundbranch-multiplayer-coop | 0.74% | 9 | 55.56% | 25.0pt | 样本不足 |
| /guides/groundbranch-maps | 4.75% | 44 | 47.73% | 17.2pt | — |
| /guides/groundbranch-settings-controls | 1.65% | 25 | 24.00% | -6.6pt | — |
| /guides/ground-branch-vs-operator | 1.02% | 9 | 44.44% | 13.9pt | 样本不足 |
| /guides/groundbranch-beginner-guide | 0.85% | 21 | 19.05% | -11.5pt | 词页不匹配：改首段直答 / 补内容 |
| /guides/groundbranch-mods | 1.48% | 13 | 46.15% | 15.6pt | 样本不足 |
| / | 4.69% | 23 | 39.13% | 8.6pt | — |
| /guides/groundbranch-game-modes | 1.01% | 6 | 50.00% | 19.4pt | 样本不足 |
| /guides | 0.00% | 4 | 25.00% | -5.6pt | 样本不足 |

