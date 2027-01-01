# Godzilla: Destroy All Monsters Melee Remastered Wiki（godzillameleewiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-03 → 2026-12-30（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **主判定表只用 GSC 的 CTR 口径**（批 1）；GA4 sessions / 参与率的联合判定见文末「GA4 落地页参与率」节（2027-01-01 起，批 2）——取不到 GA4 时不显示该节，MUST NOT 假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/controls-guide | 13702 | 404 | 2.95% | 5.0 | 2.29% | 1.29 | godzilla destroy all monsters melee remastered controls | — |
| /guides/stages-guide | 12945 | 103 | 0.80% | 4.3 | 2.29% | 0.35 | what are the two largest cities in godzilla destroy all monsters melee remastered | 改 title/description |
| /guides/tier-list-guide | 11660 | 274 | 2.35% | 5.2 | 2.29% | 1.03 | godzilla destroy all monsters melee remastered tier list | — |
| /guides/adventure-challenge-guide | 1054 | 56 | 5.31% | 4.2 | 2.29% | 2.32 | godzilla destroy all monsters melee remastered adventure challenge | — |
| /guides/sightings-guide | 769 | 71 | 9.23% | 4.3 | 2.29% | 4.04 | godzilla destroy all monsters melee remastered sightings | — |
| /guides/faq-content | 725 | 2 | 0.28% | 8.3 | 2.29% | 0.12 | godzilla destroy all monsters melee remastered tournament mode | 改 title/description |
| /guides/online-multiplayer-guide | 686 | 5 | 0.73% | 5.9 | 2.29% | 0.32 | is godzilla destroy all monsters melee remastered cross platform | 改 title/description |
| /guides/controller-rebinding-guide | 278 | 8 | 2.88% | 4.5 | 2.29% | 1.26 | godzilla destroy all monsters melee remastered controls ps5 | — |
| /guides/achievements-guide | 213 | 3 | 1.41% | 5.9 | 2.29% | 0.62 | godzilla ps5 trophy guide | — |
| /guides/lock-on-targeting-guide | 176 | 5 | 2.84% | 4.2 | 2.29% | 1.24 | godzilla destroy all monsters melee remastered switch 2 controls | — |
| /guides/december-21-update-patch-notes | 167 | 1 | 0.60% | 7.5 | 2.29% | 0.26 | godzilla destroy all monsters melee remastered patch notes | 改 title/description |
| / | 135 | 3 | 2.22% | 8.9 | 2.29% | 0.97 | godzilla destroy all monsters melee remastered wiki | — |

## 移动端 CTR 差距（mobile vs desktop，GSC device 维度）

- 口径：mobile 曝光 ≥ 200 且 desktop 曝光 ≥ 50；mobile CTR < desktop CTR × 0.6 且差值 ≥ 1 个百分点 → 判 mobile-gap。
- 含义：手机 SERP 标题约 60 字符就被截断 → 常见原因是 title 前半段没放主词；动作：把主词前置 / 缩短 title。

| 落地页 | mobile 曝光 | mobile CTR | desktop 曝光 | desktop CTR | mobile/desktop | 建议动作 |
|---|---:|---:|---:|---:|---:|---|
| （无 mobile-gap 页） | — | — | — | — | — | — |

## GA4 落地页参与率（§4.2 批 2：词页不匹配，2027-01-01 加）

- 口径：GSC 弱页行 join GA4 topPages（pagePath，近 30 天）；sessions ≥ 20 且 engagementRate 比本站参与率中位数（42.0%）低 10 个百分点以上 → 判「词页不匹配」。
- 动作三选一：改首段直答 / 拆页（词跨两个意图）/ 补内容（词比页深）。sessions < 20 不服判定（样本不足）。
- 只 join 得到 GA4 topPages 里出现的页（每站 top 10 PV 页），不在 top 10 的弱页不显示。

| 落地页 | GSC CTR | GA4 sessions | GA4 参与率 | 差值 vs 中位数 | 判定 |
|---|---|---:|---:|---:|---|
| /guides/controls-guide | 2.95% | 435 | 42.30% | 0.3pt | — |
| /guides/stages-guide | 0.80% | 108 | 40.74% | -1.2pt | — |
| /guides/tier-list-guide | 2.35% | 310 | 45.48% | 3.5pt | — |
| /guides/adventure-challenge-guide | 5.31% | 58 | 55.17% | 13.2pt | — |
| /guides/sightings-guide | 9.23% | 72 | 41.67% | -0.3pt | — |
| / | 2.22% | 48 | 16.67% | -25.3pt | 词页不匹配：改首段直答 / 补内容 |

