# Deep Rock Galactic: Rogue Core Wiki（deeprockgalacticroguecorewiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-03 → 2026-12-30（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **主判定表只用 GSC 的 CTR 口径**（批 1）；GA4 sessions / 参与率的联合判定见文末「GA4 落地页参与率」节（2027-01-01 起，批 2）——取不到 GA4 时不显示该节，MUST NOT 假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/slicer-build-guide | 522 | 7 | 1.34% | 7.3 | 1.13% | 1.19 | rogue core slicer | — |
| /guides/co-op-multiplayer-guide | 452 | 2 | 0.44% | 7.8 | 1.13% | 0.39 | is rogue core cross platform | 改 title/description |
| /guides/gatekeeper-boss-guide | 329 | 3 | 0.91% | 7.8 | 1.13% | 0.81 | balgorath gatekeeper | — |
| /guides/guardian-build-guide | 280 | 7 | 2.50% | 8.7 | 1.13% | 2.22 | drg rogue core guardian build | — |

## GA4 落地页参与率（§4.2 批 2：词页不匹配，2027-01-01 加）

- 口径：GSC 弱页行 join GA4 topPages（pagePath，近 30 天）；sessions ≥ 20 且 engagementRate 比本站参与率中位数（—）低 10 个百分点以上 → 判「词页不匹配」。
- 动作三选一：改首段直答 / 拆页（词跨两个意图）/ 补内容（词比页深）。sessions < 20 不服判定（样本不足）。
- 只 join 得到 GA4 topPages 里出现的页（每站 top 10 PV 页），不在 top 10 的弱页不显示。

| 落地页 | GSC CTR | GA4 sessions | GA4 参与率 | 差值 vs 中位数 | 判定 |
|---|---|---:|---:|---:|---|
| /guides/slicer-build-guide | 1.34% | 10 | 40.00% | — | 样本不足 |
| /guides/co-op-multiplayer-guide | 0.44% | 3 | 33.33% | — | 样本不足 |
| /guides/gatekeeper-boss-guide | 0.91% | 2 | 50.00% | — | 样本不足 |
| /guides/guardian-build-guide | 2.50% | 15 | 20.00% | — | 样本不足 |

