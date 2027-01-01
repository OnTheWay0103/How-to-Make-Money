# Mistfall Hunter Wiki（mistfallhunterwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-04 → 2026-12-31（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **主判定表只用 GSC 的 CTR 口径**（批 1）；GA4 sessions / 参与率的联合判定见文末「GA4 落地页参与率」节（2027-01-01 起，批 2）——取不到 GA4 时不显示该节，MUST NOT 假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/team-composition-guide | 282 | 0 | 0.00% | 11.1 | — | — | mistfall hunter duos | 样本不足 |
| /guides/economy-guide | 205 | 0 | 0.00% | 28.4 | 0.00% | — | mistfall hunter gold | — |
| /guides/tier-list-guide | 195 | 0 | 0.00% | 35.7 | 0.00% | — | mistfall hunter best class | — |
| /guides/shadowstrix-build-guide | 169 | 0 | 0.00% | 31.1 | 0.00% | — | mistfall hunter shadowstrix build | — |
| /guides/sorcerer-build-guide | 161 | 1 | 0.62% | 31.8 | 0.00% | — | mistfall hunter best sorcerer build | — |
| /guides/weapons-guide | 160 | 0 | 0.00% | 28.4 | 0.00% | — | mistfall hunter best weapons | — |
| /guides/multiplayer-guide | 152 | 0 | 0.00% | 16.0 | — | — | mistfall hunter coop | 样本不足 |
| /guides/blackarrow-build-guide | 141 | 0 | 0.00% | 40.6 | 0.00% | — | best blackarrow build mistfall hunter | — |
| /guides/seer-guide | 130 | 1 | 0.77% | 29.8 | 0.00% | — | — | — |

## GA4 落地页参与率（§4.2 批 2：词页不匹配，2027-01-01 加）

- 口径：GSC 弱页行 join GA4 topPages（pagePath，近 30 天）；sessions ≥ 20 且 engagementRate 比本站参与率中位数（24.0%）低 10 个百分点以上 → 判「词页不匹配」。
- 动作三选一：改首段直答 / 拆页（词跨两个意图）/ 补内容（词比页深）。sessions < 20 不服判定（样本不足）。
- 只 join 得到 GA4 topPages 里出现的页（每站 top 10 PV 页），不在 top 10 的弱页不显示。

| 落地页 | GSC CTR | GA4 sessions | GA4 参与率 | 差值 vs 中位数 | 判定 |
|---|---|---:|---:|---:|---|
| /guides/team-composition-guide | 0.00% | 11 | 9.09% | -14.9pt | 样本不足 |
| /guides/economy-guide | 0.00% | 13 | 0.00% | -24.0pt | 样本不足 |
| /guides/sorcerer-build-guide | 0.62% | 3 | 100.00% | 76.0pt | 样本不足 |
| /guides/weapons-guide | 0.00% | 6 | 16.67% | -7.3pt | 样本不足 |
| /guides/multiplayer-guide | 0.00% | 16 | 0.00% | -24.0pt | 样本不足 |
| /guides/seer-guide | 0.77% | 12 | 0.00% | -24.0pt | 样本不足 |

