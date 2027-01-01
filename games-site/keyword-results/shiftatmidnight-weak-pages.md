# Shift At Midnight Wiki（shiftatmidnightwiki.vercel.app）弱页 — CTR 自参照

- 数据窗口：2026-12-04 → 2026-12-31（GSC 延迟 2-3 天，截止日已回退 2 天）
- 数据来自 GSC API，未估算。
- 筛选：曝光 ≥ 100；按平均排名分桶（1-3 / 4-10 / 11-20 / 21-50）；桶内少于 3 页一律「样本不足」不判定。
- 判定：页面 CTR < 同桶中位数 × 0.5 → 改标题；倍数 = 本页 CTR ÷ 同桶中位数。
- GSC 的 page 维度会把 `#锚点` 拆成独立行，本报告已按「origin + 路径」合并后再算 CTR；曝光/点击为同页各锚点之和。
- **主判定表只用 GSC 的 CTR 口径**（批 1）；GA4 sessions / 参与率的联合判定见文末「GA4 落地页参与率」节（2027-01-01 起，批 2）——取不到 GA4 时不显示该节，MUST NOT 假装做过。

| 落地页 | 曝光 | 点击 | CTR | 平均排名 | 同桶中位数 | 倍数 | 参考 query | 建议动作 |
|---|---|---|---|---|---|---|---|---|
| /guides/story-walkthrough | 19062 | 152 | 0.80% | 6.3 | 0.83% | 0.96 | shift at midnight clyde | — |
| /guides/enemy-bestiary | 7919 | 90 | 1.14% | 6.1 | 0.83% | 1.37 | shift at midnight bear | — |
| /guides/norbert-the-gnome-guide | 5600 | 62 | 1.11% | 4.8 | 0.83% | 1.34 | shift at midnight norbert | — |
| /guides/endings-guide | 3426 | 26 | 0.76% | 6.3 | 0.83% | 0.92 | shift at midnight ending | — |
| /guides/dentist-guide | 3018 | 23 | 0.76% | 5.4 | 0.83% | 0.92 | shift at midnight dentist | — |
| /guides/beginner-guide | 2190 | 17 | 0.78% | 9.0 | 0.83% | 0.94 | how to play shift at midnight | — |
| /guides/bug-fixes-stuck-items-softlocks | 2142 | 32 | 1.49% | 4.3 | 0.83% | 1.81 | shift at midnight stuck restocking | — |
| /guides/doppelganger-guide | 2084 | 10 | 0.48% | 6.4 | 0.83% | 0.58 | shift at midnight doppelganger | — |
| /guides/faq-content | 2065 | 4 | 0.19% | 8.2 | 0.83% | 0.23 | shift at midnight | 改 title/description |
| /guides/money-guide | 1872 | 31 | 1.66% | 5.5 | 0.83% | 2.00 | money shift game | — |
| /guides/pets-guide | 1693 | 14 | 0.83% | 5.7 | 0.83% | 1.00 | shift at midnight pet | — |
| /guides/multiplayer-faq-guide | 1664 | 1 | 0.06% | 5.9 | 0.83% | 0.07 | is shift at midnight 4 players | 改 title/description |
| /guides/new-customers-guide | 1582 | 11 | 0.70% | 7.0 | 0.83% | 0.84 | toby finch shift at midnight | — |
| /guides/endings-explained-guide | 1379 | 10 | 0.73% | 7.3 | 0.83% | 0.88 | shift at midnight you owe us life | — |
| / | 1130 | 12 | 1.06% | 11.9 | — | — | shift at midnight wiki | 样本不足 |
| /guides/driver-flamez-guide | 918 | 26 | 2.83% | 4.1 | 0.83% | 3.42 | shift at midnight flamez car | — |
| /guides/failed-to-load-il2cpp-launch-error-guide | 718 | 5 | 0.70% | 7.9 | 0.83% | 0.84 | failed to load il2cpp | — |
| /guides/after-night-13-guide | 651 | 17 | 2.61% | 6.6 | 0.83% | 3.16 | shift at midnight night 13 | — |
| /guides/speedrun-guide | 572 | 6 | 1.05% | 9.1 | 0.83% | 1.27 | shift at midnight speedrun | — |
| /guides/controller-support-steam-deck-guide | 522 | 3 | 0.57% | 5.2 | 0.83% | 0.69 | shift at midnight controller support | — |
| /guides/entity-survival-guide | 502 | 3 | 0.60% | 5.1 | 0.83% | 0.72 | shift at midnight entity | — |
| /guides/disconnected-from-host-guide | 434 | 13 | 3.00% | 4.3 | 0.83% | 3.62 | shift at midnight disconnected from host | — |
| /guides/customer-stuck-duplicate-guide | 420 | 0 | 0.00% | 4.6 | 0.83% | 0.00 | shift at midnight stuck stocking shelf | 改 title/description |
| /tier-list | 409 | 15 | 3.67% | 5.5 | 0.83% | 4.44 | shift at midnight weapons | — |
| /guides/forest-limbs-stuck-guide | 310 | 10 | 3.23% | 4.1 | 0.83% | 3.90 | shift at midnight limbs in forest | — |
| /guides/night-wont-end-after-entity-guide | 227 | 5 | 2.20% | 4.6 | 0.83% | 2.66 | what happens if i die | — |
| /guides/private-lobby-guide | 210 | 2 | 0.95% | 9.2 | 0.83% | 1.15 | shift at midnight join mid game | — |
| /guides/coop-strategy-guide | 197 | 2 | 1.02% | 7.7 | 0.83% | 1.23 | does shift at midnight have proximity chat | — |
| /guides/emotion-scanner-missing-guide | 189 | 1 | 0.53% | 5.4 | 0.83% | 0.64 | shift at midnight emotion detector | — |
| /guides/final-chase-too-hard-guide | 160 | 3 | 1.88% | 5.0 | 0.83% | 2.27 | last shift at midnight | — |
| /guides/outdoor-tasks-forest-guide | 158 | 0 | 0.00% | 4.4 | 0.83% | 0.00 | shift at midnight forest | 改 title/description |
| /guides/spin-wheel-guide | 135 | 3 | 2.22% | 5.0 | 0.83% | 2.69 | shift at midnight heart of tokens | — |
| /guides/save-not-syncing-steam-cloud-guide | 115 | 2 | 1.74% | 5.4 | 0.83% | 2.10 | shift at midnight save file | — |
| /guides/traps-disappearing-guide | 107 | 0 | 0.00% | 5.8 | 0.83% | 0.00 | shift at midnight stuck stocking | 改 title/description |

