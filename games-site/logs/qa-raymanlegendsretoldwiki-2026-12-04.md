# QA Report — raymanlegendsretoldwiki — 2026-12-04

## 执行摘要

- 模式: quick（新站首次上线）
- 范围: 1 站 / 8 篇 guide / 4 个站点级页面（/, /guides, /faq, /tier-list）
- 结果: ✅ PASS（内容与基建通过）｜🟡 1 项警告（Adsterra 广告位待人工填飞书）｜🔴 0 阻断

## 基建检查

| 项目 | 结果 | 证据 |
|------|------|------|
| Build | ✅ | `pnpm build` exit 0；21 个静态页；`/guides/[slug]` 8 条路由全部 prerendered |
| Deploy | ✅ | `deploy-wiki-site.sh` exit 0；线上 HTTP 200；生产 alias 内容级验证通过 |
| SEO（--live） | ✅ | `node scripts/seo-check.mjs --site raymanlegendsretoldwiki --live` exit 0；ERROR 0 / WARN 13 |
| Dashboard 注册 | ✅ | `check-dashboard-registry.mjs --site` exit 0 |
| GA4 | ✅ | `lib/seo-config.ts` googleAnalyticsId = G-17R3HT6TF5（非空、非占位符） |
| GSC 验证文件 | ✅ | `public/google12f8715471cef7b7.html` 在位 |
| 广告位（静态/线上） | 🟡 | `check-ad-slots.mjs --live` exit 1：`global`/`guide` zone 无 Adsterra ID（模板空位，待人工填飞书）。layout 层已正确挂 `<PageAdBanner />` 与 `ADSTERRA_ZONES.global`，注入后即可通过 |
| 模板残留 | ✅ | 指定 grep 仅命中 `template`/`urlTemplate` 与「clearest」中的 `ares` 子串（误报），无他站身份残留 |

## 内容审查

### 虚构检测

- 所有 Boss 名（Grunderbite、Armored Toad、El Luchador、Mechanical Dragon、Hand of Hades、Wrath of the Dread Beast）均标注为 Community，并写明 Ubisoft 未发布完整官方名单。
- 最终 Boss 身份（Dread Beast vs Mysterious Figure）来源有分歧，正文明确标注「未定论」，未强行断言。
- 关卡名、Teensie 位置、金钥匙/金宝箱步骤均来自 GameRant / TheGamer / República DG，正文标注 Community。
- 在线合作/跨平台：官方与 Steam 分类均无 Online Co-op / Cross-Platform Multiplayer；正文明确写「未宣布」，并解释部分二手摘要的冲突。
- Switch 2 分辨率：Digital Foundry（~720p 内部 docked + DLSS）与 Ubisoft/VGC（4K docked via DLSS / 1080p handheld）并列标注，未取单点。
- 价格与版本：Standard $39.99 含 Origins Enhanced、Deluxe $49.99，均与 Ubisoft / Xbox Wire / Steam 一致。
- 未发现编造的 Boss、地点、数值或在线功能。

### 规格检查（8 篇）

| 文件 | title | description | H1 | 正文词数 | related |
|------|-------|-------------|----|----------|---------|
| beginner-guide.md | 49 ✓ | 155 ✓ | 1 | 1590 | 6 个均存在 |
| all-characters-guide.md | 48 ✓ | 158 ✓ | 1 | 1296 | 6 个均存在 |
| bosses-guide.md | 49 ✓ | 160 ✓ | 1 | 1398 | 6 个均存在 |
| teensie-locations-guide.md | 45 ✓ | 155 ✓ | 1 | 1342 | 6 个均存在 |
| land-of-the-livid-dead-guide.md | 51 ✓ | 155 ✓ | 1 | 1310 | 6 个均存在 |
| golden-chest-guide.md | 48 ✓ | 157 ✓ | 1 | 1253 | 6 个均存在 |
| multiplayer-crossplay-faq.md | 51 ✓ | 158 ✓ | 1 | 1223 | 6 个均存在 |
| faq.md | 57 ✓ | 159 ✓ | 1 | 1266 | 6 个均存在 |

- 全部 8 篇 ≥1,200 词、title 40–60、description 140–160、正文 1 个 markdown H1（渲染层由 GuideLayout 渲染唯一 H1）。
- `related` 全部为块状数组，无内联数组。
- 每篇 `sources` 为块状对象数组，含 ≥1 Official。

### 一致性

- 四英雄（Rayman / Globox / Barbara / Grand Minimus）在角色页、FAQ、联机页一致。
- 60fps / 分辨率口径在 FAQ 与 guide 间一致（均为两说并列）。
- 版本内容（Standard 含 Origins Enhanced）在 FAQ、首页 FAQ、guide 间一致。
- 未发现中文标记泄漏（[Unconfirmed] 未使用；不确定处用英文段落说明）。

## 发现清单

| # | 严重度 | 文件/范围 | 问题类型 | 描述 | 建议操作 |
|---|--------|-----------|----------|------|----------|
| 1 | 🟡 | lib/adsterra-zones.ts | 配置缺口 | 广告位为空，`check-ad-slots.mjs --live` exit 1 | 人工在飞书「站点台账(人工)」填两个广告位代码 → 20:00 `sync-ledger-manual.mjs` 注入并部署；Agent 未编造广告码 |
| 2 | 🟢 | 静态页 metadata | SEO WARN | /、/faq、/guides、/tier-list 的 title/description 长度与 canonical 偏离项目口径 | 按 2026-10-29 决定，canonical 与长度两项暂不处理，不阻塞 |

## 线上内容级验证

`dig @1.1.1.1` 取 IP 后 `curl --resolve`：

| 路径 | HTTP | H1 | 正文词数 |
|------|------|----|----------|
| / | 200 | 1 | ~531 |
| /guides/beginner-guide | 200 | 1 | ~1965 |
| /guides/multiplayer-crossplay-faq | 200 | 1 | ~1587 |
| /guides/teensie-locations-guide | 200 | 1 | ~1722 |
| /faq | 200 | 1 | 问答文本与 FAQPage JSON-LD 均在初始 HTML |
| /tier-list | 200 | 1 | ~383（编辑优先级页，非空占位） |

## 结论

内容与基建 PASS，可交主 Agent。唯一未闭环项是 Adsterra 两个广告位代码（人工飞书任务），不影响站点上线与索引；补齐后需重跑 `check-ad-slots.mjs --live` 确认 exit 0。
