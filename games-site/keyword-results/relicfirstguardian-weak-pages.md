# The Relic: First Guardian Wiki（relicfirstguardianwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-16 → 2026-12-13（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides | 1922 | 48 | 2.50% | 7.4 | 2.94% | 0.85 | the relic: first guardian + dlc | — |
| /guides/builds-guide | 498 | 15 | 3.01% | 8.6 | 2.94% | 1.02 | the relic first guardian character creation | — |
| / | 496 | 11 | 2.22% | 13.2 | 2.22% | 1.00 | the relic first guardian | — |
| /guides/controls-settings-guide | 438 | 8 | 1.83% | 7.3 | 2.94% | 0.62 | the relic first guardian system requirements | — |
| /guides/walkthrough | 430 | 17 | 3.95% | 13.0 | 2.22% | 1.78 | the relic first guardian walkthrough | — |
| /guides/weapons-guide | 322 | 16 | 4.97% | 7.1 | 2.94% | 1.69 | the relic first guardian weapons | — |
| /guides/all-bosses-list | 286 | 21 | 7.34% | 5.2 | 2.94% | 2.49 | the relic first guardian bosses | — |
| /guides/secret-areas | 164 | 4 | 2.44% | 18.7 | 2.22% | 1.10 | the relic first guardian journal locations | — |
| /guides/difficulty-guide | 139 | 4 | 2.88% | 7.2 | 2.94% | 0.98 | the relic first guardian mods | — |
| /tier-list | 137 | 6 | 4.38% | 8.0 | 2.94% | 1.49 | the relic first guardian wiki | — |
| /guides/resource-loot-guide | 137 | 0 | 0.00% | 16.6 | 2.22% | 0.00 | farm gold | 改 title/description |
| /guides/artifacts-guide | 135 | 0 | 0.00% | 25.5 | — | — | gear relics | 样本不足 |
| /guides/combat-guide | 125 | 3 | 2.40% | 9.3 | 2.94% | 0.81 | how to start relic guardian | — |
| /guides/editions-preorder-guide | 111 | 0 | 0.00% | 14.8 | 2.22% | 0.00 | the relic: first guardian + dlc | 改 title/description |

