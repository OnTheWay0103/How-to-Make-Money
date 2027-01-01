# Queen（queensdomainwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-04 → 2026-12-31（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **主判定表只用 GSC 的 CTR 口径**（批 1）；GA4 sessions / 参与率的联合判定见文末「GA4 落地页参与率」节（2027-01-01 起，批 2）——取不到 GA4 时不显示该节，MUST NOT 假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/tower-of-knowledge-walkthrough | 11845 | 75 | 0.63% | 7.7 | 0.43% | 1.48 | queens domain tower of knowledge | — |
| /guides/silver-skulls-and-mementos | 10742 | 91 | 0.85% | 7.6 | 0.43% | 1.98 | queens domain silver skulls | — |
| /guides/all-bosses | 10586 | 49 | 0.46% | 7.7 | 0.43% | 1.08 | queens domain whale boss | — |
| /guides/endings-and-achievements | 9313 | 14 | 0.15% | 8.4 | 0.43% | 0.35 | queens domain endings | 改 title/description |
| /guides/map-and-treasure-rooms | 6498 | 139 | 2.14% | 7.9 | 0.43% | 4.99 | queen's domain all chests | — |
| /guides/shop-and-ancient-coins | 4309 | 17 | 0.39% | 7.3 | 0.43% | 0.92 | queens domain money farm | — |
| /guides/deimpo-mausoleum-walkthrough | 3481 | 13 | 0.37% | 8.0 | 0.43% | 0.87 | queens domain mausoleum | — |
| /guides/beginner-guide | 2682 | 19 | 0.71% | 8.2 | 0.43% | 1.65 | queens domain resting | — |
| /guides/ancient-world-walkthrough | 2568 | 10 | 0.39% | 8.3 | 0.43% | 0.91 | queens domain ancient world | — |
| /tier-list | 1532 | 26 | 1.70% | 8.0 | 0.43% | 3.96 | queens domain what to buy first | — |
| /guides/key-items-and-lenses | 617 | 1 | 0.16% | 9.4 | 0.43% | 0.38 | queens domain shop key | 改 title/description |
| /guides/siraatsu-castle-walkthrough | 537 | 1 | 0.19% | 7.7 | 0.43% | 0.43 | queen's domain castle | 改 title/description |
| / | 471 | 7 | 1.49% | 11.1 | — | — | queens domain wiki | 样本不足 |

## 移动端 CTR 差距（mobile vs desktop，GSC device 维度）

- 口径：mobile 曝光 ≥ 200 且 desktop 曝光 ≥ 50；mobile CTR < desktop CTR × 0.6 且差值 ≥ 1 个百分点 → 判 mobile-gap。
- 含义：手机 SERP 标题约 60 字符就被截断 → 常见原因是 title 前半段没放主词；动作：把主词前置 / 缩短 title。

| 落地页 | mobile 曝光 | mobile CTR | desktop 曝光 | desktop CTR | mobile/desktop | 建议动作 |
|---|---:|---:|---:|---:|---:|---|
| （无 mobile-gap 页） | — | — | — | — | — | — |

## GA4 落地页参与率（§4.2 批 2：词页不匹配，2027-01-01 加）

- 口径：GSC 弱页行 join GA4 topPages（pagePath，近 30 天）；sessions ≥ 20 且 engagementRate 比本站参与率中位数（28.8%）低 10 个百分点以上 → 判「词页不匹配」。
- 动作三选一：改首段直答 / 拆页（词跨两个意图）/ 补内容（词比页深）。sessions < 20 不服判定（样本不足）。
- 只 join 得到 GA4 topPages 里出现的页（每站 top 10 PV 页），不在 top 10 的弱页不显示。

| 落地页 | GSC CTR | GA4 sessions | GA4 参与率 | 差值 vs 中位数 | 判定 |
|---|---|---:|---:|---:|---|
| /guides/tower-of-knowledge-walkthrough | 0.63% | 130 | 34.62% | 5.8pt | — |
| /guides/silver-skulls-and-mementos | 0.85% | 126 | 23.02% | -5.8pt | — |
| /guides/all-bosses | 0.46% | 72 | 31.94% | 3.1pt | — |
| /guides/endings-and-achievements | 0.15% | 35 | 25.71% | -3.1pt | — |
| /guides/map-and-treasure-rooms | 2.14% | 138 | 39.13% | 10.3pt | — |
| /guides/shop-and-ancient-coins | 0.39% | 43 | 13.95% | -14.9pt | 词页不匹配：改首段直答 / 补内容 |
| /guides/deimpo-mausoleum-walkthrough | 0.37% | 69 | 14.49% | -14.3pt | 词页不匹配：改首段直答 / 补内容 |
| /guides/beginner-guide | 0.71% | 33 | 33.33% | 4.5pt | — |
| /tier-list | 1.70% | 50 | 32.00% | 3.2pt | — |
| / | 1.49% | 83 | 13.25% | -15.6pt | 词页不匹配：改首段直答 / 补内容 |

