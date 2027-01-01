# Moonlight Peaks Wiki（moonlightpeakswiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-04 → 2026-12-31（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **主判定表只用 GSC 的 CTR 口径**（批 1）；GA4 sessions / 参与率的联合判定见文末「GA4 落地页参与率」节（2027-01-01 起，批 2）——取不到 GA4 时不显示该节，MUST NOT 假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/money-guide | 8716 | 103 | 1.18% | 6.1 | 0.49% | 2.41 | moonlight peaks money making | — |
| /guides/romance-guide | 6988 | 38 | 0.54% | 8.4 | 0.49% | 1.11 | can you date multiple people in moonlight peaks | — |
| /guides/gift-guide | 6279 | 63 | 1.00% | 8.2 | 0.49% | 2.05 | pumpkin head moonlight peaks gifts | — |
| /guides/potions-guide | 4213 | 6 | 0.14% | 7.7 | 0.49% | 0.29 | moonlight peaks sunscreen | 改 title/description |
| /guides/fishing-guide | 2090 | 7 | 0.33% | 8.5 | 0.49% | 0.68 | moonlight peaks fish | — |
| /guides/beginner-guide | 1862 | 9 | 0.48% | 11.5 | 0.48% | 1.00 | moonlight peaks beginner tips | — |
| /guides/advanced-guide | 762 | 1 | 0.13% | 14.2 | 0.48% | 0.27 | moonlight peaks wiki | 改 title/description |
| / | 715 | 5 | 0.70% | 12.7 | 0.48% | 1.45 | moonlight peaks wiki | — |
| /guides | 506 | 4 | 0.79% | 18.4 | 0.48% | 1.64 | moonlight peaks guide | — |
| /tier-list | 287 | 0 | 0.00% | 13.0 | 0.48% | 0.00 | moonfruit seeds moonlight peaks | 改 title/description |
| /guides/mining-guide | 204 | 1 | 0.49% | 7.8 | 0.49% | 1.00 | how to mine moonlight | — |
| /guides/cooking-recipes-guide | 172 | 0 | 0.00% | 6.7 | 0.49% | 0.00 | gazpacho moonlight peaks | 改 title/description |

## 移动端 CTR 差距（mobile vs desktop，GSC device 维度）

- 口径：mobile 曝光 ≥ 200 且 desktop 曝光 ≥ 50；mobile CTR < desktop CTR × 0.6 且差值 ≥ 1 个百分点 → 判 mobile-gap。
- 含义：手机 SERP 标题约 60 字符就被截断 → 常见原因是 title 前半段没放主词；动作：把主词前置 / 缩短 title。

| 落地页 | mobile 曝光 | mobile CTR | desktop 曝光 | desktop CTR | mobile/desktop | 建议动作 |
|---|---:|---:|---:|---:|---:|---|
| （无 mobile-gap 页） | — | — | — | — | — | — |

## GA4 落地页参与率（§4.2 批 2：词页不匹配，2027-01-01 加）

- 口径：GSC 弱页行 join GA4 topPages（pagePath，近 30 天）；sessions ≥ 20 且 engagementRate 比本站参与率中位数（19.4%）低 10 个百分点以上 → 判「词页不匹配」。
- 动作三选一：改首段直答 / 拆页（词跨两个意图）/ 补内容（词比页深）。sessions < 20 不服判定（样本不足）。
- 只 join 得到 GA4 topPages 里出现的页（每站 top 10 PV 页），不在 top 10 的弱页不显示。

| 落地页 | GSC CTR | GA4 sessions | GA4 参与率 | 差值 vs 中位数 | 判定 |
|---|---|---:|---:|---:|---|
| /guides/money-guide | 1.18% | 124 | 33.06% | 13.7pt | — |
| /guides/romance-guide | 0.54% | 62 | 19.35% | 0.0pt | — |
| /guides/gift-guide | 1.00% | 92 | 17.39% | -2.0pt | — |
| /guides/potions-guide | 0.14% | 17 | 17.65% | -1.7pt | 样本不足 |
| /guides/fishing-guide | 0.33% | 11 | 9.09% | -10.3pt | 样本不足 |
| /guides/beginner-guide | 0.48% | 13 | 46.15% | 26.8pt | 样本不足 |
| /guides/advanced-guide | 0.13% | 5 | 20.00% | 0.6pt | 样本不足 |
| / | 0.70% | 19 | 31.58% | 12.2pt | 样本不足 |
| /guides | 0.79% | 10 | 30.00% | 10.6pt | 样本不足 |