## 移动端 CTR 差距（mobile vs desktop，GSC device 维度）

- 口径：mobile 曝光 ≥ 200 且 desktop 曝光 ≥ 50；mobile CTR < desktop CTR × 0.6 且差值 ≥ 1 个百分点 → 判 mobile-gap。
- 含义：手机 SERP 标题约 60 字符就被截断 → 常见原因是 title 前半段没放主词；动作：把主词前置 / 缩短 title。

| 落地页 | mobile 曝光 | mobile CTR | desktop 曝光 | desktop CTR | mobile/desktop | 建议动作 |
|---|---:|---:|---:|---:|---:|---|
| （无 mobile-gap 页） | — | — | — | — | — | — |

## GA4 落地页参与率（§4.2 批 2：词页不匹配，2027-01-01 加）

- 口径：GSC 弱页行 join GA4 topPages（pagePath，近 30 天）；sessions ≥ 20 且 engagementRate 比本站参与率中位数（33.0%）低 10 个百分点以上 → 判「词页不匹配」。
- 动作三选一：改首段直答 / 拆页（词跨两个意图）/ 补内容（词比页深）。sessions < 20 不服判定（样本不足）。
- 只 join 得到 GA4 topPages 里出现的页（每站 top 10 PV 页），不在 top 10 的弱页不显示。

| 落地页 | GSC CTR | GA4 sessions | GA4 参与率 | 差值 vs 中位数 | 判定 |
|---|---|---:|---:|---:|---|
| /guides/story-walkthrough | 0.80% | 176 | 31.82% | -1.2pt | — |
| /guides/enemy-bestiary | 1.14% | 113 | 40.71% | 7.7pt | — |
| /guides/norbert-the-gnome-guide | 1.11% | 80 | 37.50% | 4.5pt | — |
| /guides/endings-guide | 0.76% | 42 | 26.19% | -6.8pt | — |
| /guides/dentist-guide | 0.76% | 34 | 14.71% | -18.3pt | 词页不匹配：改首段直答 / 补内容 |
| /guides/beginner-guide | 0.78% | 44 | 25.00% | -8.0pt | — |
| /guides/bug-fixes-stuck-items-softlocks | 1.49% | 38 | 34.21% | 1.2pt | — |
| /guides/money-guide | 1.66% | 41 | 46.34% | 13.3pt | — |
| /guides/driver-flamez-guide | 2.83% | 32 | 31.25% | -1.8pt | — |

