# ZED ZONE Wiki（zedzonewiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-04 → 2026-12-31（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **主判定表只用 GSC 的 CTR 口径**（批 1）；GA4 sessions / 参与率的联合判定见文末「GA4 落地页参与率」节（2027-01-01 起，批 2）——取不到 GA4 时不显示该节，MUST NOT 假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/zed-zone-base-building | 2944 | 67 | 2.28% | 5.3 | 2.28% | 1.00 | zed zone base building | — |
| /guides/zed-zone-best-build | 2132 | 52 | 2.44% | 7.0 | 2.28% | 1.07 | zed zone best weapon | — |
| /guides/zed-zone-beginner-guide | 1743 | 22 | 1.26% | 6.4 | 2.28% | 0.55 | zed zone tips and tricks | — |
| / | 936 | 23 | 2.46% | 9.1 | 2.28% | 1.08 | zed zone wiki | — |
| /guides/zed-zone-multiplayer | 722 | 10 | 1.39% | 6.2 | 2.28% | 0.61 | zed zone dedicated server | — |

## GA4 落地页参与率（§4.2 批 2：词页不匹配，2027-01-01 加）

- 口径：GSC 弱页行 join GA4 topPages（pagePath，近 30 天）；sessions ≥ 20 且 engagementRate 比本站参与率中位数（29.8%）低 10 个百分点以上 → 判「词页不匹配」。
- 动作三选一：改首段直答 / 拆页（词跨两个意图）/ 补内容（词比页深）。sessions < 20 不服判定（样本不足）。
- 只 join 得到 GA4 topPages 里出现的页（每站 top 10 PV 页），不在 top 10 的弱页不显示。

| 落地页 | GSC CTR | GA4 sessions | GA4 参与率 | 差值 vs 中位数 | 判定 |
|---|---|---:|---:|---:|---|
| /guides/zed-zone-base-building | 2.28% | 96 | 32.29% | 2.5pt | — |
| /guides/zed-zone-best-build | 2.44% | 53 | 50.94% | 21.2pt | — |
| /guides/zed-zone-beginner-guide | 1.26% | 22 | 27.27% | -2.5pt | — |
| / | 2.46% | 49 | 20.41% | -9.4pt | — |
| /guides/zed-zone-multiplayer | 1.39% | 16 | 43.75% | 14.0pt | 样本不足 |

