# Expeditions: Samurai Wiki（expeditionssamuraiwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-11-26 → 2026-12-23（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **批 1 只用 GSC 的 CTR 口径**：§4.2 里 GA4 sessions / 参与率的联合判定留到批 2，本报告没有做，也不假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/best-builds-guide | 758 | 44 | 5.80% | 6.5 | 3.77% | 1.54 | bows | — |
| /guides/romance-guide | 632 | 54 | 8.54% | 5.3 | 3.77% | 2.26 | expeditions samurai romance | — |
| /guides/classes-guide | 628 | 27 | 4.30% | 7.3 | 3.77% | 1.14 | expeditions rome classes | — |
| / | 521 | 22 | 4.22% | 9.4 | 3.77% | 1.12 | expeditions samurai | — |
| /guides | 352 | 10 | 2.84% | 8.3 | 3.77% | 0.75 | expeditions samurai wiki | — |
| /guides/walkthrough-act-one | 212 | 8 | 3.77% | 4.2 | 3.77% | 1.00 | does this matter | — |
| /tier-list | 178 | 12 | 6.74% | 9.3 | 3.77% | 1.79 | expeditions samurai companions | — |
| /guides/beginner-guide | 169 | 5 | 2.96% | 8.9 | 3.77% | 0.78 | opening story | — |
| /guides/mistakes-to-avoid-guide | 167 | 3 | 1.80% | 7.3 | 3.77% | 0.48 | expeditions samurai classes | 改 title/description |
| /guides/stealth-guide | 160 | 2 | 1.25% | 6.3 | 3.77% | 0.33 | how to sneak expedition | 改 title/description |
| /guides/coop-multiplayer-guide | 154 | 3 | 1.95% | 9.4 | 3.77% | 0.52 | what is cooperative samurai | — |

