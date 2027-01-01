# Sephiria Wiki（sephiriawiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-04 → 2026-12-31（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **主判定表只用 GSC 的 CTR 口径**（批 1）；GA4 sessions / 参与率的联合判定见文末「GA4 落地页参与率」节（2027-01-01 起，批 2）——取不到 GA4 时不显示该节，MUST NOT 假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/builds-guide | 6129 | 104 | 1.70% | 9.4 | 1.53% | 1.11 | sephiria builds | — |
| /guides | 1652 | 10 | 0.61% | 22.7 | 0.58% | 1.05 | sephiria fruit skewer | — |
| / | 1474 | 13 | 0.88% | 21.6 | 0.58% | 1.53 | sephiria | — |
| /guides/costume-stats-and-character-unlocks-guide | 1409 | 14 | 0.99% | 9.5 | 1.53% | 0.65 | sephiria costumes | — |
| /guides/hard-mode-guide | 1365 | 45 | 3.30% | 5.8 | 1.53% | 2.15 | sephiria hard mode | — |
| /guides/weapons-guide | 1104 | 9 | 0.82% | 16.3 | 1.11% | 0.73 | sephiria wiki weapons | — |
| /tier-list | 1009 | 13 | 1.29% | 18.1 | 1.11% | 1.16 | sephiria tier list | — |
| /guides/boss-guide | 843 | 13 | 1.54% | 7.4 | 1.53% | 1.01 | sephiria fight | — |
| /guides/patch-1-0-31-build-changes-guide | 747 | 2 | 0.27% | 19.3 | 1.11% | 0.24 | sephiria true damage | 改 title/description |
| /guides/chapter-guide | 709 | 8 | 1.13% | 15.1 | 1.11% | 1.01 | sephiria enjoy the peace | — |
| /guides/farming-guide | 663 | 24 | 3.62% | 11.6 | 1.11% | 3.25 | sephiria sapphire | — |
| /guides/faq-content | 622 | 2 | 0.32% | 8.8 | 1.53% | 0.21 | sephiria demo vs full game | 改 title/description |
| /guides/controls-settings-guide | 606 | 8 | 1.32% | 5.9 | 1.53% | 0.86 | how to zoom ephyra | — |
| /guides/talents-guide | 592 | 9 | 1.52% | 9.9 | 1.53% | 0.99 | sephiria talent tree | — |
| /guides/coop-guide | 545 | 6 | 1.10% | 11.3 | 1.11% | 0.99 | sephiria coop | — |
| /guides/endgame-guide | 535 | 13 | 2.43% | 12.3 | 1.11% | 2.18 | how long to beat sephiria | — |
| /guides/artifacts-guide | 517 | 1 | 0.19% | 11.3 | 1.11% | 0.17 | sephiria artifacts | 改 title/description |
| /guides/greatsword-build-guide | 509 | 9 | 1.77% | 9.0 | 1.53% | 1.15 | sephiria greatsword build | — |
| /guides/artifact-evolution-guide | 496 | 9 | 1.81% | 7.4 | 1.53% | 1.19 | resonance stone sephiria | — |
| /guides/inscriptions-guide | 485 | 3 | 0.62% | 9.6 | 1.53% | 0.40 | inscription wiki | 改 title/description |
| /guides/multiplayer-connection-fix-guide | 473 | 10 | 2.11% | 7.3 | 1.53% | 1.38 | sephiria online fix | — |
| /guides/sword-shield-build-guide | 396 | 11 | 2.78% | 8.7 | 1.53% | 1.81 | sephiria sword and shield build | — |
| /guides/mods-workshop-guide | 395 | 7 | 1.77% | 5.6 | 1.53% | 1.16 | sephiria mods | — |
| /guides/save-file-guide | 353 | 5 | 1.42% | 4.8 | 1.53% | 0.93 | sephiria save file location | — |
| /guides/full-release-guide | 325 | 2 | 0.62% | 16.8 | 1.11% | 0.55 | sephiria release date | — |
| /guides/beginner-guide | 182 | 1 | 0.55% | 26.7 | 0.58% | 0.95 | sephiria wiki | — |
| /guides/katana-build-guide | 170 | 2 | 1.18% | 14.8 | 1.11% | 1.06 | sephiria katana build | — |
| /guides/secret-rooms-guide | 147 | 2 | 1.36% | 7.9 | 1.53% | 0.89 | — | — |
| /guides/game-length-guide | 137 | 0 | 0.00% | 7.9 | 1.53% | 0.00 | — | 改 title/description |
| /faq | 124 | 0 | 0.00% | 26.3 | 0.58% | 0.00 | sephiria wiki | 改 title/description |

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
| /guides/builds-guide | 1.70% | 153 | 30.07% | -2.6pt | — |
| /guides | 0.61% | 28 | 35.71% | 3.1pt | — |
| / | 0.88% | 188 | 22.87% | -9.8pt | — |
| /guides/hard-mode-guide | 3.30% | 63 | 23.81% | -8.8pt | — |
| /guides/weapons-guide | 0.82% | 36 | 50.00% | 17.4pt | — |
| /tier-list | 1.29% | 29 | 34.48% | 1.9pt | — |
| /guides/endgame-guide | 2.43% | 47 | 31.91% | -0.7pt | — |
| /guides/multiplayer-connection-fix-guide | 2.11% | 21 | 33.33% | 0.7pt | — |

