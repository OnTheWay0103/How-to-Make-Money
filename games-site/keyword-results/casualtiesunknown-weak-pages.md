# Casualties: Unknown Wiki（casualtiesunknownwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-13 → 2026-12-10（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/multiplayer-and-coop-guide | 9900 | 47 | 0.47% | 7.8 | 0.44% | 1.07 | casualties unknown multiplayer | — |
| /guides/console-commands-and-cheats | 5640 | 25 | 0.44% | 8.3 | 0.44% | 1.00 | casualties unknown commands | — |
| /guides/characters-and-unlock-guide | 5598 | 48 | 0.86% | 7.2 | 0.44% | 1.93 | casualties unknown characters | — |
| /guides/medical-and-injury-guide | 2216 | 6 | 0.27% | 7.7 | 0.44% | 0.61 | casualties unknown medicine | — |
| / | 1876 | 4 | 0.21% | 8.8 | 0.44% | 0.48 | casualties unknown wiki | 改 title/description |
| /guides/beginner-guide | 1720 | 6 | 0.35% | 9.1 | 0.44% | 0.79 | casualties unknown guide | — |
| /guides/layers-and-endings-guide | 673 | 2 | 0.30% | 7.5 | 0.44% | 0.67 | layer 11 casualties unknown | — |
| /tier-list | 603 | 39 | 6.47% | 5.8 | 0.44% | 14.59 | casualties unknown tier list | — |
| /guides/moodles-and-health-panel-guide | 163 | 1 | 0.61% | 4.0 | 0.44% | 1.38 | casualties unknown all status effects | — |

