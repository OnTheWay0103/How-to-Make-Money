# GROUND BRANCH Wiki（groundbranchwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-04 → 2026-12-31（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **主判定表只用 GSC 的 CTR 口径**（批 1）；GA4 sessions / 参与率的联合判定见文末「GA4 落地页参与率」节（2027-01-01 起，批 2）——取不到 GA4 时不显示该节，MUST NOT 假装做过。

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

## GA4 落地页参与率（§4.2 批 2：词页不匹配，2027-01-01 加）

- 口径：GSC 弱页行 join GA4 topPages（pagePath，近 30 天）；sessions ≥ 20 且 engagementRate 比本站参与率中位数（30.6%）低 10 个百分点以上 → 判「词页不匹配」。
- 动作三选一：改首段直答 / 拆页（词跨两个意图）/ 补内容（词比页深）。sessions < 20 不服判定（样本不足）。
- 只 join 得到 GA4 topPages 里出现的页（每站 top 10 PV 页），不在 top 10 的弱页不显示。

| 落地页 | GSC CTR | GA4 sessions | GA4 参与率 | 差值 vs 中位数 | 判定 |
|---|---|---:|---:|---:|---|
| /guides/groundbranch-weapons | 1.58% | 36 | 30.56% | 0.0pt | — |
| /guides/groundbranch-multiplayer-coop | 0.57% | 9 | 55.56% | 25.0pt | 样本不足 |
| /guides/groundbranch-maps | 4.50% | 44 | 47.73% | 17.2pt | — |
| /guides/groundbranch-settings-controls | 1.83% | 25 | 24.00% | -6.6pt | — |
| /guides/groundbranch-beginner-guide | 0.62% | 21 | 19.05% | -11.5pt | 词页不匹配：改首段直答 / 补内容 |
| /guides/groundbranch-mods | 1.44% | 13 | 46.15% | 15.6pt | 样本不足 |
| /guides/ground-branch-vs-operator | 0.90% | 9 | 44.44% | 13.9pt | 样本不足 |
| / | 4.12% | 23 | 39.13% | 8.6pt | — |
| /guides/groundbranch-game-modes | 0.47% | 6 | 50.00% | 19.4pt | 样本不足 |
| /guides | 1.67% | 4 | 25.00% | -5.6pt | 样本不足 |

