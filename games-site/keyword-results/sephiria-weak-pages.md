# Sephiria Wiki（sephiriawiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-04 → 2026-12-31（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **主判定表只用 GSC 的 CTR 口径**（批 1）；GA4 sessions / 参与率的联合判定见文末「GA4 落地页参与率」节（2027-01-01 起，批 2）——取不到 GA4 时不显示该节，MUST NOT 假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/builds-guide | 5973 | 100 | 1.67% | 9.4 | 1.61% | 1.04 | sephiria builds | — |
| /guides | 1583 | 10 | 0.63% | 22.7 | 0.60% | 1.06 | sephiria fruit skewer | — |
| / | 1426 | 13 | 0.91% | 21.8 | 0.60% | 1.52 | sephiria | — |
| /guides/costume-stats-and-character-unlocks-guide | 1383 | 14 | 1.01% | 9.5 | 1.61% | 0.63 | sephiria costumes | — |
| /guides/hard-mode-guide | 1318 | 44 | 3.34% | 5.8 | 1.61% | 2.07 | sephiria hard mode | — |
| /guides/weapons-guide | 1073 | 8 | 0.75% | 16.2 | 1.12% | 0.67 | sephiria wiki weapons | — |
| /tier-list | 976 | 11 | 1.13% | 17.6 | 1.12% | 1.01 | sephiria tier list | — |
| /guides/boss-guide | 805 | 13 | 1.61% | 7.5 | 1.61% | 1.00 | sephiria fight | — |
| /guides/patch-1-0-31-build-changes-guide | 721 | 2 | 0.28% | 19.5 | 1.12% | 0.25 | sephiria true damage | 改 title/description |
| /guides/chapter-guide | 669 | 7 | 1.05% | 15.3 | 1.12% | 0.94 | sephiria enjoy the peace | — |
| /guides/farming-guide | 656 | 24 | 3.66% | 11.7 | 1.12% | 3.27 | sephiria sapphire | — |
| /guides/faq-content | 601 | 2 | 0.33% | 8.5 | 1.61% | 0.21 | sephiria demo vs full game | 改 title/description |
| /guides/controls-settings-guide | 587 | 7 | 1.19% | 5.9 | 1.61% | 0.74 | how to zoom ephyra | — |
| /guides/talents-guide | 581 | 9 | 1.55% | 9.9 | 1.61% | 0.96 | sephiria talent tree | — |
| /guides/coop-guide | 537 | 6 | 1.12% | 11.3 | 1.12% | 1.00 | sephiria coop | — |
| /guides/endgame-guide | 524 | 13 | 2.48% | 12.0 | 1.12% | 2.22 | how long to beat sephiria | — |
| /guides/greatsword-build-guide | 507 | 9 | 1.78% | 9.0 | 1.61% | 1.10 | sephiria greatsword build | — |
| /guides/artifact-evolution-guide | 491 | 9 | 1.83% | 7.4 | 1.61% | 1.14 | resonance stone sephiria | — |
| /guides/multiplayer-connection-fix-guide | 463 | 10 | 2.16% | 7.1 | 1.61% | 1.34 | sephiria online fix | — |
| /guides/inscriptions-guide | 457 | 2 | 0.44% | 9.6 | 1.61% | 0.27 | inscription wiki | 改 title/description |
| /guides/mods-workshop-guide | 392 | 7 | 1.79% | 5.6 | 1.61% | 1.11 | sephiria mods | — |
| /guides/sword-shield-build-guide | 386 | 11 | 2.85% | 8.5 | 1.61% | 1.76 | sephiria sword and shield build | — |
| /guides/save-file-guide | 349 | 5 | 1.43% | 4.8 | 1.61% | 0.89 | sephiria save file location | — |
| /guides/full-release-guide | 314 | 2 | 0.64% | 16.8 | 1.12% | 0.57 | sephiria release date | — |
| /guides/mystic-pot-guide | 287 | 7 | 2.44% | 9.8 | 1.61% | 1.51 | sephiria mystic | — |
| /guides/beginner-guide | 177 | 1 | 0.56% | 26.1 | 0.60% | 0.94 | sephiria wiki | — |
| /guides/katana-build-guide | 158 | 2 | 1.27% | 15.4 | 1.12% | 1.13 | sephiria katana build | — |
| /guides/secret-rooms-guide | 141 | 2 | 1.42% | 8.0 | 1.61% | 0.88 | — | — |
| /guides/game-length-guide | 135 | 0 | 0.00% | 8.0 | 1.61% | 0.00 | — | 改 title/description |
| /faq | 122 | 0 | 0.00% | 26.6 | 0.60% | 0.00 | sephiria wiki | 改 title/description |

## 移动端 CTR 差距（mobile vs desktop，GSC device 维度）

- 口径：mobile 曝光 ≥ 200 且 desktop 曝光 ≥ 50；mobile CTR < desktop CTR × 0.6 且差值 ≥ 1 个百分点 → 判 mobile-gap。
- 含义：手机 SERP 标题约 60 字符就被截断 → 常见原因是 title 前半段没放主词；动作：把主词前置 / 缩短 title。

| 落地页 | mobile 曝光 | mobile CTR | desktop 曝光 | desktop CTR | mobile/desktop | 建议动作 |
|---|---:|---:|---:|---:|---:|---|
| （无 mobile-gap 页） | — | — | — | — | — | — |

## GA4 落地页参与率（§4.2 批 2：词页不匹配，2027-01-01 加）

- 口径：GSC 弱页行 join GA4 topPages（pagePath，近 30 天）；sessions ≥ 20 且 engagementRate 比本站参与率中位数（32.6%）低 10 个百分点以上 → 判「词页不匹配」。
- 动作三选一：改首段直答 / 拆页（词跨两个意图）/ 补内容（词比页深）。sessions < 20 不服判定（样本不足）。
- 只 join 得到 GA4 topPages 里出现的页（每站 top 10 PV 页），不在 top 10 的弱页不显示。

| 落地页 | GSC CTR | GA4 sessions | GA4 参与率 | 差值 vs 中位数 | 判定 |
|---|---|---:|---:|---:|---|
| /guides/builds-guide | 1.67% | 156 | 31.41% | -1.2pt | — |
| /guides | 0.63% | 29 | 37.93% | 5.3pt | — |
| / | 0.91% | 189 | 22.75% | -9.9pt | — |
| /guides/hard-mode-guide | 3.34% | 63 | 23.81% | -8.8pt | — |
| /guides/weapons-guide | 0.75% | 36 | 50.00% | 17.4pt | — |
| /tier-list | 1.13% | 29 | 34.48% | 1.9pt | — |
| /guides/endgame-guide | 2.48% | 47 | 31.91% | -0.7pt | — |
| /guides/multiplayer-connection-fix-guide | 2.16% | 21 | 33.33% | 0.7pt | — |

