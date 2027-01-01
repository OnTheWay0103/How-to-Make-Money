# Go-Go Town! Wiki（gotownwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-04 → 2026-12-31（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **主判定表只用 GSC 的 CTR 口径**（批 1）；GA4 sessions / 参与率的联合判定见文末「GA4 落地页参与率」节（2027-01-01 起，批 2）——取不到 GA4 时不显示该节，MUST NOT 假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/beginner-guide | 2625 | 33 | 1.26% | 7.4 | 0.97% | 1.30 | go go town wiki | — |
| /guides/automation-guide | 2298 | 45 | 1.96% | 5.1 | 0.97% | 2.02 | go go town courier | — |
| /guides/best-layout-guide | 1745 | 128 | 7.34% | 5.5 | 0.97% | 7.57 | gogo town layout | — |
| /guides/crafting-production-guide | 1543 | 10 | 0.65% | 6.6 | 0.97% | 0.67 | industry refiners go go town | — |
| /guides/building-unlock-guide | 1032 | 10 | 0.97% | 8.0 | 0.97% | 1.00 | bottle of purple go go town | — |
| /guides/faq-guide | 727 | 3 | 0.41% | 7.0 | 0.97% | 0.43 | go go town cross play | 改 title/description |
| /guides/one-point-zero-update-guide | 521 | 3 | 0.58% | 7.2 | 0.97% | 0.59 | go go town update | — |
| /guides/progression-guide | 240 | 3 | 1.25% | 5.6 | 0.97% | 1.29 | go go town roadmap | — |
| /guides/safe-code-guide | 164 | 2 | 1.22% | 4.8 | 0.97% | 1.26 | go go town safe code | — |
| /guides/treasure-hunting-guide | 153 | 0 | 0.00% | 6.9 | 0.97% | 0.00 | — | 改 title/description |
| /guides/photo-mode-guide | 105 | 1 | 0.95% | 6.5 | 0.97% | 0.98 | controll | — |

## 移动端 CTR 差距（mobile vs desktop，GSC device 维度）

- 口径：mobile 曝光 ≥ 200 且 desktop 曝光 ≥ 50；mobile CTR < desktop CTR × 0.6 且差值 ≥ 1 个百分点 → 判 mobile-gap。
- 含义：手机 SERP 标题约 60 字符就被截断 → 常见原因是 title 前半段没放主词；动作：把主词前置 / 缩短 title。

| 落地页 | mobile 曝光 | mobile CTR | desktop 曝光 | desktop CTR | mobile/desktop | 建议动作 |
|---|---:|---:|---:|---:|---:|---|
| （无 mobile-gap 页） | — | — | — | — | — | — |

## GA4 落地页参与率（§4.2 批 2：词页不匹配，2027-01-01 加）

- 口径：GSC 弱页行 join GA4 topPages（pagePath，近 30 天）；sessions ≥ 20 且 engagementRate 比本站参与率中位数（35.6%）低 10 个百分点以上 → 判「词页不匹配」。
- 动作三选一：改首段直答 / 拆页（词跨两个意图）/ 补内容（词比页深）。sessions < 20 不服判定（样本不足）。
- 只 join 得到 GA4 topPages 里出现的页（每站 top 10 PV 页），不在 top 10 的弱页不显示。

| 落地页 | GSC CTR | GA4 sessions | GA4 参与率 | 差值 vs 中位数 | 判定 |
|---|---|---:|---:|---:|---|
| /guides/beginner-guide | 1.26% | 44 | 59.09% | 23.5pt | — |
| /guides/automation-guide | 1.96% | 59 | 35.59% | 0.0pt | — |
| /guides/best-layout-guide | 7.34% | 142 | 42.96% | 7.4pt | — |
| /guides/crafting-production-guide | 0.65% | 13 | 23.08% | -12.5pt | 样本不足 |
| /guides/building-unlock-guide | 0.97% | 14 | 42.86% | 7.3pt | 样本不足 |
| /guides/one-point-zero-update-guide | 0.58% | 4 | 50.00% | 14.4pt | 样本不足 |
| /guides/treasure-hunting-guide | 0.00% | 5 | 60.00% | 24.4pt | 样本不足 |

